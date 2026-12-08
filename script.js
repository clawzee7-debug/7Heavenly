/* ==========================================================================
   7HEAVENLY — Enter The World Beyond Imagination.
   Modular Streaming Frontend + Live API Integration Layer (Anime, Donghua & Film)
   ========================================================================== */

(() => {
  'use strict';

  // ==================== 0. KONFIGURASI FIREBASE ====================
  const FIREBASE_CONFIG = {
    apiKey: 'AIzaSyBZ1X9qTqj1R_3RBxPUNUusgEsNTCBW-_o',
    authDomain: 'heavenly-26acc.firebaseapp.com',
    projectId: 'heavenly-26acc',
    storageBucket: 'heavenly-26acc.firebasestorage.app',
    messagingSenderId: '718235866121',
    appId: '1:718235866121:web:366bdf7ab67985aaabd4d8',
  };

  let fbAuth = null;
  let fbDb = null;
  const isFirebaseReady = Boolean(
    FIREBASE_CONFIG.apiKey &&
    FIREBASE_CONFIG.projectId &&
    window.firebase &&
    typeof window.firebase.initializeApp === 'function'
  );

  if (isFirebaseReady) {
    try {
      if (!window.firebase.apps.length) window.firebase.initializeApp(FIREBASE_CONFIG);
      fbAuth = window.firebase.auth();
      fbAuth.setPersistence(window.firebase.auth.Auth.Persistence.LOCAL).catch(() => {});
      if (typeof window.firebase.firestore === 'function') {
        fbDb = window.firebase.firestore();
      }
    } catch (err) {
      console.warn('Firebase init error:', err);
    }
  }

  function withTimeout(promise, ms = 4000) {
    return Promise.race([
      promise,
      new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms)),
    ]);
  }

  async function syncUserToCloud() {
    if (!fbDb || !fbAuth || !fbAuth.currentUser) return;
    const uid = fbAuth.currentUser.uid;
    const prof = getSession();
    try {
      await withTimeout(
        fbDb.collection('users').doc(uid).set({
          profile: prof,
          stats: getStats(),
          favorites: getFavorites(),
          history: getHistory(),
          playlists: getPlaylists(),
          updatedAt: Date.now(),
        }, { merge: true }),
        4000
      );
    } catch {}
  }

  function applyFirebaseUserImmediately(fbUser) {
    const existing = getSession();
    const keepCustom = existing && existing.uid === fbUser.uid;
    const profile = {
      uid: fbUser.uid,
      username: (keepCustom && existing.username) || fbUser.displayName || (fbUser.email ? fbUser.email.split('@')[0] : 'User'),
      email: fbUser.email || (keepCustom ? existing.email : ''),
      avatar: (keepCustom && existing.avatar) || fbUser.photoURL || '',
      banner: (keepCustom && existing.banner) || '',
      bio: (keepCustom && existing.bio) || 'Penikmat Anime, Donghua & Film di 7HEAVENLY.',
      accent: (keepCustom && existing.accent) || '#7C3AED',
      provider: fbUser.providerData?.[0]?.providerId === 'google.com' ? 'google' : 'email',
    };
    saveJSON(KEYS.session, profile);
    return profile;
  }

  async function pullUserFromCloud(fbUser) {
    const immediate = applyFirebaseUserImmediately(fbUser);
    renderTopProfile();
    if (!fbDb) return immediate;
    try {
      const snap = await withTimeout(fbDb.collection('users').doc(fbUser.uid).get(), 4000);
      if (snap && snap.exists) {
        const d = snap.data() || {};
        if (d.profile) saveJSON(KEYS.session, { ...immediate, ...d.profile, uid: fbUser.uid });
        if (d.stats) saveJSON(KEYS.stats, d.stats);
        if (Array.isArray(d.favorites)) saveJSON(KEYS.favorites, d.favorites);
        if (Array.isArray(d.history)) saveJSON(KEYS.history, d.history);
        if (Array.isArray(d.playlists)) saveJSON(KEYS.playlists, d.playlists);
        renderTopProfile();
      } else {
        syncUserToCloud();
      }
    } catch {}
    return getSession();
  }

  // ==================== 1. CONFIGURABLE API INTEGRATION LAYER ====================
  const API_CONFIG = {
    baseUrl: 'https://api.xyurei.biz.id/api',
    timeoutMs: 16000,
    endpoints: {
      donghuaLatest: (page = 1) => `/donghua/latest?page=${page}`,
      donghuaSchedule: (day = 'monday') => `/donghua/jadwal?day=${encodeURIComponent(day)}`,
      donghuaSearch: (q) => `/donghua/search?q=${encodeURIComponent(q)}`,
      donghuaDetail: (q) => `/donghua/detail?q=${encodeURIComponent(q)}`,
      donghuaStream: (q, ep = '') =>
        `/donghua/stream?q=${encodeURIComponent(q)}${ep ? `&episode=${encodeURIComponent(ep)}` : ''}`,
      animeSearch: (q) => `/animeindo/search?q=${encodeURIComponent(q)}`,
      animeDetail: (id) => `/animeindo/detail?id=${encodeURIComponent(id)}`,
      animeStream: (epId) => `/animeindo/stream?id=${encodeURIComponent(epId)}`,
    },
  };

  const MOVIE_API_CONFIG = {
    baseUrl: 'https://api.xyurei.biz.id',
    timeoutMs: 20000,
    endpoints: {
      movies: (page = 1) => `/api/movie/list?type=movie&category=now_playing&page=${page}`,
      trendingMovies: (page = 1) => `/api/movie/list?type=movie&category=trending&page=${page}`,
      popularMovies: (page = 1) => `/api/movie/list?type=movie&category=popular&page=${page}`,
      tv: (page = 1) => `/api/movie/list?type=tv&category=popular&page=${page}`,
      trendingTv: (page = 1) => `/api/movie/list?type=tv&category=trending&page=${page}`,
      topRatedTv: (page = 1) => `/api/movie/list?type=tv&category=top_rated&page=${page}`,
      genres: (type = 'movie') => `/api/movie/genre?type=${encodeURIComponent(type)}`,
      byGenre: (id, type = 'movie', page = 1) => `/api/movie/genre?type=${encodeURIComponent(type)}&id=${encodeURIComponent(id)}&sort=popularity.desc&page=${page}`,
      search: (q, type = 'multi', page = 1) => `/api/movie/search?q=${encodeURIComponent(q)}&type=${encodeURIComponent(type)}&page=${page}`,
      detail: (kind, id) => `/api/movie/detail?id=${encodeURIComponent(id)}&type=${encodeURIComponent(kind === 'tv' ? 'tv' : 'movie')}`,
      season: (id, season = 1) => `/api/movie/season?id=${encodeURIComponent(id)}&season=${encodeURIComponent(season)}`,
      playerUrl: (id, kind = 'movie', season = 1, episode = 1, server = 1) => {
        const t = kind === 'tv' ? 'tv' : 'movie';
        return t === 'tv'
          ? `https://api.xyurei.biz.id/api/movie/player?id=${encodeURIComponent(id)}&type=tv&season=${encodeURIComponent(season)}&episode=${encodeURIComponent(episode)}&server=${server}`
          : `https://api.xyurei.biz.id/api/movie/player?id=${encodeURIComponent(id)}&type=movie&server=${server}`;
      },
    },
  };


  const MOVIE_GENRES = [
    { id: 0, name: 'Semua' },
    { id: 28, name: 'Aksi' },
    { id: 12, name: 'Petualangan' },
    { id: 16, name: 'Animasi' },
    { id: 35, name: 'Komedi' },
    { id: 80, name: 'Kejahatan' },
    { id: 99, name: 'Dokumenter' },
    { id: 18, name: 'Drama' },
    { id: 10751, name: 'Keluarga' },
    { id: 14, name: 'Fantasi' },
    { id: 36, name: 'Sejarah' },
    { id: 27, name: 'Horor' },
    { id: 10402, name: 'Musik' },
    { id: 9648, name: 'Misteri' },
    { id: 10749, name: 'Romantis' },
    { id: 878, name: 'Sci-Fi' },
    { id: 53, name: 'Thriller' },
    { id: 10752, name: 'Perang' },
    { id: 37, name: 'Barat' },
  ];

  const CATALOG_INDEX = [
    { kind: 'anime', query: 'one piece', title: 'One Piece', year: 1999, rating: 8.73, pop: 100, status: 'Ongoing', genres: ['Action', 'Adventure', 'Fantasy'] },
    { kind: 'anime', query: 'solo leveling', title: 'Solo Leveling', year: 2024, rating: 8.65, pop: 98, status: 'Ongoing', genres: ['Action', 'Fantasy'] },
    { kind: 'anime', query: 'jujutsu kaisen', title: 'Jujutsu Kaisen', year: 2020, rating: 8.62, pop: 96, status: 'Ongoing', genres: ['Action', 'Supernatural'] },
    { kind: 'anime', query: 'kimetsu no yaiba', title: 'Kimetsu no Yaiba', year: 2019, rating: 8.55, pop: 95, status: 'Ongoing', genres: ['Action', 'Supernatural'] },
    { kind: 'anime', query: 'frieren', title: 'Sousou no Frieren', year: 2023, rating: 9.14, pop: 94, status: 'Completed', genres: ['Adventure', 'Drama', 'Fantasy'] },
    { kind: 'anime', query: 'shingeki no kyojin', title: 'Attack on Titan', year: 2013, rating: 8.95, pop: 93, status: 'Completed', genres: ['Action', 'Drama'] },
    { kind: 'anime', query: 'bleach', title: 'Bleach', year: 2004, rating: 8.31, pop: 90, status: 'Completed', genres: ['Action', 'Supernatural'] },
    { kind: 'anime', query: 'naruto shippuden', title: 'Naruto Shippuden', year: 2007, rating: 8.28, pop: 92, status: 'Completed', genres: ['Action', 'Adventure'] },
    { kind: 'donghua', query: 'Swallowed Star', title: 'Swallowed Star', year: 2020, rating: 8.58, pop: 97, status: 'Ongoing', genres: ['Action', 'Sci-Fi', 'Cultivation'] },
    { kind: 'donghua', query: 'Renegade Immortal', title: 'Renegade Immortal', year: 2023, rating: 8.71, pop: 96, status: 'Ongoing', genres: ['Action', 'Fantasy', 'Cultivation'] },
    { kind: 'donghua', query: 'Battle Through the Heavens', title: 'Battle Through the Heavens', year: 2017, rating: 8.64, pop: 95, status: 'Ongoing', genres: ['Action', 'Adventure', 'Cultivation'] },
    { kind: 'donghua', query: 'Perfect World', title: 'Perfect World', year: 2021, rating: 8.42, pop: 91, status: 'Ongoing', genres: ['Action', 'Fantasy', 'Cultivation'] },
    { kind: 'donghua', query: 'Soul Land', title: 'Soul Land', year: 2018, rating: 8.52, pop: 93, status: 'Completed', genres: ['Action', 'Fantasy', 'Cultivation'] },
    { kind: 'donghua', query: 'Martial Master', title: 'Martial Master', year: 2020, rating: 8.10, pop: 86, status: 'Ongoing', genres: ['Action', 'Cultivation'] },
  ];

  const ALL_GENRES = ['Action', 'Adventure', 'Fantasy', 'Cultivation', 'Supernatural', 'Drama', 'Sci-Fi'];
  const apiCache = new Map();

  async function apiGet(path) {
    if (apiCache.has(path)) return apiCache.get(path);
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), API_CONFIG.timeoutMs);
    try {
      const res = await fetch(`${API_CONFIG.baseUrl}${path}`, { signal: ctrl.signal });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      if (json && json.status === false) throw new Error(json.message || 'API error');
      const data = json.result ?? json;
      apiCache.set(path, data);
      return data;
    } finally {
      clearTimeout(timer);
    }
  }

  async function movieGet(path) {
    const cacheKey = `movie:${path}`;
    if (apiCache.has(cacheKey)) return apiCache.get(cacheKey);
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), MOVIE_API_CONFIG.timeoutMs);
    try {
      const res = await fetch(`${MOVIE_API_CONFIG.baseUrl}${path}`, { signal: ctrl.signal });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      if (json && json.status === false) throw new Error(json.message || 'Movie API error');
      const data = json.result ?? json;
      apiCache.set(cacheKey, data);
      return data;
    } finally {
      clearTimeout(timer);
    }
  }

  // ==================== 2. STORAGE, AUTH & LEVELING ====================
  const KEYS = {
    users: '7h_v3_users',
    session: '7h_v3_session',
    stats: '7h_v3_stats',
    favorites: '7h_v3_favorites',
    history: '7h_v3_history',
    comments: '7h_v3_comments',
    posters: '7h_v3_posters',
    playlists: '7h_v3_playlists',
    watchedEps: '7h_v3_watched_eps',
    lastRoute: '7h_v3_last_route',
  };

  function loadJSON(key, fb) {
    try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fb; }
    catch { return fb; }
  }
  function saveJSON(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
  }

  function getSession() { return loadJSON(KEYS.session, null); }

  function updateUserProfile(patch) {
    const cur = getSession();
    if (!cur) return null;
    const updated = { ...cur, ...patch };
    saveJSON(KEYS.session, updated);
    const users = loadJSON(KEYS.users, []);
    const idx = users.findIndex((u) => u.email === cur.email);
    if (idx >= 0) {
      users[idx] = { ...users[idx], ...patch };
      saveJSON(KEYS.users, users);
    }
    renderTopProfile();
    syncUserToCloud();
    return updated;
  }

  function resizeImageFile(file, maxW, maxH, quality = 0.82) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Gagal membaca file gambar'));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error('Format gambar tidak didukung'));
        img.onload = () => {
          const ratio = Math.min(maxW / img.width, maxH / img.height, 1);
          const w = Math.max(1, Math.round(img.width * ratio));
          const h = Math.max(1, Math.round(img.height * ratio));
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, w, h);
          resolve(canvas.toDataURL('image/jpeg', quality));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function getStats() { return loadJSON(KEYS.stats, { xp: 0, epsWatched: 0, watchedKeys: [] }); }
  function getRank(xp) {
    const level = Math.floor((xp || 0) / 100) + 1;
    const progress = (xp || 0) % 100;
    let tier = 'Qi Condensation', grade = 'F', ring = 'purple';
    if (level >= 15) { tier = 'Heavenly Sovereign'; grade = 'S'; ring = 'gold'; }
    else if (level >= 10) { tier = 'Nascent Soul'; grade = 'A'; ring = 'gold'; }
    else if (level >= 6) { tier = 'Golden Core'; grade = 'B'; ring = 'gold'; }
    else if (level >= 3) { tier = 'Foundation'; grade = 'D'; ring = 'purple'; }
    return { level, progress, tier, grade, ring };
  }

  function awardXP(amount, uniqueKey = null) {
    const st = getStats();
    if (uniqueKey) {
      if (!Array.isArray(st.watchedKeys)) st.watchedKeys = [];
      if (st.watchedKeys.includes(uniqueKey)) return;
      st.watchedKeys.push(uniqueKey);
      st.epsWatched = (st.epsWatched || 0) + 1;
    }
    const prevLv = getRank(st.xp).level;
    st.xp = (st.xp || 0) + amount;
    saveJSON(KEYS.stats, st);
    renderTopProfile();
    syncUserToCloud();
    const cur = getRank(st.xp);
    if (cur.level > prevLv) showToast(`Naik ke Level ${cur.level} (${cur.tier})!`);
  }

  function getWatchedEpSet() {
    const arr = loadJSON(KEYS.watchedEps, []);
    return new Set(Array.isArray(arr) ? arr : []);
  }
  function markEpisodeWatched(kind, seriesKey, epParam) {
    if (!kind || !seriesKey || !epParam) return;
    const set = getWatchedEpSet();
    set.add(`${kind}:${seriesKey}:${epParam}`);
    const list = [...set].slice(-600);
    saveJSON(KEYS.watchedEps, list);
  }
  function isEpisodeWatched(kind, seriesKey, epParam) {
    return getWatchedEpSet().has(`${kind}:${seriesKey}:${epParam}`);
  }

  function getPlaylists() {
    const p = loadJSON(KEYS.playlists, []);
    return Array.isArray(p) ? p : [];
  }
  function savePlaylists(list) {
    saveJSON(KEYS.playlists, Array.isArray(list) ? list.slice(0, 30) : []);
    syncUserToCloud();
  }
  function createPlaylist(name) {
    const clean = String(name || '').trim().slice(0, 40);
    if (!clean) return null;
    const list = getPlaylists();
    const item = { id: `pl_${Date.now().toString(36)}`, name: clean, items: [], createdAt: Date.now() };
    list.unshift(item);
    savePlaylists(list);
    return item;
  }
  function addItemToPlaylist(playlistId, mediaItem) {
    const list = getPlaylists();
    const pl = list.find((p) => p.id === playlistId);
    if (!pl) return false;
    pl.items = Array.isArray(pl.items) ? pl.items : [];
    const exists = pl.items.some((x) => String(x.kind) === String(mediaItem.kind) && String(x.key) === String(mediaItem.key));
    if (exists) return false;
    pl.items.unshift({ ...mediaItem, addedAt: Date.now() });
    savePlaylists(list);
    return true;
  }
  function removeItemFromPlaylist(playlistId, kind, key) {
    const list = getPlaylists();
    const pl = list.find((p) => p.id === playlistId);
    if (!pl || !Array.isArray(pl.items)) return;
    pl.items = pl.items.filter((x) => !(String(x.kind) === String(kind) && String(x.key) === String(key)));
    savePlaylists(list);
  }

  function getFavorites() { return loadJSON(KEYS.favorites, []); }
  function isFavorited(kind, key) { return getFavorites().some((f) => f.kind === kind && f.key === key); }
  function toggleFavorite(item) {
    if (!getSession()) {
      showToast('Masuk akun dulu untuk menyimpan Favorit.');
      openAuthModal('login');
      return false;
    }
    let list = getFavorites();
    if (list.some((f) => f.kind === item.kind && f.key === item.key)) {
      saveJSON(KEYS.favorites, list.filter((f) => !(f.kind === item.kind && f.key === item.key)));
      showToast('Dihapus dari Favorit.');
      return false;
    }
    list.unshift({ ...item, savedAt: Date.now() });
    saveJSON(KEYS.favorites, list.slice(0, 60));
    syncUserToCloud();
    showToast('Ditambahkan ke Favorit.');
    return true;
  }

  function getHistory() { return loadJSON(KEYS.history, []); }
  function recordHistory(entry) {
    let list = getHistory().filter((h) => !(h.kind === entry.kind && h.seriesKey === entry.seriesKey));
    list.unshift({ ...entry, watchedAt: Date.now() });
    saveJSON(KEYS.history, list.slice(0, 30));
    syncUserToCloud();
  }
  function removeHistory(kind, seriesKey) {
    saveJSON(KEYS.history, getHistory().filter((h) => !(h.kind === kind && h.seriesKey === seriesKey)));
  }

  function getComments(epKey) {
    const all = loadJSON(KEYS.comments, {});
    return Array.isArray(all[epKey]) ? all[epKey] : [];
  }
  function addComment(epKey, text) {
    const user = getSession();
    if (!user) { openAuthModal('login'); return false; }
    const rk = getRank(getStats().xp);
    const all = loadJSON(KEYS.comments, {});
    const list = Array.isArray(all[epKey]) ? all[epKey] : [];
    list.unshift({
      id: Date.now().toString(36),
      user: user.username,
      avatar: user.avatar || '',
      accent: user.accent || '#7C3AED',
      level: rk.level,
      grade: rk.grade,
      ring: rk.ring,
      likes: 0,
      liked: false,
      text,
      createdAt: Date.now(),
    });
    all[epKey] = list.slice(0, 50);
    saveJSON(KEYS.comments, all);
    return true;
  }
  function toggleCommentLike(epKey, cid) {
    const all = loadJSON(KEYS.comments, {});
    const list = Array.isArray(all[epKey]) ? all[epKey] : [];
    const target = list.find((c) => c.id === cid);
    if (!target) return;
    target.liked = !target.liked;
    target.likes = Math.max(0, (target.likes || 0) + (target.liked ? 1 : -1));
    all[epKey] = list;
    saveJSON(KEYS.comments, all);
  }

  // ==================== 3. PROACTIVE POSTER ENGINE ====================
  const posterCache = loadJSON(KEYS.posters, {});
  const pendingPosters = new Map();

  function savePosterCache(k, url) {
    posterCache[k] = url;
    const ks = Object.keys(posterCache);
    if (ks.length > 260) delete posterCache[ks[0]];
    saveJSON(KEYS.posters, posterCache);
  }

  function isBlockedHost(url) { return /animexin\.dev/i.test(String(url || '')); }

  function fallbackPosterSVG(label) {
    const safe = encodeURIComponent(String(label || '7HEAVENLY').slice(0, 20));
    return `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='450' viewBox='0 0 300 450'><rect width='300' height='450' fill='%2314111D'/><rect x='20' y='20' width='260' height='410' rx='12' fill='none' stroke='%236D28D9' stroke-opacity='0.35'/><text x='150' y='196' fill='%23C4B5FD' font-family='sans-serif' font-weight='800' font-size='28' text-anchor='middle'>7H</text><text x='150' y='254' fill='%23EEEEEE' font-family='sans-serif' font-weight='600' font-size='13' text-anchor='middle'>${safe}</text></svg>`;
  }

  function getSearchVariants(rawTitle) {
    const norm = String(rawTitle || '').replace(/[’‘`]/g, "'").replace(/Subtitle.*$/i, '').trim();
    const out = [];
    const bracket = norm.match(/\[([^\]]+)\]/);
    const clean = norm
      .replace(/\[[^\]]*\]/g, '')
      .replace(/\([^)]*\)/g, '')
      .replace(/Season\s*\d+/i, '')
      .replace(/\bS\d+\b/i, '')
      .replace(/\s+/g, ' ')
      .trim();
    if (clean) out.push(clean);
    if (bracket && bracket[1] && bracket[1].length > 2 && !/^\d+$/.test(bracket[1])) {
      out.push(bracket[1].replace(/Season\s*\d+/i, '').trim());
    }
    if (!out.length && norm) out.push(norm);
    return [...new Set(out)];
  }

  function getPosterSrc(rawUrl, title) {
    const key = String(title || '').toLowerCase().trim();
    if (posterCache[key]) return posterCache[key];
    if (rawUrl && !isBlockedHost(rawUrl)) return rawUrl;
    return fallbackPosterSVG(title);
  }

  async function fetchKitsuCover(title) {
    for (const q of getSearchVariants(title)) {
      try {
        const r = await fetch(`https://kitsu.io/api/edge/anime?filter[text]=${encodeURIComponent(q)}&page[limit]=1`, {
          headers: { Accept: 'application/vnd.api+json' },
        });
        if (!r.ok) continue;
        const j = await r.json();
        const imgs = j?.data?.[0]?.attributes?.posterImage;
        const url = imgs?.large || imgs?.medium || imgs?.original || null;
        if (url) return url;
      } catch {}
    }
    return null;
  }

  async function fetchAniListBatch(titles) {
    const list = titles.slice(0, 10);
    if (!list.length) return {};
    const fields = list.map((t, i) => {
      const q = (getSearchVariants(t)[0] || t).replace(/["\\]/g, '');
      return `m${i}: Media(search: "${q}", type: ANIME) { coverImage { extraLarge large } }`;
    });
    try {
      const r = await fetch('https://graphql.anilist.co', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ query: `query { ${fields.join(' ')} }` }),
      });
      if (!r.ok) return {};
      const j = await r.json();
      const map = {};
      list.forEach((t, i) => {
        const img = j?.data?.[`m${i}`]?.coverImage?.extraLarge || j?.data?.[`m${i}`]?.coverImage?.large || null;
        if (img) map[t.toLowerCase().trim()] = img;
      });
      return map;
    } catch { return {}; }
  }

  function applyPosterToDOM(titleKey, url) {
    document.querySelectorAll('img[data-poster-key]').forEach((img) => {
      if (img.dataset.posterKey === titleKey && img.src !== url) img.src = url;
    });
  }

  async function hydratePosters(titles) {
    const unique = [...new Set(titles.filter(Boolean).map((t) => String(t).trim()))];
    const missing = unique.filter((t) => !posterCache[t.toLowerCase()]);
    if (!missing.length) return;

    for (let i = 0; i < missing.length; i += 10) {
      const batch = await fetchAniListBatch(missing.slice(i, i + 10));
      Object.entries(batch).forEach(([k, url]) => {
        savePosterCache(k, url);
        applyPosterToDOM(k, url);
      });
    }

    const left = missing.filter((t) => !posterCache[t.toLowerCase()]);
    for (let i = 0; i < left.length; i += 4) {
      await Promise.all(left.slice(i, i + 4).map(async (t) => {
        const url = await fetchKitsuCover(t);
        if (url) {
          const k = t.toLowerCase();
          savePosterCache(k, url);
          applyPosterToDOM(k, url);
        }
      }));
    }
  }

  window.rescuePoster = async function (imgEl, title) {
    if (!imgEl || imgEl.dataset.rescued === 'done') return;
    const key = String(title || '').toLowerCase().trim();
    if ((imgEl.dataset.rescued || '0') === '0') {
      imgEl.dataset.rescued = '1';
      if (posterCache[key]) { imgEl.src = posterCache[key]; return; }
      if (!pendingPosters.has(key)) {
        pendingPosters.set(key, fetchKitsuCover(title).finally(() => pendingPosters.delete(key)));
      }
      const cover = await pendingPosters.get(key);
      if (cover) { savePosterCache(key, cover); imgEl.src = cover; return; }
    }
    imgEl.dataset.rescued = 'done';
    imgEl.src = fallbackPosterSVG(title);
  };

  // ==================== 4. HELPERS & UI UTILITIES ====================
  const reducedMotion = Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  let activeVT = null;
  let heroTimer = null;
  let watchTimer = null;
  let activeHls = null;
  let activeRoomUnsub = null;

  function stopWatchTimer() {
    if (watchTimer) { clearInterval(watchTimer); watchTimer = null; }
  }

  function stopRoomListener() {
    if (typeof activeRoomUnsub === 'function') {
      try { activeRoomUnsub(); } catch {}
    }
    activeRoomUnsub = null;
  }

  function destroyHls() {
    if (activeHls) {
      try { activeHls.destroy(); } catch {}
      activeHls = null;
    }
  }

  function formatDuration(sec) {
    const s = Math.max(0, Math.floor(Number(sec) || 0));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function formatRelativeTime(ts, fallback = '') {
    if (!ts || !Number.isFinite(Number(ts))) return fallback || 'Baru saja';
    const diff = Math.max(0, Math.floor((Date.now() - Number(ts)) / 1000));
    if (diff < 45) return 'Baru saja';
    const mins = Math.floor(diff / 60);
    if (mins < 60) return `${mins} mnt lalu`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs} jam lalu`;
    const days = Math.floor(hrs / 24);
    if (days < 30) return `${days} hr lalu`;
    const mos = Math.floor(days / 30);
    if (mos < 12) return `${mos} bln lalu`;
    return `${Math.floor(mos / 12)} thn lalu`;
  }

  function formatWatchDate(ts) {
    if (!ts) return 'Baru saja';
    const d = new Date(ts);
    const now = new Date();
    const hh = String(d.getHours()).padStart(2, '0');
    const mm = String(d.getMinutes()).padStart(2, '0');
    const sameDay = d.toDateString() === now.toDateString();
    if (sameDay) return `Hari ini · ${hh}:${mm}`;
    const dd = String(d.getDate()).padStart(2, '0');
    const mon = ['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'][d.getMonth()];
    return `${dd} ${mon} ${d.getFullYear()} · ${hh}:${mm}`;
  }

  function icons() { if (window.lucide) window.lucide.createIcons(); }
  function esc(s) { return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function escAttr(s) { return esc(s).replace(/'/g, '&#39;'); }

  function cleanDonghuaTitle(raw) {
    return String(raw || '')
      .replace(/\s+Episode\s+\d+.*$/i, '')
      .replace(/\s+Indonesia,\s*English\s*Sub.*$/i, '')
      .replace(/\s+Subtitle.*$/i, '')
      .replace(/\s+Sub\s*Indo.*$/i, '')
      .trim();
  }

  function extractEpNum(rawTitle, epStr) {
    const m1 = String(epStr || '').match(/\d+/);
    if (m1) return parseInt(m1[0], 10);
    const m2 = String(rawTitle || '').match(/Episode\s+(\d+)/i);
    return m2 ? parseInt(m2[1], 10) : null;
  }

  function extractIndoSynopsis(text) {
    const raw = String(text || '').trim();
    if (!raw) return 'Sinopsis belum tersedia.';
    const idx = raw.search(/\bIndonesia\b/i);
    return idx !== -1 && raw.length - idx > 40 ? raw.slice(idx + 9).replace(/^[:\s-]+/, '').trim() : raw;
  }

  function pickSubIndoServer(servers) {
    if (!Array.isArray(servers) || !servers.length) return 0;
    const idx = servers.findIndex((s) => /indo|hls/i.test(s.name || ''));
    return idx >= 0 ? idx : 0;
  }

  let toastT = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    document.getElementById('toast-msg').textContent = msg;
    el.classList.add('show');
    clearTimeout(toastT);
    toastT = setTimeout(() => el.classList.remove('show'), 2400);
  }

  function runVT(fn) {
    if (!document.startViewTransition || reducedMotion) { fn(); return; }
    if (activeVT && typeof activeVT.skipTransition === 'function') { try { activeVT.skipTransition(); } catch {} }
    try {
      activeVT = document.startViewTransition(() => { fn(); });
      activeVT.finished.finally(() => { activeVT = null; });
    } catch { activeVT = null; fn(); }
  }

  function animateReveal(selector = '.reveal-item') {
    if (reducedMotion || !window.gsap || !window.ScrollTrigger) return;
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.getAll().forEach((t) => t.kill());
    const els = document.querySelectorAll(selector);
    if (!els.length) return;
    ScrollTrigger.batch(els, {
      start: 'top 94%',
      once: true,
      onEnter: (batch) => {
        gsap.fromTo(batch, { y: 14 }, { y: 0, duration: 0.42, stagger: 0.03, ease: 'power2.out', clearProps: 'transform' });
      },
    });
    ScrollTrigger.refresh();
  }

  function skeletons(n = 8) {
    return Array.from({ length: n }).map(() => `
      <div class="rounded-lg bg-[#14111D] border border-white/10 overflow-hidden">
        <div class="aspect-[2/3] skeleton"></div>
        <div class="p-3 space-y-2">
          <div class="h-3.5 w-4/5 rounded skeleton"></div>
          <div class="h-3 w-1/2 rounded skeleton"></div>
        </div>
      </div>
    `).join('');
  }

  function renderPosterCard({ kind, key, title, poster, badgeLeft = '', badgeRight = '', meta = '', rating = '' }) {
    const src = getPosterSrc(poster, title);
    return `
      <button type="button" data-card-kind="${esc(kind)}" data-card-key="${esc(key)}" data-card-title="${esc(title)}" class="poster-card reveal-item">
        <div class="aspect-[2/3] w-full bg-[#1B1728] relative overflow-hidden">
          <img src="${esc(src)}" data-poster-key="${esc(title.toLowerCase())}" alt="${esc(title)}" loading="lazy" referrerpolicy="no-referrer" class="poster-img" onerror="window.rescuePoster(this,'${escAttr(title)}')" />
          ${badgeLeft ? `<span class="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/80 border border-white/10 font-mono-code text-[10px] font-medium text-[#EEEEEE]">${esc(badgeLeft)}</span>` : ''}
          ${badgeRight ? `<span class="absolute top-2 right-2 px-1.5 py-0.5 rounded bg-[#6D28D9]/90 font-mono-code text-[9px] font-semibold text-white uppercase">${esc(badgeRight)}</span>` : ''}
        </div>
        <div class="p-2.5 sm:p-3 flex-1 flex flex-col justify-between gap-1.5">
          <h3 class="text-xs sm:text-sm font-semibold text-[#EEEEEE] line-clamp-2 leading-snug">${esc(title)}</h3>
          <div class="flex items-center justify-between gap-2 font-mono-code text-[10px] text-[#A6A0B8]">
            <span class="truncate">${esc(meta)}</span>
            ${rating ? `<span class="text-[#E5C07B] shrink-0">★ ${esc(rating)}</span>` : ''}
          </div>
        </div>
      </button>
    `;
  }

  function wireCards(container) {
    container.querySelectorAll('[data-card-kind]').forEach((card) => {
      card.addEventListener('click', () => {
        const kind = card.dataset.cardKind;
        const key = card.dataset.cardKey;
        const title = card.dataset.cardTitle;
        if (kind === 'anime-query') openAnimeByQuery(key);
        else openDetail(kind, key, title);
      });
    });
  }

  // ==================== 5. STATE & ROUTING ====================
  const state = {
    route: 'home',
    donghuaPage: 1,
    filmPage: 1,
    filmTab: 'trending',
    filmGenreId: 0,
    seriesPage: 1,
    seriesTab: 'trending',
    animeSort: 'pop',
    selectedGenre: 'Action',
    searchQuery: '',
    searchFilter: 'all',
    heroSlides: [],
    heroIdx: 0,
    latestDonghua: [],
    scheduleDay: 'monday',
    roomId: '',
    autoNext: loadJSON('7h_v3_autonext', true),
    lightsOff: false,
    screenLock: false,
    detail: null,
    watch: null,
  };

  function closeMobileSidebar() {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebar-backdrop').classList.remove('open');
  }

  function setActiveSidebar(route) {
    document.querySelectorAll('#sidebar [data-route], #mobile-bottom-nav [data-route]').forEach((b) => {
      if (b.dataset.route === route) b.setAttribute('aria-current', 'page');
      else b.removeAttribute('aria-current');
    });
  }

  function buildHistorySnapshot(route, opts = {}) {
    const snap = { route };
    if (route === 'watch' && state.watch) {
      snap.watch = {
        kind: state.watch.kind,
        seriesKey: state.watch.seriesKey,
        seriesTitle: state.watch.seriesTitle,
        poster: state.watch.poster || '',
        epParam: state.watch.epParam || '',
        resumeSec: state.watch.resumeSec || 0,
        preferredServer: state.watch.preferredServer || '',
      };
    } else if (route === 'detail' && state.detail) {
      snap.detail = { kind: state.detail.kind, key: state.detail.key, titleHint: state.detail.titleHint || '' };
    } else if (route === 'search') {
      snap.query = opts.query ?? state.searchQuery;
    }
    return snap;
  }

  function navigate(route, opts = {}) {
    const fromPop = Boolean(opts && opts._fromPop);
    closeMobileSidebar();
    clearInterval(heroTimer);
    stopWatchTimer();
    stopRoomListener();
    destroyHls();
    document.body.classList.toggle('watch-mode', route === 'watch');
    state.route = route;
    setActiveSidebar(route);

    if (!fromPop && window.history && typeof window.history.pushState === 'function') {
      const snap = buildHistorySnapshot(route, opts);
      try {
        if (!window.history.state) {
          window.history.replaceState({ route: 'home' }, '', '#home');
        }
        if (route !== 'home' || (window.history.state && window.history.state.route !== 'home')) {
          window.history.pushState(snap, '', `#${route}`);
        }
      } catch {}
    }

    if (route === 'watch' && state.watch) {
      saveJSON(KEYS.lastRoute, {
        route: 'watch',
        watch: {
          kind: state.watch.kind,
          seriesKey: state.watch.seriesKey,
          seriesTitle: state.watch.seriesTitle,
          poster: state.watch.poster || '',
          epParam: state.watch.epParam || '',
        },
      });
    } else if (route === 'detail' && state.detail) {
      saveJSON(KEYS.lastRoute, {
        route: 'detail',
        detail: { kind: state.detail.kind, key: state.detail.key, titleHint: state.detail.titleHint || '' },
      });
    } else if (route === 'search') {
      saveJSON(KEYS.lastRoute, { route: 'search', query: opts.query ?? state.searchQuery });
    } else {
      saveJSON(KEYS.lastRoute, { route });
    }

    window.scrollTo({ top: 0, behavior: 'instant' });
    runVT(() => {
      if (route === 'home') renderHome();
      else if (route === 'anime') renderAnimeCatalogPage();
      else if (route === 'donghua') renderDonghuaCatalogPage();
      else if (route === 'film') renderMovieCatalogPage();
      else if (route === 'series') renderSeriesCatalogPage();
      else if (route === 'ongoing') renderStatusPage('Ongoing');
      else if (route === 'completed') renderStatusPage('Completed');
      else if (route === 'genre') renderGenrePage();
      else if (route === 'schedule') renderSchedulePage();
      else if (route === 'party') renderWatchPartyPage(opts.roomId ?? state.roomId);
      else if (route === 'leaderboard') renderLeaderboardPage();
      else if (route === 'search') renderSearchPage(opts.query ?? state.searchQuery);
      else if (route === 'favorites') renderFavoritesPage();
      else if (route === 'history') renderHistoryPage();
      else if (route === 'profile') renderProfilePage();
      else if (route === 'detail') renderDetailPage();
      else if (route === 'watch') renderWatchPage();
    });
  }

  // ==================== 6. HOME PAGE ====================
  function renderMobilePortraitCard({ kind, key, title, poster, year = '', genre = '', rating = '' }, widthCls = 'w-[138px] sm:w-auto') {
    const src = getPosterSrc(poster, title);
    return `
      <button type="button" data-card-kind="${esc(kind)}" data-card-key="${esc(key)}" data-card-title="${esc(title)}" class="poster-card reveal-item shrink-0 ${widthCls}">
        <div class="aspect-[3/4] w-full bg-[#1B1728] relative overflow-hidden">
          <img src="${esc(src)}" data-poster-key="${esc(title.toLowerCase())}" alt="${esc(title)}" loading="lazy" referrerpolicy="no-referrer" class="poster-img" onerror="window.rescuePoster(this,'${escAttr(title)}')" />
          <div class="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/85 to-transparent"></div>
          ${rating ? `<span class="absolute bottom-2 right-2 px-1.5 py-0.5 rounded-md bg-black/75 border border-white/10 font-mono-code text-[10px] font-semibold text-white flex items-center gap-1"><span class="text-[#A78BFA]">★</span>${esc(rating)}</span>` : ''}
        </div>
        <div class="p-2.5 space-y-0.5">
          <h3 class="text-xs sm:text-sm font-semibold text-white line-clamp-1">${esc(title)}</h3>
          <div class="text-[10px] text-[#A6A0B8] truncate"><span class="text-[#8B5CF6]">•</span> ${esc(year)}${genre ? ` • ${esc(genre)}` : ''}</div>
        </div>
      </button>
    `;
  }

  function renderHome() {
    const root = document.getElementById('app-content');
    const recommended = CATALOG_INDEX.slice(0, 6);
    const animeList = CATALOG_INDEX.filter((x) => x.kind === 'anime');

    root.innerHTML = `
      <div class="space-y-7">
        <section id="hero-banner" class="-mx-4 sm:mx-0 -mt-6 sm:mt-0 sm:rounded-2xl overflow-hidden bg-[#14111D] min-h-[270px] sm:min-h-[370px] relative flex items-end border-b sm:border border-white/10">
          <div class="w-full h-[270px] sm:h-[370px] skeleton"></div>
        </section>

        <section class="grid grid-cols-4 sm:grid-cols-5 gap-2 sm:gap-2.5">
          <button type="button" data-go="anime" class="cat-tile">
            <i data-lucide="layout-grid" class="w-5 h-5" aria-hidden="true"></i>
            <span>Anime</span>
          </button>
          <button type="button" data-go="donghua" class="cat-tile">
            <i data-lucide="flame" class="w-5 h-5" aria-hidden="true"></i>
            <span>Donghua</span>
          </button>
          <button type="button" data-go="film" class="cat-tile">
            <i data-lucide="film" class="w-5 h-5" aria-hidden="true"></i>
            <span>Film</span>
          </button>
          <button type="button" data-go="series" class="cat-tile">
            <i data-lucide="clapperboard" class="w-5 h-5" aria-hidden="true"></i>
            <span>Series</span>
          </button>
          <button type="button" data-go="schedule" class="cat-tile">
            <i data-lucide="calendar-days" class="w-5 h-5" aria-hidden="true"></i>
            <span>Jadwal</span>
          </button>
          <button type="button" data-go="party" class="cat-tile">
            <i data-lucide="users" class="w-5 h-5" aria-hidden="true"></i>
            <span>Nobar</span>
          </button>
          <button type="button" id="btn-gacha-watch" class="cat-tile">
            <i data-lucide="shuffle" class="w-5 h-5 text-purple-300" aria-hidden="true"></i>
            <span>Acak</span>
          </button>
          <button type="button" data-go="leaderboard" class="cat-tile">
            <i data-lucide="trophy" class="w-5 h-5 text-amber-400" aria-hidden="true"></i>
            <span>Top XP</span>
          </button>
          <button type="button" data-go="ongoing" class="cat-tile">
            <i data-lucide="radio" class="w-5 h-5" aria-hidden="true"></i>
            <span>Ongoing</span>
          </button>
          <button type="button" data-go="favorites" class="cat-tile">
            <i data-lucide="star" class="w-5 h-5" aria-hidden="true"></i>
            <span>Favorit</span>
          </button>
        </section>

        <section id="home-continue-sec" class="hidden space-y-3.5">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2.5">
              <span class="sec-bar"></span>
              <h2 class="text-base sm:text-lg font-bold text-white">Lanjutkan Menonton</h2>
            </div>
            <button type="button" data-go="history" class="text-xs font-medium text-[#A78BFA] hover:text-white">Riwayat →</button>
          </div>
          <div id="home-continue-grid" class="flex gap-3 overflow-x-auto no-scrollbar pb-1"></div>
        </section>

        <section class="space-y-3.5">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2.5">
              <span class="sec-bar"></span>
              <h2 class="text-base sm:text-lg font-bold text-white">Rekomendasi</h2>
            </div>
            <button type="button" data-go="genre" class="text-xs font-medium text-[#A78BFA] hover:text-white">Lihat Semua →</button>
          </div>
          <div id="home-rec-grid" class="flex sm:grid sm:grid-cols-3 md:grid-cols-6 gap-3 overflow-x-auto no-scrollbar pb-1">
            ${recommended.map((it) => renderMobilePortraitCard({
              kind: it.kind === 'anime' ? 'anime-query' : 'donghua',
              key: it.query, title: it.title, poster: '', year: it.year, genre: it.genres[0], rating: it.rating,
            })).join('')}
          </div>
        </section>

        <section class="space-y-3.5">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2.5">
              <span class="sec-bar"></span>
              <h2 class="text-base sm:text-lg font-bold text-white">Film &amp; Bioskop</h2>
            </div>
            <button type="button" data-go="film" class="text-xs font-medium text-[#A78BFA] hover:text-white">Lihat Semua →</button>
          </div>
          <div id="home-film-grid" class="flex sm:grid sm:grid-cols-3 md:grid-cols-6 gap-3 overflow-x-auto no-scrollbar pb-1">
            ${Array.from({ length: 6 }).map(() => '<div class="shrink-0 w-[138px] sm:w-auto aspect-[3/4] rounded-xl skeleton"></div>').join('')}
          </div>
        </section>

        <section class="space-y-3.5">
          <div class="flex items-center justify-between gap-2">
            <div class="flex items-center gap-2.5">
              <span class="sec-bar"></span>
              <h2 class="text-base sm:text-lg font-bold text-white">Anime Populer</h2>
            </div>
            <div class="flex items-center gap-2.5">
              <select id="home-anime-sort" aria-label="Urutkan" class="hidden sm:block min-h-[30px] px-2 py-0.5 rounded bg-[#14111D] border border-white/12 text-[11px] text-[#EEEEEE]">
                <option value="pop" ${state.animeSort === 'pop' ? 'selected' : ''}>Popularitas</option>
                <option value="rating" ${state.animeSort === 'rating' ? 'selected' : ''}>Rating</option>
              </select>
              <button type="button" data-go="anime" class="text-xs font-medium text-[#A78BFA] hover:text-white">Lihat Semua →</button>
            </div>
          </div>
          <div id="home-anime-grid" class="flex sm:grid sm:grid-cols-4 gap-3 overflow-x-auto no-scrollbar pb-1"></div>
        </section>

        <section class="space-y-3.5">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2.5">
              <span class="sec-bar"></span>
              <h2 class="text-base sm:text-lg font-bold text-white">Donghua</h2>
            </div>
            <button type="button" data-go="donghua" class="text-xs font-medium text-[#A78BFA] hover:text-white">Lihat Semua →</button>
          </div>
          <div id="home-donghua-grid" class="flex sm:grid sm:grid-cols-3 lg:grid-cols-4 gap-3 overflow-x-auto no-scrollbar pb-1">
            ${Array.from({ length: 4 }).map(() => '<div class="shrink-0 w-[176px] sm:w-auto aspect-[16/10] rounded-xl skeleton"></div>').join('')}
          </div>
        </section>

        <section class="space-y-3.5">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2.5">
              <span class="sec-bar"></span>
              <h2 class="text-base sm:text-lg font-bold text-white">Episode Terbaru</h2>
            </div>
            <button type="button" data-go="donghua" class="text-xs font-medium text-[#A78BFA] hover:text-white">Lihat Semua →</button>
          </div>
          <div id="home-latest-eps" class="space-y-2.5 sm:grid sm:grid-cols-2 sm:gap-3 sm:space-y-0">
            ${Array.from({ length: 4 }).map(() => '<div class="h-16 rounded-xl skeleton"></div>').join('')}
          </div>
        </section>
      </div>
    `;
    icons();

    root.querySelectorAll('[data-go]').forEach((b) => b.addEventListener('click', () => navigate(b.dataset.go)));
    document.getElementById('btn-gacha-watch')?.addEventListener('click', () => {
      const pool = CATALOG_INDEX;
      const pick = pool[Math.floor(Math.random() * pool.length)];
      if (!pick) return;
      showToast(`Gacha: ${pick.title}`);
      if (pick.kind === 'donghua') openDetail('donghua', pick.query, pick.title);
      else openAnimeByQuery(pick.query);
    });
    wireCards(document.getElementById('home-rec-grid'));

    function drawHomeAnime() {
      const box = document.getElementById('home-anime-grid');
      if (!box) return;
      const sorted = [...animeList].sort((a, b) => (state.animeSort === 'rating' ? b.rating - a.rating : b.pop - a.pop));
      box.innerHTML = sorted.slice(0, 8).map((it) => renderMobilePortraitCard({
        kind: 'anime-query', key: it.query, title: it.title, poster: '', year: it.year, genre: it.genres[0], rating: it.rating,
      }, 'w-[126px] sm:w-auto')).join('');
      wireCards(box);
    }

    document.getElementById('home-anime-sort')?.addEventListener('change', (e) => { state.animeSort = e.target.value; drawHomeAnime(); });
    drawHomeAnime();
    renderHomeContinueWatching();
    hydratePosters(CATALOG_INDEX.map((c) => c.title));
    loadLiveHomeData();
    loadHomeMovies();
  }

  function renderHomeContinueWatching() {
    const sec = document.getElementById('home-continue-sec');
    const grid = document.getElementById('home-continue-grid');
    if (!sec || !grid) return;
    const hist = getHistory();
    if (!hist.length) {
      sec.classList.add('hidden');
      return;
    }
    sec.classList.remove('hidden');
    grid.innerHTML = hist.slice(0, 8).map((h) => {
      const secNum = Number(h.watchedSeconds) || 0;
      const pct = Math.min(100, Math.max(8, Math.round((secNum / 1200) * 100)));
      const src = getPosterSrc(h.poster, h.seriesTitle);
      return `
        <button type="button" data-cw-k="${esc(h.kind)}" data-cw-id="${esc(h.seriesKey)}" data-cw-ep="${esc(h.epId || h.epNumber || '')}" data-cw-t="${esc(h.seriesTitle)}" data-cw-sec="${secNum}" data-cw-srv="${esc(h.serverName || '')}" class="shrink-0 w-[210px] sm:w-[235px] panel-box overflow-hidden text-left hover:border-purple-400/60 transition-colors group">
          <div class="relative aspect-video w-full bg-[#1B1728] overflow-hidden">
            <img src="${esc(src)}" alt="" referrerpolicy="no-referrer" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" onerror="window.rescuePoster(this,'${escAttr(h.seriesTitle)}')" />
            <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"></div>
            <span class="absolute top-2 right-2 w-7 h-7 rounded-full bg-[#7C3AED]/90 text-white flex items-center justify-center shadow-lg">
              <i data-lucide="play" class="w-3.5 h-3.5 fill-current" aria-hidden="true"></i>
            </span>
            <div class="absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between gap-1 font-mono-code text-[10px]">
              <span class="px-1.5 py-0.5 rounded bg-black/75 text-purple-200 font-semibold">${esc(h.epLabel || 'EP 1')}</span>
              <span class="text-white/90">${formatDuration(secNum)}</span>
            </div>
            <div class="absolute inset-x-0 bottom-0 h-1 bg-white/20"><div class="h-full bg-[#8B5CF6]" style="width:${pct}%"></div></div>
          </div>
          <div class="p-2.5">
            <div class="text-xs font-semibold text-white truncate">${esc(h.seriesTitle)}</div>
            <div class="text-[10px] text-[#A6A0B8] truncate mt-0.5">${formatWatchDate(h.watchedAt)}</div>
          </div>
        </button>
      `;
    }).join('');
    icons();
    grid.querySelectorAll('[data-cw-k]').forEach((b) => {
      b.addEventListener('click', () => openWatch({
        kind: b.dataset.cwK,
        seriesKey: b.dataset.cwId,
        seriesTitle: b.dataset.cwT,
        epParam: b.dataset.cwEp,
        resumeSec: Number(b.dataset.cwSec) || 0,
        preferredServer: b.dataset.cwSrv || '',
      }));
    });
  }

  async function loadHomeMovies() {
    const box = document.getElementById('home-film-grid');
    if (!box) return;
    try {
      const data = await movieGet(MOVIE_API_CONFIG.endpoints.popularMovies(1));
      const list = Array.isArray(data.results) ? data.results : [];
      if (!list.length) throw new Error('Kosong');
      box.innerHTML = list.slice(0, 6).map((m) => renderMobilePortraitCard({
        kind: m.type === 'tv' ? 'tv' : 'movie',
        key: String(m.id),
        title: m.title,
        poster: m.poster,
        year: m.year || (m.release_date || '').slice(0, 4) || 'HD',
        genre: (m.language || 'EN').toUpperCase(),
        rating: m.rating && Number(m.rating) > 0 ? Number(m.rating).toFixed(1) : '',
      })).join('');
      wireCards(box);
    } catch (err) {
      box.innerHTML = `<div class="col-span-full panel-box p-4 text-xs text-[#A6A0B8]">Gagal memuat katalog Film (${esc(err.message)}).</div>`;
    }
  }

  function drawHeroBanner() {
    const box = document.getElementById('hero-banner');
    if (!box || !state.heroSlides.length) return;
    const s = state.heroSlides[state.heroIdx];
    const title = cleanDonghuaTitle(s.title);
    const epNum = extractEpNum(s.title, s.episode);
    const posterSrc = getPosterSrc(s.poster, title);

    box.innerHTML = `
      <img src="${esc(posterSrc)}" data-poster-key="${esc(title.toLowerCase())}" alt="" aria-hidden="true" referrerpolicy="no-referrer" class="absolute inset-0 w-full h-full object-cover object-top opacity-60 scale-105" onerror="window.rescuePoster(this,'${escAttr(title)}')" />
      <div class="hero-overlay absolute inset-0"></div>

      <div class="slide-in relative z-10 w-full p-5 sm:p-8 flex flex-col justify-end gap-3">
        <div class="flex items-center gap-2">
          <span class="px-2.5 py-0.5 rounded-full bg-[#7C3AED] text-[11px] font-semibold text-white">Donghua</span>
          <span class="px-2.5 py-0.5 rounded-full bg-black/60 border border-white/15 text-[11px] font-medium text-[#EEEEEE]">Ongoing</span>
        </div>

        <h1 class="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight max-w-xl line-clamp-2">${esc(title)}</h1>
        <p class="text-xs sm:text-sm text-[#D6D1E5] max-w-md line-clamp-2 leading-relaxed">${esc(s.title)} — Tonton langsung dengan pilihan server Sub Indo di 7HEAVENLY.</p>

        <div class="flex items-center gap-2.5 text-xs text-[#D6D1E5] font-mono-code">
          <span class="inline-flex items-center gap-1"><span class="text-[#E5C07B]">★</span> 8.7</span>
          <span class="text-white/25">|</span>
          <span>${esc(s.episode || 'Sub Indo')}</span>
          <span class="text-white/25">|</span>
          <span>${esc(s.type || 'Action')}</span>
        </div>

        <div class="pt-1 flex items-center justify-between gap-3 flex-wrap">
          <div class="flex items-center gap-2.5">
            <button type="button" id="hero-watch" class="btn-primary !rounded-full !px-5">
              <i data-lucide="play" class="w-4 h-4 fill-current" aria-hidden="true"></i>
              <span>Tonton Sekarang</span>
            </button>
            <button type="button" id="hero-detail" class="btn-secondary !rounded-full !px-4 bg-black/55 backdrop-blur-sm">
              <i data-lucide="info" class="w-4 h-4" aria-hidden="true"></i>
              <span>Detail</span>
            </button>
          </div>

          <div class="flex items-center gap-1.5">
            ${state.heroSlides.map((_, i) => `<button type="button" data-hdot="${i}" aria-label="Slide ${i + 1}" class="h-1.5 rounded-full transition-all ${i === state.heroIdx ? 'w-5 bg-[#8B5CF6]' : 'w-1.5 bg-white/35'}"></button>`).join('')}
          </div>
        </div>
      </div>
    `;
    icons();

    document.getElementById('hero-watch').addEventListener('click', () => openWatch({ kind: 'donghua', seriesKey: title, seriesTitle: title, poster: posterSrc, epParam: epNum || '' }));
    document.getElementById('hero-detail').addEventListener('click', () => openDetail('donghua', title, title));
    box.querySelectorAll('[data-hdot]').forEach((d) => d.addEventListener('click', () => { state.heroIdx = parseInt(d.dataset.hdot, 10); drawHeroBanner(); }));

    let tx = 0;
    box.ontouchstart = (e) => { tx = e.touches[0].clientX; };
    box.ontouchend = (e) => {
      const dx = e.changedTouches[0].clientX - tx;
      if (Math.abs(dx) > 40) {
        state.heroIdx = dx < 0 ? (state.heroIdx + 1) % state.heroSlides.length : (state.heroIdx - 1 + state.heroSlides.length) % state.heroSlides.length;
        drawHeroBanner();
      }
    };
  }

  async function loadLiveHomeData() {
    const dhGrid = document.getElementById('home-donghua-grid');
    const epBox = document.getElementById('home-latest-eps');
    const heroBox = document.getElementById('hero-banner');
    const notifBox = document.getElementById('notif-list');

    try {
      const data = await apiGet(API_CONFIG.endpoints.donghuaLatest(1));
      const list = Array.isArray(data.results) ? data.results : [];
      state.latestDonghua = list;

      if (notifBox && list.length) {
        notifBox.innerHTML = list.slice(0, 4).map((it) => {
          const t = cleanDonghuaTitle(it.title);
          return `<button type="button" data-notif-t="${esc(t)}" class="w-full text-left p-2 rounded-lg hover:bg-white/5 flex items-center justify-between gap-2"><span class="text-[#EEEEEE] truncate">${esc(t)}</span><span class="font-mono-code text-[10px] text-purple-300 shrink-0">${esc(it.episode || 'Baru')}</span></button>`;
        }).join('');
        notifBox.querySelectorAll('[data-notif-t]').forEach((b) => b.addEventListener('click', () => {
          document.getElementById('notif-popover').classList.add('hidden');
          openDetail('donghua', b.dataset.notifT, b.dataset.notifT);
        }));
      }

      if (list.length) {
        state.heroSlides = list.slice(0, 5);
        state.heroIdx = 0;
        drawHeroBanner();
        clearInterval(heroTimer);
        if (!reducedMotion) {
          heroTimer = setInterval(() => {
            if (state.route !== 'home' || !state.heroSlides.length) return;
            state.heroIdx = (state.heroIdx + 1) % state.heroSlides.length;
            drawHeroBanner();
          }, 7000);
        }

        if (dhGrid) {
          dhGrid.innerHTML = list.slice(0, 8).map((it) => {
            const t = cleanDonghuaTitle(it.title);
            const src = getPosterSrc(it.poster, t);
            return `
              <button type="button" data-card-kind="donghua" data-card-key="${esc(t)}" data-card-title="${esc(t)}" class="landscape-card reveal-item shrink-0 w-[176px] sm:w-auto aspect-[16/10]">
                <img src="${esc(src)}" data-poster-key="${esc(t.toLowerCase())}" alt="${esc(t)}" loading="lazy" referrerpolicy="no-referrer" class="poster-img" onerror="window.rescuePoster(this,'${escAttr(t)}')" />
                <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent"></div>
                <span class="absolute bottom-2 right-2 px-1.5 py-0.5 rounded bg-black/75 border border-white/10 font-mono-code text-[10px] text-purple-200">${esc(it.episode || 'Sub')}</span>
                <div class="absolute bottom-2 left-2.5 right-16">
                  <div class="text-xs sm:text-sm font-semibold text-white truncate">${esc(t)}</div>
                </div>
              </button>
            `;
          }).join('');
          wireCards(dhGrid);
        }

        if (epBox) {
          epBox.innerHTML = list.slice(0, 6).map((it) => {
            const t = cleanDonghuaTitle(it.title);
            const epNum = extractEpNum(it.title, it.episode);
            const src = getPosterSrc(it.poster, t);
            return `
              <button type="button" data-quick-ep-t="${esc(t)}" data-quick-ep-n="${epNum || ''}" class="w-full panel-box p-2.5 flex items-center justify-between gap-3 hover:border-purple-400/50 transition-colors text-left">
                <div class="flex items-center gap-3 min-w-0">
                  <img src="${esc(src)}" data-poster-key="${esc(t.toLowerCase())}" alt="${esc(t)}" loading="lazy" referrerpolicy="no-referrer" class="w-20 h-12 object-cover rounded-lg bg-[#1B1728] shrink-0" onerror="window.rescuePoster(this,'${escAttr(t)}')" />
                  <div class="min-w-0">
                    <div class="text-xs sm:text-sm font-semibold text-white truncate">${esc(t)}</div>
                    <div class="text-[11px] text-[#A6A0B8] mt-0.5">${esc(it.episode || 'Episode Baru')}</div>
                  </div>
                </div>
                <span class="inline-flex items-center gap-1 font-mono-code text-[10px] text-[#A6A0B8] shrink-0">
                  <i data-lucide="calendar" class="w-3 h-3 text-purple-300" aria-hidden="true"></i>
                  <span>Hari ini</span>
                </span>
              </button>
            `;
          }).join('');
          icons();
          epBox.querySelectorAll('[data-quick-ep-t]').forEach((b) => b.addEventListener('click', () => {
            openWatch({ kind: 'donghua', seriesKey: b.dataset.quickEpT, seriesTitle: b.dataset.quickEpT, epParam: b.dataset.quickEpN });
          }));
        }

        hydratePosters(list.slice(0, 12).map((x) => cleanDonghuaTitle(x.title)));
        animateReveal();
      }
    } catch (err) {
      if (heroBox) {
        heroBox.innerHTML = `
          <div class="w-full p-6 sm:p-10 bg-gradient-to-br from-[#231442] via-[#130E22] to-[#0B0A0F]">
            <div class="flex items-center gap-2 mb-2.5">
              <span class="px-2.5 py-0.5 rounded-full bg-[#7C3AED] text-[11px] font-semibold text-white">7HEAVENLY</span>
              <span class="px-2.5 py-0.5 rounded-full bg-black/50 border border-white/15 text-[11px] text-[#EEEEEE]">Anime · Donghua · Film</span>
            </div>
            <h1 class="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">Enter The World Beyond Imagination.</h1>
            <p class="mt-2 text-xs sm:text-sm text-[#C9C3D8] max-w-lg">Pratinjau offline dari API live (${esc(err.message)}). Buka di browser atau deploy ke hosting agar semua poster &amp; stream live jalan penuh.</p>
            <div class="mt-4 flex flex-wrap gap-2.5">
              <button type="button" id="hero-retry" class="btn-primary !rounded-full !px-5"><i data-lucide="play" class="w-4 h-4 fill-current" aria-hidden="true"></i><span>Muat Ulang</span></button>
              <button type="button" id="hero-to-genre" class="btn-secondary !rounded-full !px-4"><i data-lucide="info" class="w-4 h-4" aria-hidden="true"></i><span>Jelajah Genre</span></button>
            </div>
          </div>
        `;
        icons();
        document.getElementById('hero-retry').addEventListener('click', () => { apiCache.delete(API_CONFIG.endpoints.donghuaLatest(1)); loadLiveHomeData(); });
        document.getElementById('hero-to-genre').addEventListener('click', () => navigate('genre'));
      }
      if (dhGrid) {
        const dhFallback = CATALOG_INDEX.filter((x) => x.kind === 'donghua');
        dhGrid.innerHTML = dhFallback.map((it) => `
          <button type="button" data-card-kind="donghua" data-card-key="${esc(it.query)}" data-card-title="${esc(it.title)}" class="landscape-card shrink-0 w-[176px] sm:w-auto aspect-[16/10]">
            <img src="${esc(getPosterSrc('', it.title))}" data-poster-key="${esc(it.title.toLowerCase())}" alt="${esc(it.title)}" class="poster-img" />
            <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent"></div>
            <span class="absolute bottom-2 right-2 px-1.5 py-0.5 rounded bg-black/75 font-mono-code text-[10px] text-white"><span class="text-[#A78BFA]">★</span> ${it.rating}</span>
            <div class="absolute bottom-2 left-2.5 right-14"><div class="text-xs font-semibold text-white truncate">${esc(it.title)}</div></div>
          </button>
        `).join('');
        wireCards(dhGrid);
      }
      if (epBox) epBox.innerHTML = `<div class="col-span-full panel-box p-4 text-xs text-[#A6A0B8]">Episode terbaru otomatis muncul saat terhubung ke API live.</div>`;
    }
  }

  // ==================== 7. CATALOG PAGES ====================
  function renderAnimeCatalogPage() {
    const root = document.getElementById('app-content');
    const animeList = CATALOG_INDEX.filter((x) => x.kind === 'anime');
    root.innerHTML = `
      <div class="space-y-6">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div class="font-mono-code text-xs text-purple-300 uppercase tracking-wider">Anime Jepang</div>
            <h1 class="text-2xl sm:text-3xl font-bold text-white mt-1">Katalog Anime</h1>
          </div>
          <div class="flex flex-wrap gap-2">
            <select id="cat-anime-sort" class="min-h-[38px] px-3 py-1.5 rounded-lg bg-[#14111D] border border-white/12 text-xs text-white">
              <option value="pop" ${state.animeSort === 'pop' ? 'selected' : ''}>Urut: Popularitas</option>
              <option value="rating" ${state.animeSort === 'rating' ? 'selected' : ''}>Urut: Rating</option>
            </select>
            <form id="anime-live-search" class="flex gap-2">
              <input id="anime-live-inp" type="search" placeholder="Cari anime live…" class="w-44 sm:w-56 min-h-[38px] px-3 py-1.5 rounded-lg bg-[#14111D] border border-white/12 text-xs text-white placeholder:text-[#726C85]" />
              <button type="submit" class="btn-primary !min-h-[38px] !py-1 !px-4 !text-xs">Cari</button>
            </form>
          </div>
        </div>
        <div id="anime-cat-grid" class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5"></div>
      </div>
    `;

    function drawDefault() {
      const grid = document.getElementById('anime-cat-grid');
      const sorted = [...animeList].sort((a, b) => (state.animeSort === 'rating' ? b.rating - a.rating : b.pop - a.pop));
      grid.innerHTML = sorted.map((it) => renderPosterCard({
        kind: 'anime-query', key: it.query, title: it.title, poster: '',
        badgeLeft: it.status, badgeRight: 'Anime', meta: `${it.year} • ${it.genres[0]}`, rating: it.rating,
      })).join('');
      wireCards(grid);
      hydratePosters(sorted.map((x) => x.title));
    }

    document.getElementById('cat-anime-sort').addEventListener('change', (e) => { state.animeSort = e.target.value; drawDefault(); });
    document.getElementById('anime-live-search').addEventListener('submit', async (e) => {
      e.preventDefault();
      const q = document.getElementById('anime-live-inp').value.trim();
      if (!q) { drawDefault(); return; }
      const grid = document.getElementById('anime-cat-grid');
      grid.innerHTML = skeletons(10);
      try {
        const res = await apiGet(API_CONFIG.endpoints.animeSearch(q));
        const list = Array.isArray(res.results) ? res.results : [];
        if (!list.length) { grid.innerHTML = `<div class="col-span-full panel-box p-6 text-sm text-[#A6A0B8]">Anime "${esc(q)}" tidak ditemukan.</div>`; return; }
        grid.innerHTML = list.map((it) => renderPosterCard({
          kind: 'anime', key: it.id, title: it.title, poster: it.poster,
          badgeLeft: it.info || 'TV', badgeRight: 'Anime', meta: 'Sub Indo', rating: String(it.rating || '').replace('★', '').trim(),
        })).join('');
        wireCards(grid);
      } catch (err) {
        grid.innerHTML = `<div class="col-span-full panel-box p-5 text-sm text-[#A6A0B8]">Gagal mencari anime (${esc(err.message)}).</div>`;
      }
    });
    drawDefault();
  }

  async function renderDonghuaCatalogPage() {
    const root = document.getElementById('app-content');
    root.innerHTML = `
      <div class="space-y-6">
        <div class="flex flex-wrap items-end justify-between gap-3">
          <div>
            <div class="font-mono-code text-xs text-purple-300 uppercase tracking-wider">Donghua China</div>
            <h1 class="text-2xl sm:text-3xl font-bold text-white mt-1">Katalog Donghua</h1>
          </div>
          <div class="flex items-center gap-2">
            <button type="button" id="dh-prev" ${state.donghuaPage <= 1 ? 'disabled' : ''} class="btn-secondary !min-h-[36px] !py-1 !px-3 !text-xs">← Prev</button>
            <span class="font-mono-code text-xs text-purple-300 px-2">Hal ${state.donghuaPage}</span>
            <button type="button" id="dh-next" class="btn-secondary !min-h-[36px] !py-1 !px-3 !text-xs">Next →</button>
          </div>
        </div>
        <div id="dh-cat-grid" class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5">${skeletons(10)}</div>
      </div>
    `;
    document.getElementById('dh-prev').addEventListener('click', () => { if (state.donghuaPage > 1) { state.donghuaPage -= 1; renderDonghuaCatalogPage(); } });
    document.getElementById('dh-next').addEventListener('click', () => { state.donghuaPage += 1; renderDonghuaCatalogPage(); });

    const grid = document.getElementById('dh-cat-grid');
    try {
      const data = await apiGet(API_CONFIG.endpoints.donghuaLatest(state.donghuaPage));
      const list = Array.isArray(data.results) ? data.results : [];
      if (!list.length) { grid.innerHTML = `<div class="col-span-full panel-box p-6 text-sm text-[#A6A0B8]">Tidak ada data di halaman ini.</div>`; return; }
      grid.innerHTML = list.map((it) => {
        const t = cleanDonghuaTitle(it.title);
        return renderPosterCard({ kind: 'donghua', key: t, title: t, poster: it.poster, badgeLeft: it.episode || 'Sub Indo', badgeRight: it.type || 'ONA', meta: 'Donghua • China' });
      }).join('');
      wireCards(grid);
      hydratePosters(list.map((x) => cleanDonghuaTitle(x.title)));
    } catch (err) {
      grid.innerHTML = `<div class="col-span-full panel-box p-6 text-sm text-[#A6A0B8]">Gagal memuat Donghua (${esc(err.message)}).</div>`;
    }
  }

  async function renderMovieCatalogPage() {
    const root = document.getElementById('app-content');
    const tab = state.filmTab || 'trending';
    const page = state.filmPage || 1;
    const genreId = Number(state.filmGenreId) || 0;

    root.innerHTML = `
      <div class="space-y-5">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div class="font-mono-code text-xs text-purple-300 uppercase tracking-wider">Bioskop &amp; Box Office</div>
            <h1 class="text-2xl sm:text-3xl font-bold text-white mt-1">Katalog Film</h1>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <div class="flex gap-1.5" role="tablist">
              <button type="button" role="tab" aria-selected="${genreId === 0 && tab === 'trending'}" data-ftab="trending" class="filter-pill">Populer</button>
              <button type="button" role="tab" aria-selected="${genreId === 0 && tab === 'latest'}" data-ftab="latest" class="filter-pill">Terbaru</button>
              <button type="button" role="tab" aria-selected="${genreId === 0 && tab === 'indo'}" data-ftab="indo" class="filter-pill">Indonesia</button>
            </div>
            <form id="film-live-search" class="flex gap-2">
              <input id="film-live-inp" type="search" placeholder="Cari judul film…" class="w-40 sm:w-52 min-h-[36px] px-3 py-1 rounded-lg bg-[#14111D] border border-white/12 text-xs text-white placeholder:text-[#726C85]" />
              <button type="submit" class="btn-primary !min-h-[36px] !py-1 !px-3.5 !text-xs">Cari</button>
            </form>
          </div>
        </div>

        <div class="flex gap-1.5 overflow-x-auto no-scrollbar pb-1" role="tablist" aria-label="Genre Film">
          ${MOVIE_GENRES.map((g) => `<button type="button" role="tab" aria-selected="${genreId === g.id}" data-fgid="${g.id}" class="filter-pill !text-xs !py-1 !px-3 shrink-0">${esc(g.name)}</button>`).join('')}
        </div>

        <div id="film-cat-grid" class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5">${skeletons(10)}</div>

        <div class="flex items-center justify-center gap-3 pt-2">
          <button type="button" id="film-prev" ${page <= 1 ? 'disabled' : ''} class="btn-secondary !min-h-[36px] !py-1 !px-3.5 !text-xs">← Prev</button>
          <span class="font-mono-code text-xs text-purple-300">Hal ${page}</span>
          <button type="button" id="film-next" class="btn-secondary !min-h-[36px] !py-1 !px-3.5 !text-xs">Next →</button>
        </div>
      </div>
    `;

    root.querySelectorAll('[data-ftab]').forEach((b) => b.addEventListener('click', () => {
      state.filmTab = b.dataset.ftab;
      state.filmGenreId = 0;
      state.filmPage = 1;
      renderMovieCatalogPage();
    }));
    root.querySelectorAll('[data-fgid]').forEach((b) => b.addEventListener('click', () => {
      state.filmGenreId = parseInt(b.dataset.fgid, 10) || 0;
      state.filmPage = 1;
      renderMovieCatalogPage();
    }));
    document.getElementById('film-prev').addEventListener('click', () => { if (state.filmPage > 1) { state.filmPage -= 1; renderMovieCatalogPage(); } });
    document.getElementById('film-next').addEventListener('click', () => { state.filmPage = (state.filmPage || 1) + 1; renderMovieCatalogPage(); });

    const grid = document.getElementById('film-cat-grid');
    document.getElementById('film-live-search').addEventListener('submit', async (e) => {
      e.preventDefault();
      const q = document.getElementById('film-live-inp').value.trim();
      if (!q) { renderMovieCatalogPage(); return; }
      grid.innerHTML = skeletons(10);
      try {
        const res = await movieGet(MOVIE_API_CONFIG.endpoints.search(q, 'multi', 1));
        const list = Array.isArray(res.results) ? res.results : [];
        if (!list.length) { grid.innerHTML = `<div class="col-span-full panel-box p-6 text-sm text-[#A6A0B8]">Film "${esc(q)}" tidak ditemukan.</div>`; return; }
        grid.innerHTML = list.map((m) => renderPosterCard({
          kind: m.type === 'tv' ? 'tv' : 'movie',
          key: String(m.id),
          title: m.title,
          poster: m.poster,
          badgeLeft: m.year || (m.release_date || '').slice(0, 4) || 'HD',
          badgeRight: m.type === 'tv' ? 'Series' : 'Film',
          meta: (m.language || 'Sub Indo').toUpperCase(),
          rating: m.rating && Number(m.rating) > 0 ? Number(m.rating).toFixed(1) : '',
        })).join('');
        wireCards(grid);
      } catch (err) {
        grid.innerHTML = `<div class="col-span-full panel-box p-6 text-sm text-[#A6A0B8]">Gagal mencari film (${esc(err.message)}).</div>`;
      }
    });

    try {
      let list = [];
      if (genreId === 0 && tab === 'indo') {
        const indoQueries = page === 1
          ? ['Merah Putih', 'Kadet 1947', 'Jenderal Soedirman', 'Agak Laen', 'Pengabdi Setan', 'KKN di Desa Penari', 'Foxtrot Six', 'The Raid']
          : page === 2
            ? ['Laskar Pelangi', 'Habibie Ainun', 'Gundala', 'Sri Asih', 'Dilan 1990', 'Mencuri Raden Saleh', '13 Bom di Jakarta', 'Sewu Dino']
            : ['Perburuan', 'Battle of Surabaya', 'Warkop DKI Reborn', 'Cek Toko Sebelah', 'Ngeri-Ngeri Sedap', 'Miracle in Cell No. 7', 'Qodrat', 'Waktu Maghrib'];
        const batches = await Promise.allSettled(
          indoQueries.map((q) => movieGet(MOVIE_API_CONFIG.endpoints.search(q, 'movie', 1)))
        );
        const seen = new Set();
        batches.forEach((b) => {
          if (b.status !== 'fulfilled' || !Array.isArray(b.value?.results)) return;
          const exactId = b.value.results.find((m) => m.language === 'id' && !seen.has(m.id))
            || b.value.results.find((m) => !seen.has(m.id));
          if (exactId) {
            seen.add(exactId.id);
            list.push(exactId);
          }
        });
      } else {
        const ep = genreId > 0
          ? MOVIE_API_CONFIG.endpoints.byGenre(genreId, 'movie', page)
          : tab === 'latest'
            ? MOVIE_API_CONFIG.endpoints.movies(page)
            : MOVIE_API_CONFIG.endpoints.popularMovies(page);
        const data = await movieGet(ep);
        list = Array.isArray(data.results) ? data.results : [];
      }
      if (!list.length) { grid.innerHTML = `<div class="col-span-full panel-box p-6 text-sm text-[#A6A0B8]">Tidak ada film di halaman ini.</div>`; return; }
      grid.innerHTML = list.map((m) => renderPosterCard({
        kind: 'movie',
        key: String(m.id),
        title: m.title,
        poster: m.poster,
        badgeLeft: m.year || (m.release_date || '').slice(0, 4) || 'HD',
        badgeRight: 'Film',
        meta: (m.language || 'Sub Indo').toUpperCase(),
        rating: m.rating && Number(m.rating) > 0 ? Number(m.rating).toFixed(1) : '',
      })).join('');
      wireCards(grid);
    } catch (err) {
      grid.innerHTML = `<div class="col-span-full panel-box p-6 text-sm text-[#A6A0B8]">Gagal memuat katalog Film (${esc(err.message)}).</div>`;
    }
  }

  async function renderSeriesCatalogPage() {
    const root = document.getElementById('app-content');
    const tab = state.seriesTab || 'trending';
    const page = state.seriesPage || 1;

    root.innerHTML = `
      <div class="space-y-6">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div class="font-mono-code text-xs text-purple-300 uppercase tracking-wider">TV Series · Drakor · Barat</div>
            <h1 class="text-2xl sm:text-3xl font-bold text-white mt-1">Katalog Series</h1>
          </div>
          <div class="flex gap-1.5" role="tablist">
            <button type="button" role="tab" aria-selected="${tab === 'trending'}" data-stab="trending" class="filter-pill">Trending</button>
            <button type="button" role="tab" aria-selected="${tab === 'latest'}" data-stab="latest" class="filter-pill">Populer</button>
            <button type="button" role="tab" aria-selected="${tab === 'netflix'}" data-stab="netflix" class="filter-pill">Top Rated</button>
          </div>
        </div>

        <div id="series-cat-grid" class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5">${skeletons(10)}</div>

        <div class="flex items-center justify-center gap-3 pt-2">
          <button type="button" id="ser-prev" ${page <= 1 ? 'disabled' : ''} class="btn-secondary !min-h-[36px] !py-1 !px-3.5 !text-xs">← Prev</button>
          <span class="font-mono-code text-xs text-purple-300">Hal ${page}</span>
          <button type="button" id="ser-next" class="btn-secondary !min-h-[36px] !py-1 !px-3.5 !text-xs">Next →</button>
        </div>
      </div>
    `;

    root.querySelectorAll('[data-stab]').forEach((b) => b.addEventListener('click', () => {
      state.seriesTab = b.dataset.stab;
      state.seriesPage = 1;
      renderSeriesCatalogPage();
    }));
    document.getElementById('ser-prev').addEventListener('click', () => { if (state.seriesPage > 1) { state.seriesPage -= 1; renderSeriesCatalogPage(); } });
    document.getElementById('ser-next').addEventListener('click', () => { state.seriesPage = (state.seriesPage || 1) + 1; renderSeriesCatalogPage(); });

    const grid = document.getElementById('series-cat-grid');
    try {
      const ep = tab === 'netflix'
        ? MOVIE_API_CONFIG.endpoints.topRatedTv(page)
        : tab === 'latest'
          ? MOVIE_API_CONFIG.endpoints.tv(page)
          : MOVIE_API_CONFIG.endpoints.trendingTv(page);
      const data = await movieGet(ep);
      const list = Array.isArray(data.results) ? data.results : [];
      if (!list.length) { grid.innerHTML = `<div class="col-span-full panel-box p-6 text-sm text-[#A6A0B8]">Tidak ada series di halaman ini.</div>`; return; }
      grid.innerHTML = list.map((m) => renderPosterCard({
        kind: 'tv',
        key: String(m.id),
        title: m.title,
        poster: m.poster,
        badgeLeft: m.year || (m.release_date || '').slice(0, 4) || 'Series',
        badgeRight: tab === 'netflix' ? 'Top' : 'TV',
        meta: (m.language || 'Sub Indo').toUpperCase(),
        rating: m.rating && Number(m.rating) > 0 ? Number(m.rating).toFixed(1) : '',
      })).join('');
      wireCards(grid);
    } catch (err) {
      grid.innerHTML = `<div class="col-span-full panel-box p-6 text-sm text-[#A6A0B8]">Gagal memuat Series (${esc(err.message)}).</div>`;
    }
  }

  function renderStatusPage(statusName) {
    const root = document.getElementById('app-content');
    const items = CATALOG_INDEX.filter((x) => x.status === statusName);
    root.innerHTML = `
      <div class="space-y-6">
        <div>
          <div class="font-mono-code text-xs text-purple-300 uppercase tracking-wider">Filter Status</div>
          <h1 class="text-2xl sm:text-3xl font-bold text-white mt-1">${statusName} Anime &amp; Donghua</h1>
        </div>
        <div id="status-grid" class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5">
          ${items.map((it) => renderPosterCard({
            kind: it.kind === 'anime' ? 'anime-query' : 'donghua', key: it.query, title: it.title, poster: '',
            badgeLeft: it.status, badgeRight: it.kind === 'donghua' ? 'Donghua' : 'Anime', meta: `${it.year} • ${it.genres[0]}`, rating: it.rating,
          })).join('')}
        </div>
      </div>
    `;
    wireCards(document.getElementById('status-grid'));
    hydratePosters(items.map((x) => x.title));
  }

  function renderGenrePage() {
    const root = document.getElementById('app-content');
    const filtered = CATALOG_INDEX.filter((x) => x.genres.includes(state.selectedGenre));
    root.innerHTML = `
      <div class="space-y-6">
        <div>
          <div class="font-mono-code text-xs text-purple-300 uppercase tracking-wider">Kategori</div>
          <h1 class="text-2xl sm:text-3xl font-bold text-white mt-1">Jelajah Genre</h1>
        </div>
        <div class="flex gap-2 overflow-x-auto no-scrollbar pb-1" role="tablist">
          ${ALL_GENRES.map((g) => `<button type="button" role="tab" aria-selected="${g === state.selectedGenre}" data-g="${g}" class="filter-pill">${g}</button>`).join('')}
        </div>
        <div id="genre-grid" class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5">
          ${filtered.map((it) => renderPosterCard({
            kind: it.kind === 'anime' ? 'anime-query' : 'donghua', key: it.query, title: it.title, poster: '',
            badgeLeft: it.status, badgeRight: it.kind === 'donghua' ? 'Donghua' : 'Anime', meta: `${it.year} • ${it.genres.join(', ')}`, rating: it.rating,
          })).join('')}
        </div>
      </div>
    `;
    root.querySelectorAll('[data-g]').forEach((b) => b.addEventListener('click', () => { state.selectedGenre = b.dataset.g; renderGenrePage(); }));
    wireCards(document.getElementById('genre-grid'));
    hydratePosters(filtered.map((x) => x.title));
  }

  // ==================== 7B. JADWAL RILIS HARIAN & WATCH PARTY ====================
  async function renderSchedulePage() {
    const root = document.getElementById('app-content');
    const DAYS = [
      { key: 'monday', label: 'Senin' },
      { key: 'tuesday', label: 'Selasa' },
      { key: 'wednesday', label: 'Rabu' },
      { key: 'thursday', label: 'Kamis' },
      { key: 'friday', label: 'Jumat' },
      { key: 'saturday', label: 'Sabtu' },
      { key: 'sunday', label: 'Minggu' },
    ];
    const dayKeys = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    if (!state.scheduleDay) state.scheduleDay = dayKeys[new Date().getDay()] || 'monday';
    const activeDay = state.scheduleDay;

    root.innerHTML = `
      <div class="space-y-6">
        <div>
          <div class="font-mono-code text-xs text-purple-300 uppercase tracking-wider">Update Mingguan</div>
          <h1 class="text-2xl sm:text-3xl font-bold text-white mt-1">Jadwal Rilis Donghua</h1>
        </div>
        <div class="flex gap-1.5 overflow-x-auto no-scrollbar pb-1" role="tablist">
          ${DAYS.map((d) => `<button type="button" role="tab" aria-selected="${d.key === activeDay}" data-sday="${d.key}" class="filter-pill shrink-0">${d.label}</button>`).join('')}
        </div>
        <div id="sched-grid" class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5">${skeletons(10)}</div>
      </div>
    `;

    root.querySelectorAll('[data-sday]').forEach((b) => b.addEventListener('click', () => {
      state.scheduleDay = b.dataset.sday;
      renderSchedulePage();
    }));

    const grid = document.getElementById('sched-grid');
    try {
      const data = await apiGet(API_CONFIG.endpoints.donghuaSchedule(activeDay));
      const list = Array.isArray(data.results) ? data.results : (Array.isArray(data) ? data : []);
      if (!list.length) {
        grid.innerHTML = `<div class="col-span-full panel-box p-6 text-sm text-[#A6A0B8]">Belum ada jadwal rilis untuk hari ini.</div>`;
        return;
      }
      grid.innerHTML = list.map((it) => {
        const t = cleanDonghuaTitle(it.title);
        return renderPosterCard({
          kind: 'donghua',
          key: t,
          title: t,
          poster: it.poster,
          badgeLeft: it.time || it.episode || 'Rilis',
          badgeRight: 'Jadwal',
          meta: it.type || 'Donghua Sub Indo',
        });
      }).join('');
      wireCards(grid);
      hydratePosters(list.map((x) => cleanDonghuaTitle(x.title)));
    } catch (err) {
      grid.innerHTML = `<div class="col-span-full panel-box p-6 text-sm text-[#A6A0B8]">Gagal memuat jadwal rilis (${esc(err.message)}).</div>`;
    }
  }

  function makeRoomCode() {
    return Math.random().toString(36).substring(2, 8).toUpperCase();
  }

  function getRoomShareUrl(code) {
    const base = window.location.href.split('#')[0];
    return `${base}#room-${encodeURIComponent(code)}`;
  }

  async function renderWatchPartyPage(roomCodeInput = '') {
    const root = document.getElementById('app-content');
    const code = String(roomCodeInput || state.roomId || '').trim().toUpperCase();
    state.roomId = code;

    if (!code) {
      const hist = getHistory();
      const latest = hist[0] || null;
      root.innerHTML = `
        <div class="max-w-2xl mx-auto space-y-6">
          <div class="panel-box p-6 sm:p-8 space-y-5">
            <div class="flex items-center gap-3">
              <div class="w-11 h-11 rounded-xl bg-[#6D28D9]/25 border border-purple-400/35 flex items-center justify-center text-purple-300">
                <i data-lucide="users" class="w-5 h-5" aria-hidden="true"></i>
              </div>
              <div>
                <div class="font-mono-code text-[11px] text-purple-300 uppercase tracking-wider">Firebase Live Sync</div>
                <h1 class="text-xl sm:text-2xl font-bold text-white">Nonton Bareng (Watch Party)</h1>
              </div>
            </div>
            <p class="text-xs sm:text-sm text-[#A6A0B8] leading-relaxed">Buat ruang nonton bareng dan bagikan link room-nya ke temanmu. Judul, episode, dan live chat otomatis tersinkronisasi real-time.</p>

            <div class="grid sm:grid-cols-2 gap-3 pt-1">
              <button type="button" id="btn-create-room" class="btn-primary !justify-center">
                <i data-lucide="plus-circle" class="w-4 h-4" aria-hidden="true"></i>
                <span>Buat Room Baru</span>
              </button>
              <form id="form-join-room" class="flex gap-2">
                <input id="inp-join-code" type="text" maxlength="10" placeholder="Kode room (mis. A7K92B)" class="flex-1 min-h-[42px] px-3 py-2 rounded-lg bg-[#0B0A0F] border border-white/12 text-xs text-white uppercase font-mono-code placeholder:normal-case placeholder:text-[#726C85]" />
                <button type="submit" class="btn-secondary !min-h-[42px] !px-4 !text-xs">Gabung</button>
              </form>
            </div>

            ${latest ? `
              <div class="pt-3 border-t border-white/10 flex items-center justify-between gap-3">
                <div class="min-w-0">
                  <div class="text-[11px] text-[#A6A0B8]">Tontonan terakhir kamu:</div>
                  <div class="text-xs font-semibold text-white truncate">${esc(latest.seriesTitle)} (${esc(latest.epLabel || 'EP 1')})</div>
                </div>
                <button type="button" id="btn-room-from-last" class="btn-secondary !min-h-[34px] !py-1 !px-3 !text-xs shrink-0">Nobar Ini →</button>
              </div>
            ` : ''}
          </div>
        </div>
      `;
      icons();

      const createWithMedia = async (mediaObj) => {
        const newCode = makeRoomCode();
        const user = getSession();
        const hostName = user?.username || 'Host 7H';
        const roomPayload = {
          code: newCode,
          host: hostName,
          media: mediaObj,
          updatedAt: Date.now(),
          messages: [{ id: Date.now().toString(36), user: 'System', text: `${hostName} membuat room #${newCode}`, at: Date.now() }],
        };
        saveJSON(`7h_room_${newCode}`, roomPayload);
        if (fbDb) {
          try { await withTimeout(fbDb.collection('watch_rooms').doc(newCode).set(roomPayload), 3500); } catch {}
        }
        try { window.history.replaceState({ route: 'party', roomId: newCode }, '', `#room-${newCode}`); } catch {}
        renderWatchPartyPage(newCode);
      };

      document.getElementById('btn-create-room').addEventListener('click', () => {
        createWithMedia({
          kind: latest?.kind || 'movie',
          seriesKey: latest?.seriesKey || '969681',
          seriesTitle: latest?.seriesTitle || 'Spider-Man: Brand New Day',
          poster: latest?.poster || '',
          epParam: latest?.epId || latest?.epNumber || '1:1',
          epLabel: latest?.epLabel || 'Full Movie',
        });
      });

      document.getElementById('btn-room-from-last')?.addEventListener('click', () => {
        createWithMedia({
          kind: latest.kind,
          seriesKey: latest.seriesKey,
          seriesTitle: latest.seriesTitle,
          poster: latest.poster || '',
          epParam: latest.epId || latest.epNumber || '1:1',
          epLabel: latest.epLabel || 'EP 1',
        });
      });

      document.getElementById('form-join-room').addEventListener('submit', (e) => {
        e.preventDefault();
        const val = document.getElementById('inp-join-code').value.trim().toUpperCase();
        if (!val) return;
        try { window.history.replaceState({ route: 'party', roomId: val }, '', `#room-${val}`); } catch {}
        renderWatchPartyPage(val);
      });
      return;
    }

    // Active room view
    root.innerHTML = `
      <div class="space-y-5">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div class="flex items-center gap-2.5">
            <button type="button" id="btn-leave-room" class="btn-secondary !min-h-[36px] !py-1 !px-3 !text-xs">← Keluar Room</button>
            <span class="px-2.5 py-1 rounded bg-[#6D28D9]/25 border border-purple-400/35 font-mono-code text-xs font-bold text-purple-200">ROOM #${esc(code)}</span>
          </div>
          <button type="button" id="btn-copy-room" class="btn-primary !min-h-[36px] !py-1 !px-3.5 !text-xs">
            <i data-lucide="share-2" class="w-3.5 h-3.5" aria-hidden="true"></i>
            <span>Salin Link Nobar</span>
          </button>
        </div>

        <div class="grid lg:grid-cols-3 gap-4">
          <div class="lg:col-span-2 space-y-3">
            <div id="room-stage" class="aspect-video w-full rounded-xl overflow-hidden bg-black border border-white/10">
              <div class="w-full h-full skeleton"></div>
            </div>
            <div class="panel-box p-3.5 flex flex-wrap items-center justify-between gap-3">
              <div class="min-w-0">
                <div id="room-media-title" class="text-sm sm:text-base font-bold text-white truncate">Memuat ruang nobar...</div>
                <div id="room-media-sub" class="text-xs text-[#A6A0B8] mt-0.5">Sinkronisasi real-time</div>
              </div>
              <form id="room-change-form" class="flex gap-2">
                <input id="room-search-inp" type="search" placeholder="Ganti film/anime..." class="w-40 sm:w-48 min-h-[36px] px-3 py-1 rounded-lg bg-[#0B0A0F] border border-white/12 text-xs text-white placeholder:text-[#726C85]" />
                <button type="submit" class="btn-secondary !min-h-[36px] !py-1 !px-3 !text-xs">Ganti</button>
              </form>
            </div>
            <div id="room-pick-results" class="hidden grid grid-cols-2 sm:grid-cols-4 gap-2.5"></div>
          </div>

          <div class="panel-box p-3.5 flex flex-col h-[420px] lg:h-auto">
            <div class="flex items-center justify-between pb-2.5 border-b border-white/10">
              <span class="font-mono-code text-xs font-semibold text-white">LIVE CHAT ROOM</span>
              <span class="text-[11px] text-emerald-400">● Online</span>
            </div>
            <div id="room-chat-list" class="flex-1 overflow-y-auto space-y-2.5 py-3 pr-1"></div>
            <form id="room-chat-form" class="flex gap-2 pt-2 border-t border-white/10">
              <input id="room-chat-inp" type="text" placeholder="Ketik pesan nobar..." class="flex-1 min-h-[38px] px-3 py-1.5 rounded-full bg-[#0B0A0F] border border-white/12 text-xs text-white placeholder:text-[#726C85]" />
              <button type="submit" class="w-9 h-9 rounded-full bg-[#6D28D9] text-white flex items-center justify-center shrink-0">
                <i data-lucide="send" class="w-3.5 h-3.5" aria-hidden="true"></i>
              </button>
            </form>
          </div>
        </div>
      </div>
    `;
    icons();

    document.getElementById('btn-leave-room').addEventListener('click', () => {
      state.roomId = '';
      try { window.history.replaceState({ route: 'party' }, '', '#party'); } catch {}
      renderWatchPartyPage('');
    });

    document.getElementById('btn-copy-room').addEventListener('click', () => {
      const link = getRoomShareUrl(code);
      if (navigator.share) navigator.share({ title: `Nobar 7HEAVENLY #${code}`, url: link }).catch(() => {});
      else if (navigator.clipboard) navigator.clipboard.writeText(link).then(() => showToast('Link Watch Party disalin!')).catch(() => showToast(link));
      else showToast(link);
    });

    let currentRoomData = loadJSON(`7h_room_${code}`, {
      code,
      host: 'Host',
      media: { kind: 'movie', seriesKey: '969681', seriesTitle: 'Spider-Man: Brand New Day', epParam: '1:1', epLabel: 'Full Movie' },
      messages: [],
    });
    let renderedMediaSig = '';

    async function applyRoomSnapshot(rData) {
      if (!rData) return;
      currentRoomData = rData;
      saveJSON(`7h_room_${code}`, rData);
      const m = rData.media || {};
      const sig = `${m.kind}:${m.seriesKey}:${m.epParam}`;
      const titleEl = document.getElementById('room-media-title');
      const subEl = document.getElementById('room-media-sub');
      if (titleEl) titleEl.textContent = m.seriesTitle || 'Ruang Nobar';
      if (subEl) subEl.textContent = `${m.epLabel || 'Live'} · Host: ${rData.host || '7H'}`;

      if (sig !== renderedMediaSig) {
        renderedMediaSig = sig;
        const stage = document.getElementById('room-stage');
        if (stage) {
          if (m.kind === 'movie' || m.kind === 'tv') {
            const parts = String(m.epParam || '1:1').split(':');
            const s = Math.max(1, parseInt(parts[0], 10) || 1);
            const e = Math.max(1, parseInt(parts[1], 10) || 1);
            const url = MOVIE_API_CONFIG.endpoints.playerUrl(m.seriesKey, m.kind, s, e, 1);
            stage.innerHTML = `<iframe src="${esc(url)}" class="w-full h-full border-0" allow="autoplay; fullscreen; picture-in-picture; encrypted-media" allowfullscreen></iframe>`;
          } else {
            try {
              const path = m.kind === 'donghua' ? API_CONFIG.endpoints.donghuaStream(m.seriesKey, m.epParam) : API_CONFIG.endpoints.animeStream(m.epParam);
              const sData = await apiGet(path);
              const srvs = m.kind === 'donghua' ? (sData.servers || []) : (sData.streams || []);
              const picked = srvs[pickSubIndoServer(srvs)];
              if (picked?.url) {
                stage.innerHTML = `<iframe src="${esc(picked.url)}" class="w-full h-full border-0" allow="autoplay; fullscreen; picture-in-picture; encrypted-media" allowfullscreen></iframe>`;
              }
            } catch {}
          }
        }
      }

      const chatBox = document.getElementById('room-chat-list');
      if (chatBox) {
        const msgs = Array.isArray(rData.messages) ? rData.messages : [];
        chatBox.innerHTML = msgs.map((msg) => `
          <div class="text-xs space-y-0.5">
            <div class="flex items-center gap-1.5">
              <span class="font-semibold text-purple-300">${esc(msg.user || 'User')}</span>
              <span class="text-[10px] text-[#726C85]">${formatRelativeTime(msg.at)}</span>
            </div>
            <p class="text-[#EEEEEE] leading-snug break-words">${esc(msg.text)}</p>
          </div>
        `).join('');
        chatBox.scrollTop = chatBox.scrollHeight;
      }
    }

    applyRoomSnapshot(currentRoomData);

    if (fbDb) {
      try {
        activeRoomUnsub = fbDb.collection('watch_rooms').doc(code).onSnapshot((doc) => {
          if (doc.exists) applyRoomSnapshot(doc.data());
        });
      } catch {}
    }

    document.getElementById('room-chat-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const inp = document.getElementById('room-chat-inp');
      const txt = inp.value.trim();
      if (!txt) return;
      inp.value = '';
      const user = getSession();
      const msgObj = { id: Date.now().toString(36), user: user?.username || 'Tamu 7H', text: txt, at: Date.now() };
      const nextMsgs = [...(currentRoomData.messages || []), msgObj].slice(-60);
      currentRoomData = { ...currentRoomData, messages: nextMsgs, updatedAt: Date.now() };
      applyRoomSnapshot(currentRoomData);
      if (fbDb) {
        try { await fbDb.collection('watch_rooms').doc(code).set(currentRoomData, { merge: true }); } catch {}
      }
    });

    document.getElementById('room-change-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const q = document.getElementById('room-search-inp').value.trim();
      if (!q) return;
      const box = document.getElementById('room-pick-results');
      box.classList.remove('hidden');
      box.innerHTML = skeletons(4);
      try {
        const res = await movieGet(MOVIE_API_CONFIG.endpoints.search(q, 'multi', 1));
        const list = (res.results || []).slice(0, 4);
        if (!list.length) { box.innerHTML = `<div class="col-span-full text-xs text-[#A6A0B8]">Tidak ditemukan.</div>`; return; }
        box.innerHTML = list.map((it) => `
          <button type="button" data-rpick-k="${it.type === 'tv' ? 'tv' : 'movie'}" data-rpick-id="${esc(String(it.id))}" data-rpick-t="${esc(it.title)}" class="panel-box p-2 text-left hover:border-purple-400">
            <div class="text-xs font-semibold text-white truncate">${esc(it.title)}</div>
            <div class="text-[10px] text-[#A6A0B8]">${it.type === 'tv' ? 'Series (S1 EP1)' : 'Film'}</div>
          </button>
        `).join('');
        box.querySelectorAll('[data-rpick-id]').forEach((b) => b.addEventListener('click', async () => {
          box.classList.add('hidden');
          const nextMedia = {
            kind: b.dataset.rpickK,
            seriesKey: b.dataset.rpickId,
            seriesTitle: b.dataset.rpickT,
            epParam: '1:1',
            epLabel: b.dataset.rpickK === 'tv' ? 'S1 · EP 1' : 'Full Movie',
          };
          currentRoomData = { ...currentRoomData, media: nextMedia, updatedAt: Date.now() };
          applyRoomSnapshot(currentRoomData);
          if (fbDb) {
            try { await fbDb.collection('watch_rooms').doc(code).set(currentRoomData, { merge: true }); } catch {}
          }
          showToast(`Memutar ${b.dataset.rpickT} di room!`);
        }));
      } catch {
        box.innerHTML = `<div class="col-span-full text-xs text-[#A6A0B8]">Gagal mencari judul.</div>`;
      }
    });
  }


  async function renderLeaderboardPage() {
    const root = document.getElementById('app-content');
    const st = getStats();
    const user = getSession();
    const curName = user?.username || 'Kamu (Lokal)';
    const curXp = Number(st.xp) || 0;
    const curEps = Number(st.epsWatched) || 0;

    const baseMembers = [
      { username: 'HeavenlyLord', xp: 1850, eps: 74, badge: 'Founder' },
      { username: 'DaoSeeker_ID', xp: 1420, eps: 56, badge: 'Marathoner' },
      { username: 'Kultivator99', xp: 1180, eps: 47, badge: 'Donghua Fan' },
      { username: 'CinephileIndo', xp: 940, eps: 37, badge: 'Movie Buff' },
      { username: 'NightWatcher', xp: 760, eps: 30, badge: 'Midnight' },
      { username: 'BladeRunner7H', xp: 590, eps: 23, badge: 'Active' },
      { username: 'SubIndoHunter', xp: 430, eps: 17, badge: 'Collector' },
      { username: 'SakuraStream', xp: 290, eps: 11, badge: 'Rising' },
    ];

    let cloudMembers = [];
    if (fbDb) {
      try {
        const snap = await withTimeout(fbDb.collection('users').orderBy('stats.xp', 'desc').limit(10).get(), 3500);
        if (snap && !snap.empty) {
          snap.forEach((doc) => {
            const d = doc.data() || {};
            const uname = d.profile?.username;
            const uxp = Number(d.stats?.xp) || 0;
            const ueps = Number(d.stats?.epsWatched) || 0;
            if (uname) cloudMembers.push({ username: uname, xp: uxp, eps: ueps, badge: 'Cloud Member' });
          });
        }
      } catch {}
    }

    const merged = [...cloudMembers, ...baseMembers];
    const selfIdx = merged.findIndex((m) => m.username.toLowerCase() === curName.toLowerCase());
    if (selfIdx >= 0) {
      merged[selfIdx] = { ...merged[selfIdx], xp: Math.max(merged[selfIdx].xp, curXp), eps: Math.max(merged[selfIdx].eps, curEps), badge: 'Kamu' };
    } else {
      merged.push({ username: curName, xp: curXp, eps: curEps, badge: 'Kamu' });
    }
    merged.sort((a, b) => b.xp - a.xp);
    const top10 = merged.slice(0, 10);

    root.innerHTML = `
      <div class="max-w-3xl mx-auto space-y-6">
        <div class="flex items-center justify-between gap-3">
          <div>
            <div class="font-mono-code text-xs text-purple-300 uppercase tracking-wider">Peringkat Komunitas</div>
            <h1 class="text-2xl sm:text-3xl font-bold text-white mt-1">Top Member 7HEAVENLY</h1>
          </div>
          <span class="px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/35 font-mono-code text-xs text-[#E5C07B]">XP Kamu: ${curXp}</span>
        </div>

        <div class="panel-box divide-y divide-white/10">
          ${top10.map((m, i) => {
            const rk = getRank(m.xp);
            const medal = i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `#${i + 1}`;
            const isMe = m.badge === 'Kamu';
            return `
              <div class="p-3.5 sm:p-4 flex items-center justify-between gap-3 ${isMe ? 'bg-[#6D28D9]/15' : ''}">
                <div class="flex items-center gap-3 min-w-0">
                  <span class="w-7 text-center font-mono-code text-sm font-bold ${i < 3 ? 'text-base' : 'text-[#A6A0B8]'} shrink-0">${medal}</span>
                  <div class="min-w-0">
                    <div class="flex items-center gap-2 flex-wrap">
                      <span class="text-sm font-bold text-white truncate">${esc(m.username)}</span>
                      <span class="px-1.5 py-0.5 rounded bg-white/10 font-mono-code text-[10px] text-purple-200">${esc(m.badge)}</span>
                    </div>
                    <div class="text-[11px] text-[#A6A0B8] font-mono-code mt-0.5">Lv.${rk.level} · ${esc(rk.tier)} · ${m.eps} Ep</div>
                  </div>
                </div>
                <div class="font-mono-code text-xs sm:text-sm font-bold text-[#E5C07B] shrink-0">${m.xp} XP</div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  // ==================== 8. UNIFIED SEARCH ====================
  async function renderSearchPage(query) {
    const q = String(query || '').trim();
    state.searchQuery = q;
    const topInp = document.getElementById('global-search-input');
    if (topInp && topInp.value !== q) topInp.value = q;

    const root = document.getElementById('app-content');
    root.innerHTML = `
      <div class="space-y-5">
        <form id="page-search-form" class="flex gap-2">
          <div class="relative flex-1 flex items-center">
            <i data-lucide="search" class="w-4 h-4 text-[#726C85] absolute left-3.5 pointer-events-none" aria-hidden="true"></i>
            <input
              id="page-search-input"
              type="search"
              value="${esc(q)}"
              placeholder="Ketik judul Anime, Donghua, atau Film..."
              aria-label="Cari judul"
              class="w-full min-h-[44px] pl-10 pr-3.5 py-2 rounded-xl bg-[#14111D] border border-purple-400/35 focus:border-purple-400 text-sm text-white placeholder:text-[#726C85]"
            />
          </div>
          <button type="submit" class="btn-primary !min-h-[44px] !px-5">Cari</button>
        </form>

        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div class="font-mono-code text-[11px] text-purple-300 uppercase tracking-wider">Pencarian Live</div>
            <h1 class="text-xl sm:text-2xl font-bold text-white mt-0.5">${q ? `Hasil untuk "${esc(q)}"` : 'Cari Anime, Donghua & Film'}</h1>
          </div>
          <div class="flex gap-1.5 overflow-x-auto no-scrollbar" role="tablist">
            <button type="button" role="tab" aria-selected="${state.searchFilter === 'all'}" data-sf="all" class="filter-pill">Semua</button>
            <button type="button" role="tab" aria-selected="${state.searchFilter === 'movie'}" data-sf="movie" class="filter-pill">Film &amp; Series</button>
            <button type="button" role="tab" aria-selected="${state.searchFilter === 'anime'}" data-sf="anime" class="filter-pill">Anime</button>
            <button type="button" role="tab" aria-selected="${state.searchFilter === 'donghua'}" data-sf="donghua" class="filter-pill">Donghua</button>
          </div>
        </div>

        ${!q ? `
          <div class="flex flex-wrap gap-2">
            ${['Avengers', 'Spider-Man', 'Swallowed Star', 'Renegade Immortal', 'One Piece', 'Solo Leveling'].map((tag) => `
              <button type="button" data-quick-q="${esc(tag)}" class="filter-pill !rounded-full !text-xs">${esc(tag)}</button>
            `).join('')}
          </div>
        ` : ''}

        <div id="search-res-grid" class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5">
          ${q ? skeletons(10) : '<div class="col-span-full panel-box p-6 text-sm text-[#A6A0B8]">Ketik judul Anime, Donghua, atau Film di atas lalu tekan Cari.</div>'}
        </div>
      </div>
    `;
    icons();

    const pageForm = document.getElementById('page-search-form');
    const pageInp = document.getElementById('page-search-input');
    pageForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = pageInp.value.trim();
      if (!val) return;
      state.searchFilter = 'all';
      renderSearchPage(val);
    });

    root.querySelectorAll('[data-quick-q]').forEach((b) => {
      b.addEventListener('click', () => {
        state.searchFilter = 'all';
        renderSearchPage(b.dataset.quickQ);
      });
    });

    if (!q) {
      setTimeout(() => pageInp?.focus(), 60);
      return;
    }

    const [anRes, dhRes, mvRes] = await Promise.allSettled([
      apiGet(API_CONFIG.endpoints.animeSearch(q)),
      apiGet(API_CONFIG.endpoints.donghuaSearch(q)),
      movieGet(MOVIE_API_CONFIG.endpoints.search(q, 'multi', 1)),
    ]);

    const anItems = anRes.status === 'fulfilled' && Array.isArray(anRes.value.results)
      ? anRes.value.results.map((x) => ({ kind: 'anime', key: x.id, title: x.title, poster: x.poster, badgeLeft: x.info || 'TV', badgeRight: 'Anime', meta: 'Jepang', rating: String(x.rating || '').replace('★', '').trim() })) : [];
    const dhItems = dhRes.status === 'fulfilled' && Array.isArray(dhRes.value.results)
      ? dhRes.value.results.map((x) => ({ kind: 'donghua', key: cleanDonghuaTitle(x.title), title: cleanDonghuaTitle(x.title), poster: x.poster, badgeLeft: x.type || 'ONA', badgeRight: 'Donghua', meta: 'China', rating: '' })) : [];
    const mvItems = mvRes.status === 'fulfilled' && Array.isArray(mvRes.value.results)
      ? mvRes.value.results.map((x) => ({ kind: x.type === 'tv' ? 'tv' : 'movie', key: String(x.id), title: x.title, poster: x.poster, badgeLeft: x.year || (x.release_date || '').slice(0, 4) || 'HD', badgeRight: x.type === 'tv' ? 'Series' : 'Film', meta: (x.language || 'Sub Indo').toUpperCase(), rating: x.rating && Number(x.rating) > 0 ? Number(x.rating).toFixed(1) : '' })) : [];

    const all = [...mvItems, ...anItems, ...dhItems];

    function draw() {
      const grid = document.getElementById('search-res-grid');
      if (!grid) return;
      let list = all;
      if (state.searchFilter === 'movie') list = all.filter((i) => i.kind === 'movie' || i.kind === 'tv');
      else if (state.searchFilter !== 'all') list = all.filter((i) => i.kind === state.searchFilter);

      if (!list.length) {
        grid.innerHTML = `<div class="col-span-full panel-box p-6 text-sm text-[#A6A0B8]">Tidak ditemukan hasil untuk "${esc(q)}".</div>`;
        return;
      }
      grid.innerHTML = list.map((it) => renderPosterCard(it)).join('');
      wireCards(grid);
      hydratePosters(dhItems.map((d) => d.title));
    }

    root.querySelectorAll('[data-sf]').forEach((b) => b.addEventListener('click', () => {
      state.searchFilter = b.dataset.sf;
      root.querySelectorAll('[data-sf]').forEach((x) => x.setAttribute('aria-selected', String(x.dataset.sf === state.searchFilter)));
      draw();
    }));
    draw();
  }

  async function openAnimeByQuery(query) {
    showToast(`Membuka ${query}…`);
    try {
      const res = await apiGet(API_CONFIG.endpoints.animeSearch(query));
      const list = Array.isArray(res.results) ? res.results : [];
      const match = list.find((x) => x.title.toLowerCase() === query.toLowerCase()) || list[0];
      if (match && match.id) openDetail('anime', match.id, match.title);
      else navigate('search', { query });
    } catch {
      navigate('search', { query });
    }
  }

  // ==================== 9. HALAMAN DETAIL ====================
  function openDetail(kind, key, titleHint = '') {
    state.detail = { kind, key, titleHint, data: null, epSort: 'desc', epFilter: '' };
    navigate('detail');
  }

  function buildXyureiTvEpisodes(seasonsArr) {
    if (!Array.isArray(seasonsArr) || !seasonsArr.length) return [];
    const eps = [];
    seasonsArr.forEach((s) => {
      const sNum = Number(s.season) || 1;
      const total = Math.max(1, Number(s.episodes) || 1);
      for (let e = 1; e <= total; e++) {
        eps.push({
          key: `${sNum}:${e}`,
          season: sNum,
          number: e,
          episode: seasonsArr.length > 1 ? `S${sNum} · EP ${e}` : `EP ${e}`,
        });
      }
    });
    return eps;
  }

  async function renderDetailPage() {
    const root = document.getElementById('app-content');
    const d = state.detail;
    if (!d) { navigate('home'); return; }

    const isXyurei = d.kind === 'movie' || d.kind === 'tv';

    root.innerHTML = `
      <div class="space-y-6">
        <button type="button" id="det-back" class="btn-secondary !min-h-[36px] !py-1 !px-3.5 !text-xs">← Kembali</button>
        <div class="panel-box p-6 flex flex-col sm:flex-row gap-6">
          <div class="w-40 aspect-[2/3] rounded-lg skeleton shrink-0"></div>
          <div class="flex-1 space-y-3"><div class="h-7 w-2/3 rounded skeleton"></div><div class="h-4 w-1/3 rounded skeleton"></div><div class="h-24 w-full rounded skeleton mt-4"></div></div>
        </div>
      </div>
    `;
    document.getElementById('det-back').addEventListener('click', () => navigate('home'));

    try {
      let data;
      if (isXyurei) {
        data = await movieGet(MOVIE_API_CONFIG.endpoints.detail(d.kind, d.key));
      } else {
        const ep = d.kind === 'donghua' ? API_CONFIG.endpoints.donghuaDetail(d.key) : API_CONFIG.endpoints.animeDetail(d.key);
        data = await apiGet(ep);
      }
      d.data = data;

      const title = data.title || d.titleHint || d.key;
      const poster = getPosterSrc(data.poster, title);
      const backdrop = isXyurei && data.backdrop ? data.backdrop : poster;
      const synopsis = isXyurei
        ? (data.overview || 'Sinopsis belum tersedia.')
        : d.kind === 'donghua'
          ? extractIndoSynopsis(data.synopsis)
          : (data.synopsis || 'Sinopsis belum tersedia.');
      const genres = Array.isArray(data.genres)
        ? data.genres.map((g) => (typeof g === 'string' ? g : (g && g.name) || '')).filter(Boolean)
        : [];
      const episodes = isXyurei
        ? (d.kind === 'tv' ? buildXyureiTvEpisodes(data.seasons) : [{ key: '1:1', season: 1, number: 1, episode: 'Full Movie' }])
        : (Array.isArray(data.episodes) ? data.episodes : []);
      const seriesKey = isXyurei ? String(data.id || d.key) : (d.kind === 'donghua' ? title : (data.slug || data.id || d.key));
      const fav = isFavorited(d.kind, seriesKey);
      const firstEp = episodes[0] || null;
      const latestEp = episodes[episodes.length - 1] || null;
      const kindBadge = d.kind === 'donghua' ? 'Donghua China' : d.kind === 'movie' ? 'Film Bioskop' : d.kind === 'tv' ? 'TV Series' : 'Anime Jepang';
      const ratingStr = data.rating && Number(data.rating) > 0 ? Number(data.rating).toFixed(1) : '';
      const countryStr = isXyurei ? (Array.isArray(data.countries) ? data.countries[0] : '') : (data.country || '');
      const releasedStr = isXyurei ? (data.year || data.release_date || '') : (data.released || '');
      const castList = isXyurei && Array.isArray(data.cast) ? data.cast.slice(0, 10) : [];
      const trailerList = isXyurei && Array.isArray(data.trailers) ? data.trailers.slice(0, 6) : [];
      const recList = isXyurei && Array.isArray(data.recommendations) ? data.recommendations.slice(0, 10) : [];
      const tvSeasons = isXyurei && d.kind === 'tv' && Array.isArray(data.seasons) ? data.seasons : [];
      if (tvSeasons.length && !d.selectedSeason) d.selectedSeason = Number(tvSeasons[0].season) || 1;

      root.innerHTML = `
        <div class="space-y-8">
          <div class="flex items-center justify-between gap-2">
            <button type="button" id="det-back" class="btn-secondary !min-h-[36px] !py-1 !px-3.5 !text-xs">← Beranda</button>
            <span class="font-mono-code text-[11px] uppercase px-2.5 py-1 rounded bg-[#14111D] border border-white/10 text-purple-300">${kindBadge}</span>
          </div>

          <section class="panel-box relative overflow-hidden">
            <img src="${esc(backdrop)}" data-poster-key="${esc(title.toLowerCase())}" alt="" aria-hidden="true" referrerpolicy="no-referrer" class="absolute inset-0 w-full h-full object-cover opacity-25 scale-105" onerror="window.rescuePoster(this,'${escAttr(title)}')" />
            <div class="hero-overlay absolute inset-0"></div>
            <div class="relative z-10 p-6 sm:p-8 flex flex-col md:flex-row gap-6">
              <img src="${esc(poster)}" data-poster-key="${esc(title.toLowerCase())}" alt="${esc(title)}" referrerpolicy="no-referrer" class="w-36 sm:w-44 aspect-[2/3] object-cover rounded-lg border border-white/15 shadow-2xl shrink-0 self-start" onerror="window.rescuePoster(this,'${escAttr(title)}')" />
              <div class="min-w-0 flex-1 space-y-4">
                <div>
                  <h1 class="text-2xl sm:text-3xl font-bold text-white leading-tight">${esc(title)}</h1>
                  <div class="mt-2 flex flex-wrap items-center gap-2 font-mono-code text-xs text-[#A6A0B8]">
                    ${ratingStr ? `<span class="text-[#E5C07B]">★ ${esc(ratingStr)}</span><span>•</span>` : ''}
                    ${data.duration ? `<span>${esc(data.duration)}</span><span>•</span>` : ''}
                    ${countryStr ? `<span>${esc(countryStr)}</span><span>•</span>` : ''}
                    ${releasedStr ? `<span>${esc(releasedStr)}</span><span>•</span>` : ''}
                    <span>${d.kind === 'movie' ? 'Full Movie' : `${episodes.length || data.episodes_count || data.total_episode || '?'} Episode`}</span>
                  </div>
                </div>
                ${genres.length ? `<div class="flex flex-wrap gap-1.5">${genres.map((g) => `<span class="px-2.5 py-0.5 rounded bg-white/[0.06] border border-white/10 text-xs text-[#EEEEEE]">${esc(g)}</span>`).join('')}</div>` : ''}
                <p class="text-xs sm:text-sm text-[#C9C3D8] leading-relaxed max-w-3xl">${esc(synopsis)}</p>
                <div class="pt-1 flex flex-wrap gap-2.5">
                  ${firstEp ? `<button type="button" id="btn-w-first" class="btn-primary"><i data-lucide="play" class="w-4 h-4 fill-current" aria-hidden="true"></i><span>${d.kind === 'movie' ? 'Tonton Film' : 'Mulai EP 1'}</span></button>` : ''}
                  ${latestEp && latestEp !== firstEp ? `<button type="button" id="btn-w-lat" class="btn-secondary"><span>Episode Terbaru (${esc(latestEp.episode)})</span></button>` : ''}
                  <button type="button" id="btn-fav" class="btn-secondary"><i data-lucide="bookmark" class="w-4 h-4 ${fav ? 'fill-purple-400 text-purple-400' : ''}" aria-hidden="true"></i><span>${fav ? 'Di Favorit' : 'Favorit'}</span></button>
                  <button type="button" id="btn-add-playlist" class="btn-secondary"><i data-lucide="list-plus" class="w-4 h-4 text-purple-300" aria-hidden="true"></i><span>+ Playlist</span></button>
                  <button type="button" id="btn-nobar-det" class="btn-secondary"><i data-lucide="users" class="w-4 h-4 text-purple-300" aria-hidden="true"></i><span>Nobar</span></button>
                </div>
              </div>
            </div>
          </section>

          ${trailerList.length ? `
          <section class="space-y-3">
            <div class="flex items-center justify-between">
              <h2 class="text-base sm:text-lg font-bold text-white">Trailer Resmi</h2>
              <span class="font-mono-code text-[11px] text-[#A6A0B8]">${trailerList.length} video</span>
            </div>
            <div id="det-trailer-box" class="hidden panel-box overflow-hidden">
              <div class="aspect-video w-full bg-black relative">
                <iframe id="det-trailer-iframe" src="" class="w-full h-full border-0" allow="autoplay; fullscreen; encrypted-media" allowfullscreen></iframe>
              </div>
            </div>
            <div class="flex gap-2.5 overflow-x-auto no-scrollbar pb-1">
              ${trailerList.map((tr) => `
                <button type="button" data-tr-url="${esc(tr.url)}" class="shrink-0 px-3.5 py-2 rounded-lg bg-[#14111D] hover:bg-[#1E192C] border border-white/12 text-left flex items-center gap-2.5 max-w-[240px]">
                  <span class="w-7 h-7 rounded-full bg-[#6D28D9]/30 text-purple-300 flex items-center justify-center shrink-0">
                    <i data-lucide="play" class="w-3.5 h-3.5 fill-current" aria-hidden="true"></i>
                  </span>
                  <div class="min-w-0">
                    <div class="text-xs font-semibold text-white truncate">${esc(tr.name || 'Trailer')}</div>
                    <div class="text-[10px] text-[#A6A0B8]">${esc(tr.type || 'Trailer')}</div>
                  </div>
                </button>
              `).join('')}
            </div>
          </section>` : ''}

          ${castList.length ? `
          <section class="space-y-3">
            <h2 class="text-base sm:text-lg font-bold text-white">Pemeran Utama</h2>
            <div class="flex gap-3 overflow-x-auto no-scrollbar pb-1">
              ${castList.map((c) => `
                <div class="w-24 shrink-0 text-center space-y-1.5">
                  <div class="w-16 h-16 mx-auto rounded-full overflow-hidden bg-[#1B1728] border border-white/10 flex items-center justify-center text-xs font-bold text-purple-300">
                    ${c.photo ? `<img src="${esc(c.photo)}" alt="${esc(c.name)}" referrerpolicy="no-referrer" class="w-full h-full object-cover" />` : esc((c.name || '?').slice(0, 2).toUpperCase())}
                  </div>
                  <div class="text-[11px] font-semibold text-white truncate">${esc(c.name || '')}</div>
                  <div class="text-[10px] text-[#726C85] truncate">${esc(c.character || '')}</div>
                </div>
              `).join('')}
            </div>
          </section>` : ''}

          <section class="space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-3">
              <div class="flex items-center gap-2.5 flex-wrap">
                <h2 class="text-base sm:text-lg font-bold text-white">${d.kind === 'movie' ? 'Pemutar Film' : 'Daftar Episode'} <span class="font-mono-code text-xs text-purple-300 ml-1">(${episodes.length})</span></h2>
                ${tvSeasons.length > 1 ? `
                <select id="det-season-sel" aria-label="Pilih Season" class="min-h-[34px] px-2.5 py-1 rounded-md bg-[#14111D] border border-purple-400/35 text-xs font-semibold text-purple-200">
                  ${tvSeasons.map((s) => `<option value="${Number(s.season)}" ${Number(s.season) === Number(d.selectedSeason) ? 'selected' : ''}>Season ${Number(s.season)} (${Number(s.episodes) || 0} EP)</option>`).join('')}
                </select>` : ''}
              </div>
              ${d.kind !== 'movie' ? `
              <div class="flex items-center gap-2">
                <input id="ep-filter" type="search" placeholder="Cari nomor ep…" class="w-36 sm:w-44 min-h-[36px] px-3 py-1 rounded-md bg-[#14111D] border border-white/12 text-xs text-white placeholder:text-[#726C85]" />
                <button type="button" id="ep-sort" class="btn-secondary !min-h-[36px] !py-1 !px-3 !text-xs">Terbaru ↓</button>
              </div>` : ''}
            </div>
            <div id="det-ep-grid" class="grid grid-cols-3 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-2"></div>
          </section>

          ${recList.length ? `
          <section class="space-y-3.5 pt-2 border-t border-white/10">
            <h2 class="text-base sm:text-lg font-bold text-white">Rekomendasi Serupa</h2>
            <div id="det-rec-grid" class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3.5">
              ${recList.map((r) => renderPosterCard({
                kind: r.type === 'tv' ? 'tv' : 'movie',
                key: String(r.id),
                title: r.title,
                poster: r.poster,
                badgeLeft: r.year || (r.release_date || '').slice(0, 4) || 'HD',
                badgeRight: r.type === 'tv' ? 'Series' : 'Film',
                meta: (r.language || 'Sub Indo').toUpperCase(),
                rating: r.rating && Number(r.rating) > 0 ? Number(r.rating).toFixed(1) : '',
              })).join('')}
            </div>
          </section>` : ''}
        </div>
      `;
      icons();

      document.getElementById('det-back').addEventListener('click', () => navigate('home'));
      const openEp = (epObj) => {
        const param = isXyurei ? epObj.key : (d.kind === 'donghua' ? epObj.number : epObj.id);
        openWatch({ kind: d.kind, seriesKey, seriesTitle: title, poster, epParam: param, episodes });
      };
      document.getElementById('btn-w-lat')?.addEventListener('click', () => latestEp && openEp(latestEp));
      document.getElementById('btn-w-first')?.addEventListener('click', () => firstEp && openEp(firstEp));
      document.getElementById('btn-fav').addEventListener('click', () => {
        const now = toggleFavorite({ kind: d.kind, key: seriesKey, title, poster });
        const b = document.getElementById('btn-fav');
        b.innerHTML = `<i data-lucide="bookmark" class="w-4 h-4 ${now ? 'fill-purple-400 text-purple-400' : ''}" aria-hidden="true"></i><span>${now ? 'Di Favorit' : 'Favorit'}</span>`;
        icons();
      });

      document.getElementById('btn-add-playlist')?.addEventListener('click', () => {
        let pls = getPlaylists();
        if (!pls.length) {
          const def = createPlaylist('Tontonan Nanti');
          if (def) pls = [def];
        }
        const names = pls.map((p, idx) => `${idx + 1}. ${p.name} (${(p.items || []).length})`).join('\n');
        const pick = window.prompt(`Pilih nomor playlist atau ketik nama playlist baru:\n${names}\n(Ketik "0" untuk buat playlist baru)`, '1');
        if (pick === null) return;
        const trimmed = pick.trim();
        let targetPl = null;
        if (trimmed === '0') {
          const newName = window.prompt('Nama playlist baru:', 'Koleksi Seru');
          if (newName && newName.trim()) targetPl = createPlaylist(newName.trim());
        } else {
          const num = parseInt(trimmed, 10);
          if (num >= 1 && num <= pls.length) targetPl = pls[num - 1];
          else if (trimmed.length > 0) targetPl = createPlaylist(trimmed);
        }
        if (!targetPl) return;
        const added = addItemToPlaylist(targetPl.id, { kind: d.kind, key: seriesKey, title, poster });
        showToast(added ? `Masuk ke playlist "${targetPl.name}"` : `Sudah ada di "${targetPl.name}"`);
      });

      document.getElementById('btn-nobar-det')?.addEventListener('click', async () => {
        const newCode = makeRoomCode();
        const user = getSession();
        const hostName = user?.username || 'Host 7H';
        const firstParam = firstEp ? (isXyurei ? firstEp.key : (d.kind === 'donghua' ? firstEp.number : firstEp.id)) : '1:1';
        const roomPayload = {
          code: newCode,
          host: hostName,
          media: { kind: d.kind, seriesKey, seriesTitle: title, poster, epParam: firstParam, epLabel: d.kind === 'movie' ? 'Full Movie' : 'EP 1' },
          updatedAt: Date.now(),
          messages: [{ id: Date.now().toString(36), user: 'System', text: `${hostName} memulai nobar ${title}`, at: Date.now() }],
        };
        saveJSON(`7h_room_${newCode}`, roomPayload);
        if (fbDb) {
          try { await withTimeout(fbDb.collection('watch_rooms').doc(newCode).set(roomPayload), 3500); } catch {}
        }
        state.roomId = newCode;
        navigate('party', { roomId: newCode });
      });

      root.querySelectorAll('[data-tr-url]').forEach((b) => {
        b.addEventListener('click', () => {
          const box = document.getElementById('det-trailer-box');
          const ifr = document.getElementById('det-trailer-iframe');
          if (box && ifr) {
            box.classList.remove('hidden');
            ifr.src = b.dataset.trUrl;
            box.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        });
      });

      const recGridEl = document.getElementById('det-rec-grid');
      if (recGridEl) wireCards(recGridEl);

      function drawEps() {
        const grid = document.getElementById('det-ep-grid');
        let baseList = [...episodes];
        if (tvSeasons.length > 1 && d.selectedSeason) {
          baseList = baseList.filter((e) => Number(e.season) === Number(d.selectedSeason));
        }
        let list = d.epSort === 'desc' && d.kind !== 'movie' ? [...baseList].reverse() : [...baseList];
        if (d.epFilter) { const qf = d.epFilter.toLowerCase(); list = list.filter((e) => String(e.number ?? e.episode ?? '').toLowerCase().includes(qf)); }
        if (!list.length) { grid.innerHTML = `<div class="col-span-full text-xs text-[#A6A0B8] py-3">Episode tidak ditemukan.</div>`; return; }
        grid.innerHTML = list.map((ep, i) => {
          const lb = isXyurei ? (tvSeasons.length > 1 ? `EP ${ep.number}` : ep.episode) : (d.kind === 'donghua' ? `EP ${ep.number}` : (ep.episode || `EP ${i + 1}`));
          const kv = isXyurei ? ep.key : (d.kind === 'donghua' ? ep.number : ep.id);
          const watched = isEpisodeWatched(d.kind, seriesKey, kv);
          return `<button type="button" data-epv="${esc(kv)}" class="ep-btn ${watched ? 'opacity-65 border-purple-400/30' : ''}">${esc(lb)}${watched ? ' ✓' : ''}</button>`;
        }).join('');
        grid.querySelectorAll('[data-epv]').forEach((b) => b.addEventListener('click', () => {
          const found = episodes.find((e) => String(isXyurei ? e.key : (d.kind === 'donghua' ? e.number : e.id)) === String(b.dataset.epv));
          if (found) openEp(found);
        }));
      }
      document.getElementById('det-season-sel')?.addEventListener('change', (e) => { d.selectedSeason = parseInt(e.target.value, 10) || 1; drawEps(); });
      document.getElementById('ep-filter')?.addEventListener('input', (e) => { d.epFilter = e.target.value.trim(); drawEps(); });
      document.getElementById('ep-sort')?.addEventListener('click', (e) => { d.epSort = d.epSort === 'desc' ? 'asc' : 'desc'; e.currentTarget.textContent = d.epSort === 'desc' ? 'Terbaru ↓' : 'Ep 1 ↑'; drawEps(); });
      drawEps();

      if (!isXyurei) hydratePosters([title]);
    } catch (err) {
      root.innerHTML = `<div class="panel-box p-6 space-y-4"><div class="text-base font-semibold text-white">Gagal memuat detail (${esc(err.message)})</div><button type="button" id="err-b" class="btn-primary">Kembali ke Beranda</button></div>`;
      document.getElementById('err-b').addEventListener('click', () => navigate('home'));
    }
  }

  // ==================== 10. HALAMAN WATCH / PLAYER ====================
  function appendStartTime(url, sec) {
    const s = Math.floor(Number(sec) || 0);
    if (!url || s < 3) return url;
    try {
      const u = new URL(url);
      if (/xyurei\.biz\.id/i.test(u.hostname)) return url;
      if (/dailymotion|rumble|youtube|youtu\.be|vimeo/i.test(u.hostname)) {
        u.searchParams.set('start', String(s));
        return u.toString();
      }
      u.searchParams.set('t', String(s));
      return u.toString();
    } catch {
      return url;
    }
  }

  function openWatch({ kind, seriesKey, seriesTitle, poster = '', epParam = '', episodes = null, resumeSec = 0, preferredServer = '' }) {
    state.watch = {
      kind, seriesKey, seriesTitle: seriesTitle || seriesKey, poster, epParam,
      episodes: Array.isArray(episodes) ? episodes : null,
      resumeSec: Math.max(0, Math.floor(Number(resumeSec) || 0)),
      preferredServer: String(preferredServer || ''),
      streamData: null, serverIdx: 0, likedEp: false, commentSort: 'pop', showAllEps: false,
    };
    navigate('watch');
  }

  async function renderWatchPage() {
    const root = document.getElementById('app-content');
    const w = state.watch;
    if (!w) { navigate('home'); return; }

    const isXyurei = w.kind === 'movie' || w.kind === 'tv';

    root.innerHTML = `
      <div class="max-w-4xl mx-auto space-y-4">
        <div class="aspect-video w-full rounded-xl bg-[#14111D] border border-white/10 skeleton"></div>
        <div class="h-6 w-2/3 rounded skeleton"></div>
        <div class="h-10 w-full rounded-full skeleton"></div>
      </div>
    `;

    try {
      if (!w.episodes) {
        const detReq = isXyurei
          ? movieGet(MOVIE_API_CONFIG.endpoints.detail(w.kind, w.seriesKey))
          : apiGet(w.kind === 'donghua' ? API_CONFIG.endpoints.donghuaDetail(w.seriesKey) : API_CONFIG.endpoints.animeDetail(w.seriesKey));
        detReq.then((det) => {
          if (!det) return;
          if (!w.poster && det.poster) w.poster = det.poster;
          if (isXyurei && w.kind === 'tv') {
            w.episodes = buildXyureiTvEpisodes(det.seasons);
          } else if (Array.isArray(det.episodes)) {
            w.episodes = det.episodes;
          }
          if (state.route === 'watch') updateWatchEpisodeNav();
        }).catch(() => {});
      }

      let data = {};
      let servers = [];
      let parsedSeason = 1;
      let parsedEp = 1;
      if (isXyurei) {
        if (w.kind === 'tv') {
          const parts = String(w.epParam || '1:1').split(':');
          parsedSeason = Math.max(1, parseInt(parts[0], 10) || 1);
          parsedEp = Math.max(1, parseInt(parts[1], 10) || 1);
        }
        data = { title: w.seriesTitle, poster: w.poster };
        servers = [
          { name: 'Server 1 (HD)', url: MOVIE_API_CONFIG.endpoints.playerUrl(w.seriesKey, w.kind, parsedSeason, parsedEp, 1), kind: 'iframe' },
          { name: 'Server 2 (Backup)', url: MOVIE_API_CONFIG.endpoints.playerUrl(w.seriesKey, w.kind, parsedSeason, parsedEp, 2), kind: 'iframe' },
        ];
      } else {
        const path = w.kind === 'donghua' ? API_CONFIG.endpoints.donghuaStream(w.seriesKey, w.epParam) : API_CONFIG.endpoints.animeStream(w.epParam);
        data = await apiGet(path);
        servers = w.kind === 'donghua' ? (Array.isArray(data.servers) ? data.servers : []) : (Array.isArray(data.streams) ? data.streams : []);
      }
      w.streamData = data;

      if (w.preferredServer && servers.length) {
        const pref = w.preferredServer.toLowerCase();
        const exactIdx = servers.findIndex((s) => String(s.name || '').toLowerCase() === pref);
        const partialIdx = exactIdx >= 0 ? exactIdx : servers.findIndex((s) => String(s.name || '').toLowerCase().includes(pref));
        w.serverIdx = partialIdx >= 0 ? partialIdx : pickSubIndoServer(servers);
      } else {
        w.serverIdx = pickSubIndoServer(servers);
      }

      const seriesTitle = data.anime || data.title || w.seriesTitle;
      const epNumStr = w.kind === 'movie'
        ? 'Full Movie'
        : w.kind === 'tv'
          ? `S${parsedSeason} · EP ${parsedEp}`
          : w.kind === 'donghua'
            ? `EP ${data.episode || w.epParam || '?'}`
            : (String(data.title || '').match(/Episode\s+\d+|S\d+\s*·\s*[\d-]+/i)?.[0] || 'EP 1');
      const epKey = `${w.kind}:${w.seriesKey}:${w.epParam || epNumStr}`;
      const fav = isFavorited(w.kind, w.seriesKey);

      const prevHist = getHistory().find((h) => h.kind === w.kind && h.seriesKey === w.seriesKey && h.epLabel === epNumStr);
      let elapsedSec = prevHist && Number.isFinite(prevHist.watchedSeconds) ? prevHist.watchedSeconds : 0;
      const saveWatchProgress = () => {
        const activeSrvName = servers[w.serverIdx]?.name || '';
        recordHistory({
          kind: w.kind, seriesKey: w.seriesKey, seriesTitle,
          poster: data.poster || w.poster, epId: isXyurei || w.kind === 'anime' ? (w.epParam || '1:1') : '',
          epNumber: w.kind === 'donghua' ? (data.episode || w.epParam) : '',
          epLabel: epNumStr, watchedSeconds: elapsedSec, serverName: activeSrvName,
        });
      };
      saveWatchProgress();
      stopWatchTimer();
      watchTimer = setInterval(() => {
        if (state.route !== 'watch' || document.hidden) return;
        elapsedSec += 1;
        if (elapsedSec % 5 === 0) saveWatchProgress();
      }, 1000);
      awardXP(25, epKey);
      markEpisodeWatched(w.kind, w.seriesKey, w.epParam || epNumStr);

      const curSrv = servers[w.serverIdx] || null;
      if (w.resumeSec >= 3) showToast(`Lanjut ${epNumStr} dari ${formatDuration(w.resumeSec)}`);
      const downloads = Array.isArray(data.downloads) ? data.downloads : [];
      const curUser = getSession();
      const curRk = getRank(getStats().xp);

      root.innerHTML = `
        <div class="max-w-4xl mx-auto space-y-5">
          <div id="lights-off-backdrop" class="hidden fixed inset-0 bg-black/90 z-30 pointer-events-none transition-opacity"></div>
          <div id="watch-player-wrap" class="relative z-40 -mx-4 sm:mx-0 sm:rounded-xl overflow-hidden bg-black border-b sm:border border-white/10">
            <div class="watch-aspect aspect-video w-full bg-[#07060B]"></div>
            <div id="autonext-overlay" class="hidden absolute bottom-3 right-3 z-20 panel-box p-3 bg-[#14111D]/95 border-purple-400/50 flex items-center gap-3 max-w-xs">
              <div class="text-xs">
                <div class="font-semibold text-white">Episode Berikutnya</div>
                <div id="autonext-countdown" class="font-mono-code text-[11px] text-purple-300">Otomatis dalam 5d...</div>
              </div>
              <button type="button" id="btn-autonext-now" class="btn-primary !min-h-[30px] !py-1 !px-2.5 !text-[11px]">Putar</button>
              <button type="button" id="btn-autonext-cancel" class="btn-secondary !min-h-[30px] !py-1 !px-2 !text-[11px]">Batal</button>
            </div>
            <div id="touch-lock-banner" class="hidden absolute inset-0 z-30 bg-black/65 backdrop-blur-[1px] flex flex-col items-center justify-center gap-3">
              <div class="text-xs font-mono-code text-purple-200">Layar Sentuh Dikunci</div>
              <button type="button" id="btn-unlock-touch" class="btn-primary !min-h-[36px] !py-1 !px-4 !text-xs">Buka Kunci Layar</button>
            </div>
          </div>

          <div class="space-y-2.5">
            <h1 class="text-xl sm:text-2xl font-bold text-white leading-tight">${esc(seriesTitle)}</h1>
            <div class="flex flex-wrap items-center gap-2 text-xs text-[#A6A0B8]">
              <span class="font-mono-code font-semibold text-[#EEEEEE]">${esc(epNumStr)}</span>
              <span>·</span>
              <span>Sub Indo</span>
              <span id="active-srv-badge" class="px-2 py-0.5 rounded bg-[#6D28D9]/25 border border-purple-400/35 font-mono-code text-[11px] text-purple-200">${esc(curSrv ? (curSrv.name || 'HD').slice(0, 26) : 'HD')}</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-500/15 border border-amber-400/30 text-[11px] font-semibold text-[#E5C07B]">
                <i data-lucide="gem" class="w-3.5 h-3.5" aria-hidden="true"></i>
                <span>7Heavenly · Lv.${curRk.level} ${curRk.grade}</span>
              </span>
              <button type="button" id="w-back" class="text-xs text-[#A6A0B8] hover:text-white ml-1">← Kembali</button>
              <button type="button" id="w-open-detail" class="text-xs text-purple-300 hover:text-white ml-1">Detail →</button>
            </div>
          </div>

          <div class="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-1">
            ${w.kind !== 'movie' ? `
            <button type="button" id="btn-prev-ep" disabled class="action-pill disabled:opacity-40">
              <i data-lucide="skip-back" class="w-4 h-4" aria-hidden="true"></i>
              <span>Prev</span>
            </button>
            <button type="button" id="btn-next-ep" disabled class="action-pill disabled:opacity-40">
              <i data-lucide="skip-forward" class="w-4 h-4" aria-hidden="true"></i>
              <span>Next</span>
            </button>` : ''}
            <button type="button" id="btn-fullscreen-player" class="action-pill is-on">
              <i data-lucide="maximize-2" class="w-4 h-4" aria-hidden="true"></i>
              <span>Full</span>
            </button>
            <button type="button" id="btn-lights-off" class="action-pill ${state.lightsOff ? 'is-on' : ''}">
              <i data-lucide="moon" class="w-4 h-4" aria-hidden="true"></i>
              <span>Sinema</span>
            </button>
            <button type="button" id="btn-touch-lock" class="action-pill">
              <i data-lucide="lock" class="w-4 h-4" aria-hidden="true"></i>
              <span>Kunci</span>
            </button>
            <button type="button" id="btn-like-ep" class="action-pill">
              <i data-lucide="heart" class="w-4 h-4" aria-hidden="true"></i>
              <span>Suka</span>
            </button>
            <button type="button" id="btn-save-ep" class="action-pill ${fav ? 'is-on' : ''}">
              <i data-lucide="bookmark" class="w-4 h-4 ${fav ? 'fill-purple-300 text-purple-300' : ''}" aria-hidden="true"></i>
              <span>${fav ? 'Tersimpan' : 'Simpan'}</span>
            </button>
            <button type="button" id="btn-dl-toggle" class="action-pill">
              <i data-lucide="download" class="w-4 h-4" aria-hidden="true"></i>
              <span>Unduh</span>
            </button>
            <button type="button" id="btn-share-ep" class="action-pill">
              <i data-lucide="share-2" class="w-4 h-4" aria-hidden="true"></i>
              <span>Bagikan</span>
            </button>
            <button type="button" id="btn-srv-pill" class="action-pill">
              <i data-lucide="server" class="w-4 h-4" aria-hidden="true"></i>
              <span>Server (${servers.length})</span>
            </button>
          </div>

          ${servers.length ? `
          <section id="srv-drawer" class="panel-box p-3.5 space-y-2.5">
            <div class="flex items-center justify-between">
              <span class="font-mono-code text-[11px] uppercase text-[#A6A0B8]">Pilih Server (${servers.length})</span>
              <span class="text-[11px] text-purple-300">Auto-prioritas Sub Indo</span>
            </div>
            <div id="srv-bar" class="flex gap-2 overflow-x-auto no-scrollbar pb-1">
              ${servers.map((s, i) => `<button type="button" data-si="${i}" class="srv-btn ${i === w.serverIdx ? 'is-active' : ''}">${esc(s.name || `Server ${i + 1}`)}</button>`).join('')}
            </div>
          </section>` : ''}

          <section id="dl-drawer" class="hidden panel-box p-4 space-y-2.5">
            <div class="font-mono-code text-xs uppercase text-[#A6A0B8]">Unduh Episode / Video</div>
            ${data.m3u8_url || data.subtitle_url ? `
              <div class="flex flex-wrap gap-2">
                ${data.m3u8_url ? `<a href="${esc(data.m3u8_url)}" target="_blank" rel="noopener noreferrer" class="btn-secondary !min-h-[34px] !py-1 !px-3 !text-xs"><i data-lucide="video" class="w-3.5 h-3.5 text-purple-300" aria-hidden="true"></i><span>Stream M3U8</span></a>` : ''}
                ${data.subtitle_url ? `<a href="${esc(data.subtitle_url)}" target="_blank" rel="noopener noreferrer" class="btn-secondary !min-h-[34px] !py-1 !px-3 !text-xs"><i data-lucide="subtitles" class="w-3.5 h-3.5 text-purple-300" aria-hidden="true"></i><span>Subtitle Indo (.VTT)</span></a>` : ''}
              </div>
            ` : downloads.length ? `
              <div class="flex flex-wrap gap-2">
                ${downloads.flatMap((g) => (g.items || []).flatMap((it) => (it.links || []).map((lk) => `
                  <a href="${esc(lk.url)}" target="_blank" rel="noopener noreferrer" class="btn-secondary !min-h-[34px] !py-1 !px-3 !text-xs">
                    <i data-lucide="download" class="w-3.5 h-3.5 text-purple-300" aria-hidden="true"></i>
                    <span>${esc(lk.host || 'Download')}${it.quality ? ` (${esc(it.quality)})` : ''}</span>
                  </a>
                `))).join('')}
              </div>
            ` : `<div class="text-xs text-[#726C85]">Link unduh langsung belum tersedia untuk episode ini.</div>`}
          </section>

          <section id="w-ep-box" class="space-y-3 pt-1 hidden">
            <div class="flex items-center justify-between">
              <h2 class="text-base font-bold text-white">Semua Episode</h2>
              <button type="button" id="btn-expand-eps" class="inline-flex items-center gap-1 font-mono-code text-xs text-[#A6A0B8] hover:text-white">
                <span id="ep-total-label">0 EP</span>
                <i data-lucide="chevron-right" class="w-4 h-4" aria-hidden="true"></i>
              </button>
            </div>
            <div id="w-ep-strip" class="flex gap-2 overflow-x-auto no-scrollbar pb-1"></div>
            <div id="w-ep-fullgrid" class="hidden grid grid-cols-4 sm:grid-cols-8 md:grid-cols-10 gap-2 max-h-60 overflow-y-auto pt-2 border-t border-white/10"></div>
          </section>

          <section class="space-y-4 pt-3 border-t border-white/10">
            <div class="flex items-center justify-between">
              <h2 class="text-base font-bold text-white">Komentar <span id="comment-count" class="text-[#A6A0B8] font-normal">(0)</span></h2>
              <button type="button" id="btn-comment-sort" class="action-pill !min-h-[32px] !py-1 !px-3 !text-xs">
                <span id="comment-sort-lbl">Populer</span>
                <i data-lucide="chevron-down" class="w-3.5 h-3.5" aria-hidden="true"></i>
              </button>
            </div>
            <div id="comment-list" class="space-y-4"></div>
            <form id="comment-form" class="flex items-center gap-2 pt-2">
              <input id="comment-inp" type="text" placeholder="${curUser ? 'Tulis komentar...' : 'Masuk akun untuk tulis komentar...'}" class="flex-1 min-h-[44px] px-4 py-2 rounded-full bg-[#14111D] border border-white/12 focus:border-purple-500 text-sm text-white placeholder:text-[#726C85]" />
              <button type="submit" aria-label="Kirim komentar" class="w-11 h-11 rounded-full bg-[#1B1728] hover:bg-[#6D28D9] border border-white/12 flex items-center justify-center text-[#EEEEEE] transition-colors shrink-0">
                <i data-lucide="send" class="w-4 h-4" aria-hidden="true"></i>
              </button>
            </form>
          </section>
        </div>
      `;
      icons();

      function mountWatchStage(srv) {
        destroyHls();
        const stage = document.querySelector('#watch-player-wrap .watch-aspect');
        if (!stage) return;
        if (!srv) {
          stage.innerHTML = `<div class="w-full h-full flex items-center justify-center text-sm text-[#A6A0B8] p-6">Server tidak tersedia untuk episode ini.</div>`;
          return;
        }
        if (srv.kind === 'hls' && srv.url) {
          stage.innerHTML = `
            <video id="watch-video" controls playsinline autoplay crossorigin="anonymous" class="w-full h-full bg-black">
              ${srv.subtitle ? `<track kind="subtitles" srclang="id" label="Indonesia" src="${esc(srv.subtitle)}" default />` : ''}
            </video>
          `;
          const video = document.getElementById('watch-video');
          if (w.resumeSec >= 3) {
            video.addEventListener('loadedmetadata', () => { video.currentTime = w.resumeSec; }, { once: true });
          }
          if (window.Hls && window.Hls.isSupported()) {
            activeHls = new window.Hls();
            activeHls.loadSource(srv.url);
            activeHls.attachMedia(video);
          } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
            video.src = srv.url;
          }
          return;
        }
        stage.innerHTML = `<iframe id="watch-iframe" src="${esc(appendStartTime(srv.url, w.resumeSec))}" title="${esc(seriesTitle)}" class="w-full h-full border-0" allow="autoplay; fullscreen; picture-in-picture; encrypted-media; screen-wake-lock" allowfullscreen webkitallowfullscreen mozallowfullscreen referrerpolicy="no-referrer"></iframe>`;
      }

      mountWatchStage(curSrv);

      document.getElementById('w-back').addEventListener('click', () => openDetail(w.kind, w.seriesKey, seriesTitle));
      document.getElementById('w-open-detail').addEventListener('click', () => openDetail(w.kind, w.seriesKey, seriesTitle));

      document.getElementById('btn-like-ep').addEventListener('click', (e) => {
        w.likedEp = !w.likedEp;
        e.currentTarget.classList.toggle('is-on', w.likedEp);
        e.currentTarget.innerHTML = `<i data-lucide="heart" class="w-4 h-4 ${w.likedEp ? 'fill-purple-400 text-purple-300' : ''}" aria-hidden="true"></i><span>${w.likedEp ? 'Disukai' : 'Suka'}</span>`;
        icons();
        if (w.likedEp) showToast('Episode disukai!');
      });

      document.getElementById('btn-save-ep').addEventListener('click', (e) => {
        const now = toggleFavorite({ kind: w.kind, key: w.seriesKey, title: seriesTitle, poster: data.poster || w.poster });
        e.currentTarget.classList.toggle('is-on', now);
        e.currentTarget.innerHTML = `<i data-lucide="bookmark" class="w-4 h-4 ${now ? 'fill-purple-300 text-purple-300' : ''}" aria-hidden="true"></i><span>${now ? 'Tersimpan' : 'Simpan'}</span>`;
        icons();
      });

      document.getElementById('btn-dl-toggle').addEventListener('click', () => document.getElementById('dl-drawer').classList.toggle('hidden'));
      document.getElementById('btn-srv-pill').addEventListener('click', () => document.getElementById('srv-drawer')?.classList.toggle('hidden'));

      const fsBtn = document.getElementById('btn-fullscreen-player');
      const playerWrap = document.getElementById('watch-player-wrap');
      if (fsBtn && playerWrap) {
        fsBtn.addEventListener('click', async () => {
          const isFs = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
          try {
            if (!isFs) {
              if (playerWrap.requestFullscreen) await playerWrap.requestFullscreen();
              else if (playerWrap.webkitRequestFullscreen) playerWrap.webkitRequestFullscreen();
              if (screen.orientation?.lock) await screen.orientation.lock('landscape').catch(() => {});
            } else {
              if (document.exitFullscreen) await document.exitFullscreen();
              else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
              if (screen.orientation?.unlock) { try { screen.orientation.unlock(); } catch {} }
            }
          } catch {
            showToast('Putar HP ke posisi miring untuk layar penuh.');
          }
        });
      }

      document.getElementById('btn-share-ep').addEventListener('click', () => {
        const shareTxt = `Nonton ${seriesTitle} (${epNumStr}) di 7HEAVENLY`;
        if (navigator.share) navigator.share({ title: seriesTitle, text: shareTxt, url: window.location.href }).catch(() => {});
        else if (navigator.clipboard) navigator.clipboard.writeText(shareTxt).then(() => showToast('Info episode disalin!')).catch(() => showToast(shareTxt));
        else showToast('Link siap dibagikan!');
      });

      const sbar = document.getElementById('srv-bar');
      if (sbar) {
        sbar.addEventListener('click', (e) => {
          const btn = e.target.closest('[data-si]');
          if (!btn) return;
          const idx = parseInt(btn.dataset.si, 10);
          const picked = servers[idx];
          if (!picked) return;
          w.serverIdx = idx;
          saveWatchProgress();
          mountWatchStage(picked);
          const badge = document.getElementById('active-srv-badge');
          if (badge) badge.textContent = (picked.name || 'HD').slice(0, 26);
          sbar.querySelectorAll('[data-si]').forEach((b) => b.classList.toggle('is-active', parseInt(b.dataset.si, 10) === idx));
          showToast(`Server: ${picked.name || `Server ${idx + 1}`}`);
        });
      }

      function drawComments() {
        const box = document.getElementById('comment-list');
        const cnt = document.getElementById('comment-count');
        const raw = getComments(epKey);
        cnt.textContent = `(${raw.length})`;
        if (!raw.length) {
          box.innerHTML = `<div class="text-xs text-[#726C85] py-2">Belum ada komentar di episode ini. Mulai obrolan di bawah!</div>`;
          return;
        }
        const list = w.commentSort === 'pop' ? [...raw].sort((a, b) => (b.likes || 0) - (a.likes || 0)) : raw;
        box.innerHTML = list.map((c) => {
          const ringCls = c.ring === 'gold' ? 'avatar-ring-gold' : 'avatar-ring-purple';
          const badgeCls = c.ring === 'gold' ? 'bg-amber-500/20 text-[#E5C07B] border-amber-400/35' : 'bg-purple-600/25 text-purple-200 border-purple-400/35';
          return `
            <div class="flex items-start gap-3">
              <div class="relative shrink-0">
                <div class="${ringCls} w-10 h-10">
                  <div class="w-full h-full rounded-full overflow-hidden bg-[#1B1728] flex items-center justify-center font-mono-code text-xs font-bold text-white" style="background-color:${esc(c.accent || '#6D28D9')}">
                    ${c.avatar ? `<img src="${esc(c.avatar)}" alt="" class="w-full h-full object-cover" />` : esc((c.user || '7H').slice(0, 2).toUpperCase())}
                  </div>
                </div>
                <span class="w-4 h-4 rounded-full bg-[#0B0A0F] border border-amber-400/70 flex items-center justify-center absolute -bottom-0.5 -right-0.5 text-[8px] text-[#E5C07B]">◆</span>
              </div>
              <div class="min-w-0 flex-1 space-y-1">
                <div class="flex items-center gap-1.5 flex-wrap">
                  <span class="text-sm font-semibold ${c.ring === 'gold' ? 'text-purple-300' : 'text-white'}">${esc(c.user)}</span>
                  <span class="text-xs text-[#E5C07B]">◆</span>
                </div>
                <div class="flex items-center gap-2">
                  <span class="px-1.5 py-0.5 rounded border font-mono-code text-[10px] font-semibold ${badgeCls}">Lv.${c.level || 1} · ${esc(c.grade || 'F')}</span>
                  <span class="text-[11px] text-[#726C85]">· ${esc(formatRelativeTime(c.createdAt, c.at))}</span>
                </div>
                <p class="text-sm text-[#EEEEEE] leading-relaxed pt-0.5">${esc(c.text)}</p>
                <div class="flex items-center gap-4 pt-1 text-xs text-[#A6A0B8]">
                  <button type="button" data-clike="${esc(c.id)}" class="inline-flex items-center gap-1 hover:text-white ${c.liked ? 'text-purple-300' : ''}">
                    <i data-lucide="heart" class="w-3.5 h-3.5 ${c.liked ? 'fill-purple-400 text-purple-400' : ''}" aria-hidden="true"></i>
                    <span>${c.likes || 0}</span>
                  </button>
                  <button type="button" data-creply="${esc(c.user)}" class="inline-flex items-center gap-1 hover:text-white">
                    <i data-lucide="message-circle" class="w-3.5 h-3.5" aria-hidden="true"></i>
                    <span>Balas</span>
                  </button>
                </div>
              </div>
            </div>
          `;
        }).join('');
        icons();

        box.querySelectorAll('[data-clike]').forEach((b) => b.addEventListener('click', () => { toggleCommentLike(epKey, b.dataset.clike); drawComments(); }));
        box.querySelectorAll('[data-creply]').forEach((b) => b.addEventListener('click', () => { const inp = document.getElementById('comment-inp'); inp.value = `@${b.dataset.creply} `; inp.focus(); }));
      }

      document.getElementById('btn-comment-sort').addEventListener('click', () => {
        w.commentSort = w.commentSort === 'pop' ? 'new' : 'pop';
        document.getElementById('comment-sort-lbl').textContent = w.commentSort === 'pop' ? 'Populer' : 'Terbaru';
        drawComments();
      });

      document.getElementById('comment-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const inp = document.getElementById('comment-inp');
        const txt = inp.value.trim();
        if (!txt) return;
        if (addComment(epKey, txt)) { inp.value = ''; drawComments(); showToast('Komentar terkirim.'); }
      });

      const lightsBackdrop = document.getElementById('lights-off-backdrop');
      if (lightsBackdrop && state.lightsOff) lightsBackdrop.classList.remove('hidden');

      document.getElementById('btn-lights-off')?.addEventListener('click', (e) => {
        state.lightsOff = !state.lightsOff;
        e.currentTarget.classList.toggle('is-on', state.lightsOff);
        document.getElementById('lights-off-backdrop')?.classList.toggle('hidden', !state.lightsOff);
        showToast(state.lightsOff ? 'Mode Sinema aktif' : 'Mode Sinema mati');
      });

      document.getElementById('btn-touch-lock')?.addEventListener('click', () => {
        document.getElementById('touch-lock-banner')?.classList.remove('hidden');
        showToast('Layar sentuh dikunci');
      });
      document.getElementById('btn-unlock-touch')?.addEventListener('click', () => {
        document.getElementById('touch-lock-banner')?.classList.add('hidden');
        showToast('Layar sentuh dibuka');
      });

      drawComments();
      updateWatchEpisodeNav();
    } catch (err) {
      root.innerHTML = `<div class="panel-box p-6 space-y-4 max-w-2xl mx-auto"><div class="text-base font-semibold text-white">Gagal memuat player (${esc(err.message)})</div><div class="flex gap-2"><button type="button" id="w-r" class="btn-primary">Coba Lagi</button><button type="button" id="w-b" class="btn-secondary">Kembali</button></div></div>`;
      document.getElementById('w-r').addEventListener('click', () => renderWatchPage());
      document.getElementById('w-b').addEventListener('click', () => openDetail(w.kind, w.seriesKey, w.seriesTitle));
    }
  }

  function updateWatchEpisodeNav() {
    const w = state.watch;
    if (!w || !Array.isArray(w.episodes) || !w.episodes.length || w.kind === 'movie') return;
    const eps = w.episodes;
    const isXyureiTv = w.kind === 'tv';
    const curKey = String(isXyureiTv ? (w.epParam || '1:1') : (w.kind === 'donghua' ? (w.streamData?.episode || w.epParam) : w.epParam));

    const box = document.getElementById('w-ep-box');
    const strip = document.getElementById('w-ep-strip');
    const full = document.getElementById('w-ep-fullgrid');
    const tot = document.getElementById('ep-total-label');
    if (!box || !strip) return;

    box.classList.remove('hidden');
    if (tot) tot.textContent = `${eps.length} EP`;

    const buildBtn = (ep, cls) => {
      const kv = String(isXyureiTv ? ep.key : (w.kind === 'donghua' ? ep.number : ep.id));
      const numLabel = isXyureiTv
        ? String(ep.episode || kv)
        : w.kind === 'donghua'
          ? String(ep.number)
          : String(ep.episode || '').replace(/EP\s*/i, '').trim() || '1';
      const active = kv === curKey;
      return `<button type="button" data-wep="${esc(kv)}" class="${cls} ${active ? 'is-active' : ''}">${active ? '▶ ' : ''}${esc(numLabel)}</button>`;
    };

    strip.innerHTML = eps.map((ep) => buildBtn(ep, 'ep-strip-btn')).join('');
    full.innerHTML = [...eps].reverse().map((ep) => buildBtn(ep, 'ep-btn')).join('');

    const bind = (el) => el.querySelectorAll('[data-wep]').forEach((b) => b.addEventListener('click', () => openWatch({ ...w, epParam: b.dataset.wep })));
    bind(strip);
    bind(full);

    const activePill = strip.querySelector('.is-active');
    if (activePill) activePill.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });

    const curIdx = eps.findIndex((ep) => String(isXyureiTv ? ep.key : (w.kind === 'donghua' ? ep.number : ep.id)) === curKey);
    const prevBtn = document.getElementById('btn-prev-ep');
    const nextBtn = document.getElementById('btn-next-ep');
    if (prevBtn) {
      const prevEp = curIdx > 0 ? eps[curIdx - 1] : null;
      prevBtn.disabled = !prevEp;
      prevBtn.onclick = prevEp ? () => {
        const pk = String(isXyureiTv ? prevEp.key : (w.kind === 'donghua' ? prevEp.number : prevEp.id));
        openWatch({ ...w, epParam: pk });
      } : null;
    }
    if (nextBtn) {
      const nextEp = curIdx >= 0 && curIdx < eps.length - 1 ? eps[curIdx + 1] : null;
      nextBtn.disabled = !nextEp;
      nextBtn.onclick = nextEp ? () => {
        const nk = String(isXyureiTv ? nextEp.key : (w.kind === 'donghua' ? nextEp.number : nextEp.id));
        openWatch({ ...w, epParam: nk });
      } : null;
    }

    const expBtn = document.getElementById('btn-expand-eps');
    if (expBtn) expBtn.onclick = () => { full.classList.toggle('hidden'); };
  }

  // ==================== 11. FAVORIT, RIWAYAT & PROFIL ====================
  function renderLoginPrompt(title, subtitle) {
    return `
      <div class="panel-box p-8 sm:p-10 text-center max-w-lg mx-auto my-8 space-y-4">
        <div class="w-12 h-12 rounded-xl bg-[#6D28D9]/25 border border-purple-400/35 flex items-center justify-center mx-auto text-purple-300">
          <i data-lucide="lock" class="w-5 h-5" aria-hidden="true"></i>
        </div>
        <h1 class="text-xl font-bold text-white">${esc(title)}</h1>
        <p class="text-xs sm:text-sm text-[#A6A0B8] leading-relaxed">${esc(subtitle)}</p>
        <div class="pt-1 flex justify-center gap-2.5">
          <button type="button" id="prompt-login" class="btn-primary">Masuk</button>
          <button type="button" id="prompt-register" class="btn-secondary">Daftar Akun</button>
        </div>
      </div>
    `;
  }

  function renderFavoritesPage() {
    const root = document.getElementById('app-content');
    if (!getSession()) {
      root.innerHTML = renderLoginPrompt('Masuk untuk Melihat Favorit', 'Simpan Anime, Donghua, dan Film favoritmu ke Watchlist agar mudah diakses kapan saja.');
      icons();
      document.getElementById('prompt-login').addEventListener('click', () => openAuthModal('login'));
      document.getElementById('prompt-register').addEventListener('click', () => openAuthModal('register'));
      return;
    }
    const list = getFavorites();
    root.innerHTML = `
      <div class="space-y-6">
        <h1 class="text-2xl font-bold text-white">Favorit &amp; Watchlist <span class="font-mono-code text-sm text-purple-300 ml-1">(${list.length})</span></h1>
        ${list.length ? `<div id="fav-grid" class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5">${list.map((f) => renderPosterCard({ kind: f.kind, key: f.key, title: f.title, poster: f.poster, badgeRight: f.kind })).join('')}</div>`
        : `<div class="panel-box p-6 text-sm text-[#A6A0B8]">Watchlist masih kosong. Klik tombol Favorit di halaman detail untuk menambahkan.</div>`}
      </div>
    `;
    if (list.length) wireCards(document.getElementById('fav-grid'));
  }

  function renderHistoryPage() {
    const root = document.getElementById('app-content');
    if (!getSession()) {
      root.innerHTML = renderLoginPrompt('Masuk untuk Melihat Riwayat', 'Riwayat episode terakhir dan progres tontonanmu otomatis tersimpan saat login.');
      icons();
      document.getElementById('prompt-login').addEventListener('click', () => openAuthModal('login'));
      document.getElementById('prompt-register').addEventListener('click', () => openAuthModal('register'));
      return;
    }
    const hist = getHistory();
    root.innerHTML = `
      <div class="space-y-6">
        <div class="flex items-center justify-between">
          <h1 class="text-2xl font-bold text-white">Riwayat Tontonan <span class="font-mono-code text-sm text-purple-300 ml-1">(${hist.length})</span></h1>
          ${hist.length ? `<button type="button" id="btn-clr-hist" class="text-xs font-medium text-rose-400 hover:text-rose-300">Hapus Semua</button>` : ''}
        </div>
        ${hist.length ? `<div class="space-y-2.5">${hist.map((h) => {
          const sec = Number(h.watchedSeconds) || 0;
          const pct = Math.min(100, Math.round((sec / 1200) * 100));
          return `
          <div class="panel-box p-3 flex items-center justify-between gap-3 hover:border-purple-400/50 transition-colors">
            <button type="button" data-hk="${esc(h.kind)}" data-hid="${esc(h.seriesKey)}" data-hep="${esc(h.epId || h.epNumber || '')}" data-ht="${esc(h.seriesTitle)}" data-hsec="${sec}" data-hsrv="${esc(h.serverName || '')}" class="flex items-center gap-3.5 min-w-0 flex-1 text-left">
              <div class="relative w-14 h-20 rounded-lg overflow-hidden bg-[#1B1728] shrink-0">
                <img src="${esc(getPosterSrc(h.poster, h.seriesTitle))}" alt="" referrerpolicy="no-referrer" class="w-full h-full object-cover" onerror="window.rescuePoster(this,'${escAttr(h.seriesTitle)}')" />
                <div class="absolute inset-x-0 bottom-0 h-1 bg-white/20"><div class="h-full bg-[#8B5CF6]" style="width:${Math.max(6, pct)}%"></div></div>
              </div>
              <div class="min-w-0 space-y-1">
                <div class="text-sm font-semibold text-white truncate">${esc(h.seriesTitle)}</div>
                <div class="flex flex-wrap items-center gap-1.5 font-mono-code text-[11px]">
                  <span class="px-1.5 py-0.5 rounded bg-[#6D28D9]/30 border border-purple-400/35 text-purple-200 font-semibold">${esc(h.epLabel || 'EP 1')}</span>
                  <span class="text-[#EEEEEE]">• ${formatDuration(sec)}</span>
                  <span class="text-[#726C85] uppercase">· ${esc(h.kind)}</span>
                </div>
                <div class="text-[11px] text-[#A6A0B8] flex items-center gap-1.5 flex-wrap">
                  <span class="inline-flex items-center gap-1"><i data-lucide="clock" class="w-3 h-3 text-purple-300 shrink-0" aria-hidden="true"></i>${formatWatchDate(h.watchedAt)}</span>
                  ${h.serverName ? `<span class="text-[#726C85] truncate max-w-[140px]">· ${esc(h.serverName)}</span>` : ''}
                </div>
              </div>
            </button>
            <button type="button" data-dhk="${esc(h.kind)}" data-dhid="${esc(h.seriesKey)}" aria-label="Hapus" class="btn-secondary !min-h-[34px] !min-w-[34px] !p-0 shrink-0"><i data-lucide="x" class="w-3.5 h-3.5" aria-hidden="true"></i></button>
          </div>
        `;
        }).join('')}</div>` : `<div class="panel-box p-6 text-sm text-[#A6A0B8]">Belum ada riwayat tontonan.</div>`}
      </div>
    `;
    icons();
    root.querySelectorAll('[data-hk]').forEach((b) => b.addEventListener('click', () => openWatch({ kind: b.dataset.hk, seriesKey: b.dataset.hid, seriesTitle: b.dataset.ht, epParam: b.dataset.hep, resumeSec: Number(b.dataset.hsec) || 0, preferredServer: b.dataset.hsrv || '' })));
    root.querySelectorAll('[data-dhk]').forEach((b) => b.addEventListener('click', () => { removeHistory(b.dataset.dhk, b.dataset.dhid); renderHistoryPage(); }));
    document.getElementById('btn-clr-hist')?.addEventListener('click', () => { saveJSON(KEYS.history, []); renderHistoryPage(); showToast('Riwayat dihapus.'); });
  }

  function renderProfilePage() {
    const root = document.getElementById('app-content');
    const user = getSession();
    if (!user) {
      root.innerHTML = renderLoginPrompt('Profil Pengguna 7HEAVENLY', 'Masuk dengan Google atau Email untuk custom foto profil & banner dari galeri, lihat Level/XP, Favorit, dan Riwayat Tontonan.');
      icons();
      document.getElementById('prompt-login').addEventListener('click', () => openAuthModal('login'));
      document.getElementById('prompt-register').addEventListener('click', () => openAuthModal('register'));
      return;
    }

    const st = getStats();
    const rk = getRank(st.xp);
    const accent = user.accent || '#7C3AED';
    const bio = user.bio || 'Penikmat Anime, Donghua & Film di 7HEAVENLY.';
    const ACCENTS = [
      { name: 'Royal Purple', hex: '#7C3AED' },
      { name: 'Amethyst', hex: '#A855F7' },
      { name: 'Crimson', hex: '#BE123C' },
      { name: 'Gold', hex: '#D97706' },
      { name: 'Emerald', hex: '#059669' },
      { name: 'Ocean', hex: '#2563EB' },
    ];

    root.innerHTML = `
      <div class="space-y-6 max-w-4xl">
        <section class="panel-box overflow-hidden">
          <div class="relative h-36 sm:h-48 w-full overflow-hidden" style="background: ${user.banner ? '#0B0A0F' : `linear-gradient(135deg, ${accent}55 0%, #14111D 60%, #0B0A0F 100%)`}">
            ${user.banner ? `<img src="${esc(user.banner)}" alt="Banner profil" class="w-full h-full object-cover" />` : ''}
            <div class="absolute inset-0 bg-gradient-to-t from-[#14111D] via-transparent to-black/25"></div>
            <label for="inp-banner-file" class="absolute top-3 right-3 btn-secondary !min-h-[34px] !py-1 !px-3 !text-xs bg-black/70 backdrop-blur-sm cursor-pointer">
              <i data-lucide="image" class="w-3.5 h-3.5 text-purple-300" aria-hidden="true"></i>
              <span>Ganti Banner</span>
            </label>
            <input id="inp-banner-file" type="file" accept="image/*" class="hidden" />
          </div>

          <div class="px-5 sm:px-7 pb-6">
            <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 -mt-10 sm:-mt-12 relative z-10">
              <div class="flex items-end gap-4">
                <div class="relative group shrink-0">
                  <div class="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border-4 border-[#14111D] shadow-xl flex items-center justify-center font-mono-code text-2xl font-bold text-white" style="background-color:${accent}">
                    ${user.avatar ? `<img src="${esc(user.avatar)}" alt="${esc(user.username)}" class="w-full h-full object-cover" />` : esc(user.username.slice(0, 2).toUpperCase())}
                  </div>
                  <label for="inp-avatar-file" title="Ganti foto profil dari galeri" class="absolute inset-0 rounded-2xl bg-black/60 opacity-0 group-hover:opacity-100 sm:opacity-0 flex flex-col items-center justify-center text-[10px] font-semibold text-white cursor-pointer transition-opacity">
                    <i data-lucide="camera" class="w-4 h-4 mb-0.5" aria-hidden="true"></i>
                    <span>Galeri</span>
                  </label>
                  <label for="inp-avatar-file" aria-label="Pilih foto dari galeri" class="sm:hidden absolute -bottom-1 -right-1 w-7 h-7 rounded-full flex items-center justify-center text-white border-2 border-[#14111D] cursor-pointer" style="background-color:${accent}">
                    <i data-lucide="camera" class="w-3.5 h-3.5" aria-hidden="true"></i>
                  </label>
                  <input id="inp-avatar-file" type="file" accept="image/*" class="hidden" />
                </div>

                <div class="pb-1 min-w-0">
                  <div class="flex items-center gap-2 flex-wrap">
                    <h1 class="text-xl sm:text-2xl font-bold text-white truncate">${esc(user.username)}</h1>
                    <span class="px-2 py-0.5 rounded font-mono-code text-[11px] font-semibold text-white" style="background-color:${accent}44; border:1px solid ${accent}">Lv.${rk.level} • ${rk.tier}</span>
                    ${user.provider === 'google' ? `<span class="px-2 py-0.5 rounded bg-white/10 font-mono-code text-[10px] text-[#EEEEEE]">Google</span>` : ''}
                  </div>
                  <p class="text-xs text-[#A6A0B8] mt-0.5">${esc(user.email)}</p>
                </div>
              </div>

              <div class="flex flex-wrap gap-2">
                <button type="button" id="btn-toggle-edit-prof" class="btn-secondary !min-h-[36px] !py-1 !px-3.5 !text-xs">
                  <i data-lucide="sliders-horizontal" class="w-3.5 h-3.5" aria-hidden="true"></i>
                  <span>Edit Profil</span>
                </button>
                <button type="button" id="btn-logout" class="btn-secondary !min-h-[36px] !py-1 !px-3.5 !text-xs text-rose-300">Keluar</button>
              </div>
            </div>

            <p class="mt-4 text-xs sm:text-sm text-[#C9C3D8] leading-relaxed max-w-2xl">${esc(bio)}</p>

            <div class="mt-5 pt-5 border-t border-white/10 space-y-2">
              <div class="flex items-center justify-between font-mono-code text-xs text-[#A6A0B8]">
                <span>Total XP: <strong class="text-white">${st.xp}</strong> • Episode Ditonton: <strong class="text-white">${st.epsWatched}</strong></span>
                <span style="color:${accent}">${rk.progress}/100 XP ke Lv.${rk.level + 1}</span>
              </div>
              <div class="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                <div class="h-full transition-all duration-500 rounded-full" style="width:${rk.progress}%; background-color:${accent}"></div>
              </div>
            </div>

            <form id="profile-edit-form" class="hidden mt-6 pt-5 border-t border-white/10 space-y-4">
              <div class="text-xs font-semibold uppercase tracking-wider text-purple-300 font-mono-code">Kustomisasi Profil</div>
              <div class="grid sm:grid-cols-2 gap-3.5">
                <div>
                  <label for="edit-uname" class="block text-xs text-[#A6A0B8] mb-1">Username</label>
                  <input id="edit-uname" type="text" value="${esc(user.username)}" required minlength="2" class="w-full min-h-[40px] px-3.5 py-2 rounded-lg bg-[#0B0A0F] border border-white/12 text-sm text-white" />
                </div>
                <div>
                  <label for="edit-bio" class="block text-xs text-[#A6A0B8] mb-1">Bio Singkat</label>
                  <input id="edit-bio" type="text" value="${esc(bio)}" maxlength="120" class="w-full min-h-[40px] px-3.5 py-2 rounded-lg bg-[#0B0A0F] border border-white/12 text-sm text-white" />
                </div>
              </div>
              <div>
                <div class="text-xs text-[#A6A0B8] mb-2">Warna Aksen Profil</div>
                <div class="flex flex-wrap gap-2">
                  ${ACCENTS.map((a) => `
                    <button type="button" data-pick-accent="${a.hex}" class="px-3 py-1.5 rounded-md border text-xs font-medium flex items-center gap-2 ${accent === a.hex ? 'border-white text-white bg-white/10' : 'border-white/10 text-[#A6A0B8] bg-[#0B0A0F]'}">
                      <span class="w-3 h-3 rounded-full" style="background-color:${a.hex}"></span>
                      <span>${a.name}</span>
                    </button>
                  `).join('')}
                </div>
              </div>
              <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
                <div class="flex gap-2">
                  ${user.avatar ? `<button type="button" id="btn-reset-avatar" class="btn-secondary !min-h-[34px] !py-1 !px-3 !text-xs">Hapus Foto</button>` : ''}
                  ${user.banner ? `<button type="button" id="btn-reset-banner" class="btn-secondary !min-h-[34px] !py-1 !px-3 !text-xs">Hapus Banner</button>` : ''}
                </div>
                <button type="submit" class="btn-primary !min-h-[38px] !py-1.5 !px-5 !text-xs">Simpan Perubahan</button>
              </div>
            </form>

            <div class="mt-6 flex flex-wrap gap-2.5">
              <button type="button" id="go-fav" class="btn-primary !text-xs">Favorit (${getFavorites().length})</button>
              <button type="button" id="go-hist" class="btn-secondary !text-xs">Riwayat (${getHistory().length})</button>
              <button type="button" id="go-lb" class="btn-secondary !text-xs">Top XP</button>
            </div>

            <div id="profile-playlists-box" class="mt-6 pt-5 border-t border-white/10 space-y-3">
              <div class="flex items-center justify-between gap-2">
                <span class="font-mono-code text-xs uppercase text-purple-300 font-semibold">Playlist Pribadi (${getPlaylists().length})</span>
                <button type="button" id="btn-new-pl-prof" class="btn-secondary !min-h-[30px] !py-0.5 !px-2.5 !text-[11px]">+ Buat Playlist</button>
              </div>
              ${getPlaylists().length ? `
                <div class="grid sm:grid-cols-2 gap-2.5">
                  ${getPlaylists().map((pl) => `
                    <div class="p-3 rounded-lg bg-[#0B0A0F] border border-white/10 space-y-1.5">
                      <div class="flex items-center justify-between gap-2">
                        <span class="text-xs font-bold text-white truncate">${esc(pl.name)}</span>
                        <span class="font-mono-code text-[10px] text-purple-300">${(pl.items || []).length} judul</span>
                      </div>
                      ${(pl.items || []).length ? `
                        <div class="flex flex-wrap gap-1.5 pt-0.5">
                          ${pl.items.slice(0, 4).map((it) => `
                            <button type="button" data-pl-open-k="${esc(it.kind)}" data-pl-open-id="${esc(it.key)}" data-pl-open-t="${esc(it.title)}" class="px-2 py-0.5 rounded bg-white/5 hover:bg-purple-600/30 text-[10px] text-[#EEEEEE] truncate max-w-[140px]">${esc(it.title)}</button>
                          `).join('')}
                        </div>
                      ` : `<div class="text-[10px] text-[#726C85]">Belum ada judul. Tambah dari halaman Detail (+ Playlist).</div>`}
                    </div>
                  `).join('')}
                </div>
              ` : `<div class="text-xs text-[#726C85]">Belum ada playlist pribadi. Klik "+ Buat Playlist" untuk memulai.</div>`}
            </div>
          </div>
        </section>
      </div>
    `;
    icons();

    document.getElementById('inp-avatar-file').addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const dataUrl = await resizeImageFile(file, 256, 256, 0.84);
        updateUserProfile({ avatar: dataUrl });
        showToast('Foto profil diperbarui dari galeri!');
        renderProfilePage();
      } catch (err) {
        showToast(err.message || 'Gagal memuat foto.');
      }
    });

    document.getElementById('inp-banner-file').addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const dataUrl = await resizeImageFile(file, 960, 320, 0.80);
        updateUserProfile({ banner: dataUrl });
        showToast('Banner profil diperbarui dari galeri!');
        renderProfilePage();
      } catch (err) {
        showToast(err.message || 'Gagal memuat banner.');
      }
    });

    document.getElementById('btn-toggle-edit-prof').addEventListener('click', () => {
      document.getElementById('profile-edit-form').classList.toggle('hidden');
    });

    let pickedAccent = accent;
    root.querySelectorAll('[data-pick-accent]').forEach((b) => {
      b.addEventListener('click', () => {
        pickedAccent = b.dataset.pickAccent;
        updateUserProfile({ accent: pickedAccent });
        renderProfilePage();
        document.getElementById('profile-edit-form')?.classList.remove('hidden');
      });
    });

    document.getElementById('btn-reset-avatar')?.addEventListener('click', () => { updateUserProfile({ avatar: '' }); showToast('Foto profil direset.'); renderProfilePage(); });
    document.getElementById('btn-reset-banner')?.addEventListener('click', () => { updateUserProfile({ banner: '' }); showToast('Banner direset.'); renderProfilePage(); });

    document.getElementById('profile-edit-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const uname = document.getElementById('edit-uname').value.trim();
      const newBio = document.getElementById('edit-bio').value.trim();
      if (uname.length < 2) { showToast('Username minimal 2 karakter.'); return; }
      updateUserProfile({ username: uname, bio: newBio, accent: pickedAccent });
      showToast('Profil berhasil disimpan.');
      renderProfilePage();
    });

    document.getElementById('btn-logout').addEventListener('click', async () => { if (fbAuth) { try { await fbAuth.signOut(); } catch {} } localStorage.removeItem(KEYS.session); renderTopProfile(); renderProfilePage(); showToast('Berhasil keluar.'); });
    document.getElementById('go-fav').addEventListener('click', () => navigate('favorites'));
    document.getElementById('go-hist').addEventListener('click', () => navigate('history'));
    document.getElementById('go-lb')?.addEventListener('click', () => navigate('leaderboard'));
    document.getElementById('btn-new-pl-prof')?.addEventListener('click', () => {
      const nm = window.prompt('Nama playlist baru:', 'Nonton Weekend');
      if (nm && nm.trim()) {
        createPlaylist(nm.trim());
        showToast('Playlist dibuat!');
        renderProfilePage();
      }
    });
    root.querySelectorAll('[data-pl-open-id]').forEach((b) => {
      b.addEventListener('click', () => openDetail(b.dataset.plOpenK, b.dataset.plOpenId, b.dataset.plOpenT));
    });
  }

  // ==================== 12. AUTH MODAL, PWA INSTALL & GLOBAL WIRING ====================
  let authMode = 'login';
  function openAuthModal(mode = 'login') {
    authMode = mode;
    syncAuthUI();
    document.getElementById('auth-error').classList.add('hidden');
    document.getElementById('auth-modal').classList.add('open');
  }
  function closeAuthModal() { document.getElementById('auth-modal').classList.remove('open'); }
  function syncAuthUI() {
    document.querySelectorAll('[data-auth-mode]').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.authMode === authMode)));
    const reg = authMode === 'register';
    document.getElementById('auth-username-wrap').classList.toggle('hidden', !reg);
    document.getElementById('auth-username').required = reg;
    document.getElementById('auth-submit').textContent = reg ? 'Daftar Sekarang' : 'Masuk Sekarang';
  }

  function renderTopProfile() {
    const btn = document.getElementById('btn-top-profile');
    const user = getSession();
    const rk = getRank(getStats().xp);
    if (user) {
      const av = user.avatar
        ? `<img src="${esc(user.avatar)}" alt="" class="w-7 h-7 rounded-full object-cover shrink-0" />`
        : `<span class="w-7 h-7 rounded-full text-[11px] font-bold text-white flex items-center justify-center shrink-0" style="background-color:${esc(user.accent || '#6D28D9')}">${esc(user.username.slice(0, 2).toUpperCase())}</span>`;
      btn.innerHTML = `${av}<span class="hidden sm:inline max-w-[80px] truncate">${esc(user.username)}</span><span class="hidden sm:inline font-mono-code text-[10px] text-purple-300">Lv.${rk.level}</span>`;
      btn.onclick = () => navigate('profile');
    } else {
      btn.innerHTML = `<span class="w-7 h-7 rounded-full bg-[#6D28D9]/35 border border-purple-400/40 flex items-center justify-center text-purple-200"><i data-lucide="user" class="w-3.5 h-3.5" aria-hidden="true"></i></span><span class="hidden sm:inline">Masuk</span>`;
      btn.onclick = () => openAuthModal('login');
    }
    icons();
  }

  document.querySelectorAll('[data-auth-mode]').forEach((b) => b.addEventListener('click', () => { authMode = b.dataset.authMode; syncAuthUI(); }));
  document.getElementById('btn-close-auth').addEventListener('click', closeAuthModal);
  document.getElementById('auth-modal').addEventListener('click', (e) => { if (e.target.id === 'auth-modal') closeAuthModal(); });

  document.getElementById('auth-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('auth-email').value.trim().toLowerCase();
    const pass = document.getElementById('auth-password').value;
    const username = document.getElementById('auth-username').value.trim();
    const errEl = document.getElementById('auth-error');
    const users = loadJSON(KEYS.users, []);

    if (fbAuth) {
      try {
        if (authMode === 'register') {
          if (username.length < 2) { errEl.textContent = 'Username minimal 2 karakter.'; errEl.classList.remove('hidden'); return; }
          const cred = await fbAuth.createUserWithEmailAndPassword(email, pass);
          await cred.user.updateProfile({ displayName: username });
          await pullUserFromCloud(cred.user);
          closeAuthModal();
          renderTopProfile();
          showToast(`Selamat datang, ${username}!`);
          navigate(state.route);
          return;
        } else {
          const cred = await fbAuth.signInWithEmailAndPassword(email, pass);
          await pullUserFromCloud(cred.user);
          closeAuthModal();
          renderTopProfile();
          showToast(`Halo kembali, ${cred.user.displayName || email}!`);
          navigate(state.route);
          return;
        }
      } catch (err) {
        errEl.textContent = err.message || 'Gagal autentikasi Firebase.';
        errEl.classList.remove('hidden');
        return;
      }
    }

    if (authMode === 'register') {
      if (username.length < 2) { errEl.textContent = 'Username minimal 2 karakter.'; errEl.classList.remove('hidden'); return; }
      if (users.some((u) => u.email === email)) { errEl.textContent = 'Email sudah terdaftar.'; errEl.classList.remove('hidden'); return; }
      const u = { username, email, pass };
      users.push(u);
      saveJSON(KEYS.users, users);
      saveJSON(KEYS.session, { username, email });
      closeAuthModal();
      renderTopProfile();
      showToast(`Selamat datang, ${username}!`);
      navigate(state.route);
    } else {
      const m = users.find((u) => u.email === email && u.pass === pass);
      if (!m) { errEl.textContent = 'Email atau password salah.'; errEl.classList.remove('hidden'); return; }
      saveJSON(KEYS.session, { ...m });
      closeAuthModal();
      renderTopProfile();
      showToast(`Halo kembali, ${m.username}!`);
      navigate(state.route);
    }
  });

  document.getElementById('btn-google-login').addEventListener('click', async () => {
    const notice = document.getElementById('firebase-setup-notice');
    const errEl = document.getElementById('auth-error');
    errEl?.classList.add('hidden');
    notice?.classList.add('hidden');

    if (window.location.protocol === 'file:' || window.location.protocol === 'content:') {
      if (errEl) {
        errEl.textContent = 'Login Google membutuhkan akses http:// atau https:// (bukan file://).';
        errEl.classList.remove('hidden');
      }
      return;
    }

    if (!window.firebase || !fbAuth) {
      if (errEl) {
        errEl.textContent = !FIREBASE_CONFIG.apiKey
          ? 'FIREBASE_CONFIG di script.js masih kosong.'
          : 'SDK Firebase diblokir di pratinjau ini. Buka langsung di Chrome lewat server HTTP/HTTPS.';
        errEl.classList.remove('hidden');
      }
      return;
    }

    const btn = document.getElementById('btn-google-login');
    const oldHtml = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = '<span>Membuka Google...</span>';

    const provider = new window.firebase.auth.GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });

    try {
      const res = await fbAuth.signInWithPopup(provider);
      if (res && res.user) {
        const prof = applyFirebaseUserImmediately(res.user);
        closeAuthModal();
        renderTopProfile();
        showToast(`Masuk dengan Google sebagai ${prof.username}!`);
        pullUserFromCloud(res.user);
        navigate(state.route);
      }
    } catch (err) {
      const code = err?.code || '';
      if (code === 'auth/popup-blocked') {
        try { await fbAuth.signInWithRedirect(provider); return; } catch {}
      } else if (code !== 'auth/popup-closed-by-user' && errEl) {
        errEl.textContent = `Login Google gagal: ${err.message || code}`;
        errEl.classList.remove('hidden');
      }
    } finally {
      btn.disabled = false;
      btn.innerHTML = oldHtml;
    }
  });

  if (fbAuth) {
    fbAuth.getRedirectResult()
      .then((res) => {
        if (res && res.user) {
          const prof = applyFirebaseUserImmediately(res.user);
          closeAuthModal();
          renderTopProfile();
          showToast(`Masuk dengan Google sebagai ${prof.username}!`);
          pullUserFromCloud(res.user);
          navigate(state.route);
        }
      })
      .catch(() => {});

    fbAuth.onAuthStateChanged((fbUser) => {
      if (fbUser) {
        applyFirebaseUserImmediately(fbUser);
        closeAuthModal();
        renderTopProfile();
        pullUserFromCloud(fbUser).then(() => {
          if (['profile', 'favorites', 'history'].includes(state.route)) navigate(state.route);
        });
      }
    });
  }

  let deferredPrompt = null;
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    document.getElementById('btn-native-install')?.classList.remove('hidden');
  });
  function openInstallModal() {
    if (deferredPrompt) { deferredPrompt.prompt(); deferredPrompt.userChoice.finally(() => { deferredPrompt = null; }); return; }
    document.getElementById('install-modal').classList.add('open');
  }
  function closeInstallModal() { document.getElementById('install-modal').classList.remove('open'); }
  document.getElementById('btn-install-sidebar').addEventListener('click', openInstallModal);
  document.getElementById('footer-install-btn').addEventListener('click', openInstallModal);
  document.getElementById('btn-close-install').addEventListener('click', closeInstallModal);
  document.getElementById('btn-ok-install').addEventListener('click', closeInstallModal);
  document.getElementById('install-modal').addEventListener('click', (e) => { if (e.target.id === 'install-modal') closeInstallModal(); });
  document.getElementById('btn-native-install').addEventListener('click', () => {
    if (deferredPrompt) { deferredPrompt.prompt(); deferredPrompt.userChoice.finally(() => { deferredPrompt = null; closeInstallModal(); }); }
  });

  document.getElementById('brand-logo').addEventListener('click', () => navigate('home'));
  document.getElementById('mobile-top-brand')?.addEventListener('click', () => navigate('home'));
  document.getElementById('btn-mobile-search')?.addEventListener('click', () => navigate('search'));
  document.getElementById('btn-open-sidebar').addEventListener('click', () => {
    document.getElementById('sidebar').classList.add('open');
    document.getElementById('sidebar-backdrop').classList.add('open');
  });
  document.getElementById('btn-close-sidebar').addEventListener('click', closeMobileSidebar);
  document.getElementById('sidebar-backdrop').addEventListener('click', closeMobileSidebar);

  document.querySelectorAll('[data-route]').forEach((btn) => {
    btn.addEventListener('click', () => navigate(btn.dataset.route));
  });

  document.getElementById('global-search-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const q = document.getElementById('global-search-input').value.trim();
    if (!q) return;
    state.searchFilter = 'all';
    navigate('search', { query: q });
  });

  document.getElementById('btn-notif').addEventListener('click', (e) => {
    e.stopPropagation();
    document.getElementById('notif-popover').classList.toggle('hidden');
  });
  document.addEventListener('click', (e) => {
    const pop = document.getElementById('notif-popover');
    if (pop && !pop.contains(e.target) && e.target.id !== 'btn-notif') pop.classList.add('hidden');
  });

  window.addEventListener('scroll', () => {
    const bar = document.getElementById('scroll-progress');
    if (!bar) return;
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    bar.style.transform = `scaleX(${Math.min(1, window.scrollY / max)})`;
  }, { passive: true });

  document.addEventListener('fullscreenchange', () => {
    const isFs = Boolean(document.fullscreenElement);
    const fsBtn = document.getElementById('btn-fullscreen-player');
    if (fsBtn) {
      fsBtn.innerHTML = `<i data-lucide="${isFs ? 'minimize-2' : 'maximize-2'}" class="w-3.5 h-3.5" aria-hidden="true"></i><span>${isFs ? 'Keluar' : 'Full'}</span>`;
      icons();
    }
    if (screen.orientation) {
      if (isFs && screen.orientation.lock) screen.orientation.lock('landscape').catch(() => {});
      else if (!isFs && screen.orientation.unlock) { try { screen.orientation.unlock(); } catch {} }
    }
  });

  if ('serviceWorker' in navigator && window.location.protocol.startsWith('http')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  window.addEventListener('popstate', (e) => {
    const authOpen = document.getElementById('auth-modal')?.classList.contains('open');
    const instOpen = document.getElementById('install-modal')?.classList.contains('open');
    const sideOpen = document.getElementById('sidebar')?.classList.contains('open');
    if (authOpen || instOpen || sideOpen) {
      closeAuthModal();
      closeInstallModal();
      closeMobileSidebar();
      try { window.history.pushState(buildHistorySnapshot(state.route), '', `#${state.route}`); } catch {}
      return;
    }

    const snap = e.state;
    if (!snap || !snap.route || snap.route === 'home') {
      if (state.route !== 'home') navigate('home', { _fromPop: true });
      return;
    }
    if (snap.route === 'watch' && snap.watch) {
      state.watch = { ...snap.watch, episodes: null, streamData: null, serverIdx: 0, likedEp: false, commentSort: 'pop', showAllEps: false };
      navigate('watch', { _fromPop: true });
    } else if (snap.route === 'detail' && snap.detail) {
      state.detail = { ...snap.detail, data: null, epSort: 'desc', epFilter: '' };
      navigate('detail', { _fromPop: true });
    } else {
      navigate(snap.route, { query: snap.query || '', _fromPop: true });
    }
  });

  const initHash = String(window.location.hash || '');
  const roomMatch = initHash.match(/^#room-([A-Za-z0-9_-]+)/);
  if (roomMatch && roomMatch[1]) {
    state.roomId = roomMatch[1].toUpperCase();
    renderTopProfile();
    icons();
    navigate('party', { roomId: state.roomId });
  } else {
    try {
      if (window.history && typeof window.history.replaceState === 'function') {
        window.history.replaceState({ route: 'home' }, '', '#home');
      }
    } catch {}
    renderTopProfile();
    icons();
    renderHome();
  }
})();
