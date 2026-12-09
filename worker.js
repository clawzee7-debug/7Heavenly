/**
 * 7HEAVENLY — Backend Stream & Subtitle Proxy (Cloudflare Workers)
 * Zero dependencies · Free Tier (100,000 req/hari)
 *
 * Endpoints:
 *   GET /                                     -> Health check
 *   GET /proxy?url=<m3u8|ts|mp4>&referer=...  -> Proxy HLS (.m3u8 rewrite) & video segment bebas CORS/Referer
 *   GET /sub?url=<srt|vtt>                    -> Proxy subtitle (.srt/.vtt) cepat bebas CORS
 *   GET /resolve?imdb=tt...&type=movie|tv&season=1&episode=1&embed=... -> Cari stream .m3u8/.mp4 mentah bebas iklan
 *
 * Opsional (Environment Variable di Cloudflare Dashboard -> Settings -> Variables):
 *   CUSTOM_EXTRACTOR = https://extractor-kamu.vercel.app/api/stream
 *   (Harus mengembalikan JSON: { streamUrl: "https://...m3u8", referer: "https://..." })
 */

const DEFAULT_UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

function corsHeaders(extra = {}) {
  return {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
    'Access-Control-Allow-Headers': 'Range, Origin, Referer, Accept, Content-Type',
    'Access-Control-Expose-Headers': 'Content-Length, Content-Range, Accept-Ranges, Content-Type',
    ...extra,
  };
}

function jsonResp(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: corsHeaders({ 'Content-Type': 'application/json; charset=utf-8' }),
  });
}

function isAllowedTarget(rawUrl) {
  try {
    const u = new URL(rawUrl);
    if (u.protocol !== 'http:' && u.protocol !== 'https:') return false;
    const h = u.hostname.toLowerCase();
    if (
      h === 'localhost' ||
      h === '0.0.0.0' ||
      h === '[::1]' ||
      h.endsWith('.local') ||
      /^127\./.test(h) ||
      /^10\./.test(h) ||
      /^192\.168\./.test(h) ||
      /^169\.254\./.test(h) ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(h)
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

function buildProxyLink(workerOrigin, targetUrl, referer = '') {
  const qs = new URLSearchParams();
  qs.set('url', targetUrl);
  if (referer) qs.set('referer', referer);
  return `${workerOrigin}/proxy?${qs.toString()}`;
}

function rewriteM3u8Playlist(text, baseUrl, workerOrigin, referer) {
  const lines = String(text || '').replace(/\r\n/g, '\n').split('\n');
  const out = lines.map((line) => {
    const trimmed = line.trim();
    if (!trimmed) return line;

    // Rewrite URI="..." inside #EXT-X-KEY, #EXT-X-MEDIA, #EXT-X-MAP, etc.
    if (trimmed.startsWith('#')) {
      return line.replace(/URI="([^"]+)"/gi, (_m, uri) => {
        try {
          const abs = new URL(uri, baseUrl).toString();
          return `URI="${buildProxyLink(workerOrigin, abs, referer)}"`;
        } catch {
          return _m;
        }
      });
    }

    // Rewrite segment / sub-playlist URL line
    try {
      const abs = new URL(trimmed, baseUrl).toString();
      return buildProxyLink(workerOrigin, abs, referer);
    } catch {
      return line;
    }
  });
  return out.join('\n');
}

async function fetchWithTimeout(url, options = {}, timeoutMs = 8000) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: ctrl.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function handleProxy(req, urlObj) {
  const target = urlObj.searchParams.get('url') || '';
  if (!target || !isAllowedTarget(target)) {
    return jsonResp({ ok: false, error: 'URL tidak valid atau diblokir.' }, 400);
  }

  const targetObj = new URL(target);
  const customRef = urlObj.searchParams.get('referer') || '';
  const referer = customRef && isAllowedTarget(customRef) ? customRef : `${targetObj.origin}/`;
  const origin = new URL(referer).origin;

  const reqHeaders = new Headers();
  reqHeaders.set('User-Agent', DEFAULT_UA);
  reqHeaders.set('Accept', '*/*');
  reqHeaders.set('Referer', referer);
  reqHeaders.set('Origin', origin);
  const rangeHdr = req.headers.get('Range');
  if (rangeHdr) reqHeaders.set('Range', rangeHdr);

  try {
    const upstream = await fetchWithTimeout(
      target,
      { method: req.method === 'HEAD' ? 'HEAD' : 'GET', headers: reqHeaders, redirect: 'follow' },
      14000
    );

    if (!upstream.ok && upstream.status !== 206) {
      return jsonResp({ ok: false, error: `Upstream HTTP ${upstream.status}` }, upstream.status);
    }

    const finalUrl = upstream.url || target;
    const ct = (upstream.headers.get('content-type') || '').toLowerCase();
    const looksLikeM3u8 =
      ct.includes('mpegurl') ||
      ct.includes('x-mpegurl') ||
      /\.m3u8(\?|$)/i.test(finalUrl);

    if (looksLikeM3u8 && req.method !== 'HEAD') {
      const rawText = await upstream.text();
      if (rawText.trimStart().startsWith('#EXTM3U')) {
        const rewritten = rewriteM3u8Playlist(rawText, finalUrl, urlObj.origin, referer);
        return new Response(rewritten, {
          status: 200,
          headers: corsHeaders({
            'Content-Type': 'application/vnd.apple.mpegurl; charset=utf-8',
            'Cache-Control': 'no-cache',
          }),
        });
      }
      return new Response(rawText, {
        status: upstream.status,
        headers: corsHeaders({ 'Content-Type': ct || 'text/plain; charset=utf-8' }),
      });
    }

    // Binary streaming (.ts, .m4s, .mp4, .aac, .key)
    const respHeaders = new Headers(corsHeaders());
    ['content-type', 'content-length', 'content-range', 'accept-ranges'].forEach((h) => {
      const val = upstream.headers.get(h);
      if (val) respHeaders.set(h, val);
    });
    if (!respHeaders.has('content-type')) {
      if (/\.ts(\?|$)/i.test(finalUrl)) respHeaders.set('content-type', 'video/mp2t');
      else if (/\.mp4(\?|$)/i.test(finalUrl)) respHeaders.set('content-type', 'video/mp4');
      else respHeaders.set('content-type', 'application/octet-stream');
    }
    respHeaders.set('Cache-Control', 'public, max-age=3600');

    return new Response(upstream.body, {
      status: upstream.status,
      headers: respHeaders,
    });
  } catch (err) {
    return jsonResp({ ok: false, error: err?.message || 'Gagal menghubungi server video.' }, 502);
  }
}

async function handleSubtitleProxy(urlObj) {
  const target = urlObj.searchParams.get('url') || '';
  if (!target || !isAllowedTarget(target)) {
    return jsonResp({ ok: false, error: 'URL subtitle tidak valid.' }, 400);
  }
  try {
    const upstream = await fetchWithTimeout(
      target,
      { headers: { 'User-Agent': DEFAULT_UA, Accept: 'text/plain, text/vtt, */*' }, redirect: 'follow' },
      9000
    );
    if (!upstream.ok) return jsonResp({ ok: false, error: `HTTP ${upstream.status}` }, upstream.status);
    const body = await upstream.text();
    return new Response(body, {
      status: 200,
      headers: corsHeaders({
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'public, max-age=86400',
      }),
    });
  } catch (err) {
    return jsonResp({ ok: false, error: err?.message || 'Gagal mengunduh subtitle.' }, 502);
  }
}

function extractDirectStreamFromHtml(html, baseUrl) {
  const txt = String(html || '');
  // Cari link .m3u8 langsung di dalam HTML/script embed
  const m3u8Match = txt.match(/https?:\/\/[^\s"'<>\\]+\.m3u8(?:\?[^\s"'<>\\]*)?/i);
  if (m3u8Match && isAllowedTarget(m3u8Match[0])) {
    return { url: m3u8Match[0].replace(/\\\//g, '/'), kind: 'hls', referer: baseUrl };
  }
  const escapedM3u8 = txt.match(/https?:\\\/\\\/[^\s"'<>]+\.m3u8(?:\?[^\s"'<>]*)?/i);
  if (escapedM3u8) {
    const clean = escapedM3u8[0].replace(/\\\//g, '/');
    if (isAllowedTarget(clean)) return { url: clean, kind: 'hls', referer: baseUrl };
  }
  // Cari link .mp4 langsung (abaikan iklan pendek/preview kalau ada)
  const mp4Match = txt.match(/https?:\/\/[^\s"'<>\\]+\.mp4(?:\?[^\s"'<>\\]*)?/i);
  if (mp4Match && isAllowedTarget(mp4Match[0]) && !/ads|banner|promo|teaser/i.test(mp4Match[0])) {
    return { url: mp4Match[0].replace(/\\\//g, '/'), kind: 'mp4', referer: baseUrl };
  }
  return null;
}

async function handleResolve(urlObj, env) {
  const imdb = (urlObj.searchParams.get('imdb') || '').match(/tt\d+/i)?.[0] || '';
  const type = urlObj.searchParams.get('type') === 'tv' ? 'tv' : 'movie';
  const season = Math.max(1, parseInt(urlObj.searchParams.get('season') || '1', 10) || 1);
  const episode = Math.max(1, parseInt(urlObj.searchParams.get('episode') || '1', 10) || 1);
  const embedUrl = urlObj.searchParams.get('embed') || '';

  const respondFound = (rawUrl, kind, referer, provider, subtitles = []) => {
    const proxiedUrl = buildProxyLink(urlObj.origin, rawUrl, referer || '');
    return jsonResp({
      ok: true,
      kind: kind || (/\.m3u8(\?|$)/i.test(rawUrl) ? 'hls' : 'mp4'),
      proxiedUrl,
      rawUrl,
      referer: referer || '',
      provider,
      subtitles,
    });
  };

  // 1. Jika ada direct URL (.m3u8 / .mp4) langsung dikirim lewat parameter embed
  if (embedUrl && isAllowedTarget(embedUrl)) {
    if (/\.m3u8(\?|$)/i.test(embedUrl)) {
      return respondFound(embedUrl, 'hls', new URL(embedUrl).origin + '/', 'Direct HLS');
    }
    if (/\.(mp4|webm)(\?|$)/i.test(embedUrl)) {
      return respondFound(embedUrl, 'mp4', new URL(embedUrl).origin + '/', 'Direct MP4');
    }
  }

  // 2. Prioritas Utama: Custom Extractor Env Variable (bisa pasang Consumet / Node Extractor sendiri)
  if (env && env.CUSTOM_EXTRACTOR && imdb) {
    try {
      const exUrl = new URL(env.CUSTOM_EXTRACTOR);
      exUrl.searchParams.set('imdb', imdb);
      exUrl.searchParams.set('type', type);
      if (type === 'tv') {
        exUrl.searchParams.set('season', String(season));
        exUrl.searchParams.set('episode', String(episode));
      }
      const r = await fetchWithTimeout(exUrl.toString(), { headers: { Accept: 'application/json' } }, 6500);
      if (r.ok) {
        const j = await r.json();
        const foundUrl = j?.streamUrl || j?.url || j?.file || j?.sources?.[0]?.url || j?.sources?.[0]?.file || '';
        if (foundUrl && isAllowedTarget(foundUrl)) {
          const ref = j?.referer || j?.headers?.Referer || '';
          const subs = Array.isArray(j?.subtitles) ? j.subtitles : [];
          return respondFound(foundUrl, /\.m3u8/i.test(foundUrl) ? 'hls' : 'mp4', ref, 'Custom Extractor', subs);
        }
      }
    } catch {}
  }

  // 3. Jika ada embed page (mis. Odysee / Rumble / AnimeIndo / player HTML), coba ekstrak .m3u8/.mp4 langsung
  if (embedUrl && isAllowedTarget(embedUrl)) {
    try {
      const r = await fetchWithTimeout(
        embedUrl,
        { headers: { 'User-Agent': DEFAULT_UA, Referer: new URL(embedUrl).origin + '/' }, redirect: 'follow' },
        5500
      );
      if (r.ok) {
        const html = await r.text();
        const extracted = extractDirectStreamFromHtml(html, r.url || embedUrl);
        if (extracted) {
          return respondFound(extracted.url, extracted.kind, extracted.referer, 'Embed Extractor');
        }
      }
    } catch {}
  }

  // 4. Multi-Provider Open Stremio/HTTP Direct Stream Lookup (hanya ambil link HTTP .m3u8/.mp4, skip torrent)
  if (imdb) {
    const stremId = type === 'tv' ? `${imdb}:${season}:${episode}` : imdb;
    const stremType = type === 'tv' ? 'series' : 'movie';
    const providers = [
      { name: 'NuvioStreams', url: `https://nuviostreams.hayd.uk/stream/${stremType}/${stremId}.json` },
      { name: 'WebStreamr', url: `https://webstreamr.hayd.uk/stream/${stremType}/${stremId}.json` },
    ];

    const settled = await Promise.allSettled(
      providers.map(async (p) => {
        const r = await fetchWithTimeout(p.url, { headers: { Accept: 'application/json', 'User-Agent': DEFAULT_UA } }, 5000);
        if (!r.ok) return null;
        const j = await r.json();
        const streams = Array.isArray(j?.streams) ? j.streams : [];
        for (const s of streams) {
          const su = String(s?.url || '').trim();
          if (!su || !isAllowedTarget(su)) continue;
          if (/\.m3u8(\?|$)|\.(mp4|mkv|webm)(\?|$)|hls|playlist|master/i.test(su) || su.startsWith('https://')) {
            const ref =
              s?.behaviorHints?.proxyHeaders?.request?.Referer ||
              s?.behaviorHints?.proxyHeaders?.request?.referer ||
              '';
            const kind = /\.m3u8(\?|$)/i.test(su) ? 'hls' : (/\.(mp4|webm)(\?|$)/i.test(su) ? 'mp4' : 'hls');
            return { url: su, kind, referer: ref, provider: `${p.name}${s.name ? ` · ${s.name}` : ''}` };
          }
        }
        return null;
      })
    );

    for (const res of settled) {
      if (res.status === 'fulfilled' && res.value && res.value.url) {
        return respondFound(res.value.url, res.value.kind, res.value.referer, res.value.provider);
      }
    }
  }

  return jsonResp({ ok: false, reason: 'no_direct_hls', message: 'Belum ditemukan stream .m3u8 langsung untuk judul ini.' }, 200);
}

export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders() });
    }

    const urlObj = new URL(request.url);
    const path = urlObj.pathname.replace(/\/+$/, '') || '/';

    if (path === '/' || path === '/health') {
      return jsonResp({
        ok: true,
        service: '7Heavenly Ad-Free Stream & Subtitle Proxy',
        version: '1.0',
        endpoints: ['/proxy?url=...', '/sub?url=...', '/resolve?imdb=tt...&type=movie'],
      });
    }

    if (path === '/proxy') return handleProxy(request, urlObj);
    if (path === '/sub') return handleSubtitleProxy(urlObj);
    if (path === '/resolve') return handleResolve(urlObj, env);

    return jsonResp({ ok: false, error: 'Endpoint tidak ditemukan.' }, 404);
  },
};
