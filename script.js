/* ==========================================================================
   7HEAVENLY — Enter The World Beyond Imagination.
   Modular Streaming Frontend + Live API Integration Layer (Anime, Donghua & Film)
   ========================================================================== */

(() => {
  'use strict';

  // Inject dynamic theme, Danmaku & Spoiler Shield styles
  (() => {
    if (document.getElementById('7h-pro-styles')) return;
    const st = document.createElement('style');
    st.id = '7h-pro-styles';
    st.textContent = `
      :root { --7h-accent: #7C3AED; --7h-bg: #09080D; --7h-card: #13111C; --7h-ambient-rgb: 124, 58, 237; }
      body { background-color: var(--7h-bg); }
      .panel-box { border-color: rgba(255,255,255,0.065) !important; box-shadow: 0 8px 30px -12px rgba(0,0,0,0.65); }
      body.theme-crimson { --7h-accent: #E11D48; --7h-bg: #0D0709; --7h-card: #190D12; }
      body.theme-emerald { --7h-accent: #10B981; --7h-bg: #070D0B; --7h-card: #0E1915; }
      body.theme-gold { --7h-accent: #D97706; --7h-bg: #0D0B07; --7h-card: #19150E; }
      body.theme-amoled { --7h-accent: #8B5CF6; --7h-bg: #000000; --7h-card: #09090D; }
      body.theme-crimson, body.theme-emerald, body.theme-gold, body.theme-amoled { background-color: var(--7h-bg) !important; }
      body.theme-crimson .panel-box, body.theme-emerald .panel-box, body.theme-gold .panel-box, body.theme-amoled .panel-box { background-color: var(--7h-card) !important; }
      body.theme-crimson .btn-primary, body.theme-emerald .btn-primary, body.theme-gold .btn-primary { background-color: var(--7h-accent) !important; }
      .spoiler-blur { filter: blur(5px); user-select: none; cursor: pointer; transition: filter 0.2s ease; }
      .spoiler-blur.is-revealed { filter: none; user-select: auto; cursor: default; }
      @keyframes danmakuSlide {
        0% { transform: translateX(100%); }
        100% { transform: translateX(-120%); }
      }
      .danmaku-item {
        position: absolute;
        white-space: nowrap;
        right: 0;
        font-size: 12px;
        font-weight: 600;
        color: rgba(255,255,255,0.9);
        text-shadow: 0 1px 4px rgba(0,0,0,0.95);
        pointer-events: none;
        animation: danmakuSlide 9s linear forwards;
      }
      .watch-aspect.zoom-fill iframe, .watch-aspect.zoom-fill video {
        transform: scale(1.16);
        transform-origin: center center;
      }

      .av-frame-inner { border-radius: inherit; overflow: hidden; }

      /* === CUSTOM GLOWING & GRADIENT USERNAMES === */
      @keyframes auroraText { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }
      .uname-aurora {
        background: linear-gradient(90deg, #C084FC, #38BDF8, #F472B6, #FBBF24, #C084FC);
        background-size: 250% auto;
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent !important;
        animation: auroraText 4s linear infinite;
        font-weight: 800;
      }
      .uname-glow-purple { color: #E9D5FF !important; text-shadow: 0 0 8px rgba(168,85,247,0.85), 0 0 18px rgba(124,58,237,0.65); }
      .uname-glow-gold { color: #FDE68A !important; text-shadow: 0 0 8px rgba(245,158,11,0.85), 0 0 18px rgba(217,119,6,0.65); }
      .uname-glow-crimson { color: #FECDD3 !important; text-shadow: 0 0 8px rgba(244,63,94,0.85), 0 0 18px rgba(225,29,72,0.65); }
      .uname-glow-cyan { color: #CFFAFE !important; text-shadow: 0 0 8px rgba(6,182,212,0.85), 0 0 18px rgba(14,165,233,0.65); }

      /* === GLOSSY ROLE PILL SWEEP & LIQUID XP BAR === */
      @keyframes glossySweep { 0% { transform: translateX(-140%) skewX(-20deg); } 100% { transform: translateX(260%) skewX(-20deg); } }
      .role-pill-gloss { position: relative; overflow: hidden; }
      .role-pill-gloss::after {
        content: ''; position: absolute; top: 0; bottom: 0; width: 40%;
        background: linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent);
        animation: glossySweep 3.4s ease-in-out infinite;
      }
      @keyframes liquidFlow { 0% { background-position: 0% 50%; } 100% { background-position: 200% 50%; } }
      .xp-liquid-bar {
        background-image: linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.35) 50%, rgba(255,255,255,0) 100%);
        background-size: 200% 100%;
        animation: liquidFlow 2.2s linear infinite;
      }



      /* === TACTILE SPRING PRESS, CARD SHEEN & HERO KEN BURNS === */
      .poster-card, .landscape-card, .cat-tile, .action-pill, .ep-btn {
        transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.2s ease, box-shadow 0.22s ease !important;
      }
      .poster-card:active, .landscape-card:active, .cat-tile:active, .action-pill:active, .ep-btn:active {
        transform: scale(0.95) !important;
      }
      .poster-card::after {
        content: ''; position: absolute; inset: 0; pointer-events: none;
        background: linear-gradient(115deg, transparent 35%, rgba(255,255,255,0.12) 50%, transparent 65%);
        transform: translateX(-120%); transition: transform 0.55s ease;
      }
      .poster-card:hover::after { transform: translateX(120%); }



      @keyframes kenBurnsSlow { 0% { transform: scale(1.03); } 100% { transform: scale(1.13); } }
      .hero-ken-burns { animation: kenBurnsSlow 14s ease-in-out infinite alternate; }
      @keyframes staggerRise { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
      .hero-stagger-1 { animation: staggerRise 0.38s ease both; }
      .hero-stagger-2 { animation: staggerRise 0.45s 0.06s ease both; }
      .hero-stagger-3 { animation: staggerRise 0.5s 0.12s ease both; }
      .hero-stagger-4 { animation: staggerRise 0.55s 0.18s ease both; }
      /* === AMBIENT CINEMA GLOW & FLOATING REACTION / CELEBRATION === */
      .ambient-cinema-glow {
        box-shadow: 0 12px 48px -8px rgba(124, 58, 237, 0.42), 0 0 24px rgba(168, 85, 247, 0.22);
      }
      @keyframes emojiBurstUp {
        0% { opacity: 1; transform: translateY(0) scale(0.8); }
        100% { opacity: 0; transform: translateY(-64px) scale(1.45); }
      }
      .floating-burst {
        position: fixed; z-index: 9999; pointer-events: none; font-size: 20px;
        animation: emojiBurstUp 0.95s cubic-bezier(0.16, 1, 0.3, 1) forwards;
      }
      .modal-card, .auth-card {
        transition: transform 0.28s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.22s ease !important;
      }

      /* === BLUR-UP IMAGE TRANSITION === */
      .blur-up-img {
        filter: blur(8px);
        opacity: 0.45;
        transition: filter 0.36s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.36s ease;
      }
      .blur-up-img.is-loaded {
        filter: blur(0);
        opacity: 1;
      }

      /* === ADAPTIVE AMBIENT COLOR GLOW === */
      .ambient-cinema-glow {
        box-shadow: 0 14px 52px -8px rgba(var(--7h-ambient-rgb), 0.48), 0 0 26px rgba(var(--7h-ambient-rgb), 0.22) !important;
        transition: box-shadow 0.55s ease;
      }
      .det-ambient-hero {
        box-shadow: 0 16px 52px -14px rgba(var(--7h-ambient-rgb), 0.38);
        border-color: rgba(var(--7h-ambient-rgb), 0.28) !important;
        transition: box-shadow 0.55s ease, border-color 0.55s ease;
      }

      /* === MOBILE BOTTOM SHEET ENGINE === */
      #7h-sheet-backdrop {
        position: fixed; inset: 0; z-index: 9990;
        background: rgba(5, 4, 10, 0.72); backdrop-filter: blur(6px);
        opacity: 0; pointer-events: none; transition: opacity 0.22s ease;
        display: flex; align-items: flex-end; justify-content: center;
      }
      #7h-sheet-backdrop.open { opacity: 1; pointer-events: auto; }
      #7h-sheet-panel {
        width: 100%; max-width: 520px; max-height: 82vh; overflow-y: auto;
        background: #13111C; border: 1px solid rgba(255,255,255,0.1);
        border-bottom: 0; border-radius: 1.35rem 1.35rem 0 0;
        padding: 10px 18px 24px;
        transform: translateY(100%);
        transition: transform 0.32s cubic-bezier(0.22, 1, 0.36, 1);
        box-shadow: 0 -16px 48px rgba(0,0,0,0.75);
      }
      #7h-sheet-backdrop.open #7h-sheet-panel { transform: translateY(0); }
      @media (min-width: 640px) {
        #7h-sheet-backdrop { align-items: center; padding: 16px; }
        #7h-sheet-panel { border-bottom: 1px solid rgba(255,255,255,0.1); border-radius: 1.25rem; transform: translateY(18px) scale(0.97); }
        #7h-sheet-backdrop.open #7h-sheet-panel { transform: translateY(0) scale(1); }
      }
      @media (max-width: 639px) {
        #auth-modal.open, #install-modal.open { align-items: flex-end !important; padding: 0 !important; }
        #auth-modal .auth-card, #install-modal .modal-card { border-radius: 1.35rem 1.35rem 0 0 !important; width: 100% !important; max-width: 100% !important; }
      }

      /* === FLOATING MINI-PLAYER (IN-APP PiP) === */
      #7h-mini-player {
        position: fixed; right: 14px; bottom: 76px; z-index: 9500;
        width: min(310px, calc(100vw - 28px));
        background: #13111C; border: 1px solid rgba(167, 139, 250, 0.42);
        border-radius: 14px; overflow: hidden;
        box-shadow: 0 18px 46px rgba(0,0,0,0.85), 0 0 24px rgba(var(--7h-ambient-rgb), 0.3);
        animation: staggerRise 0.28s cubic-bezier(0.22, 1, 0.36, 1) both;
      }
      @media (min-width: 1024px) {
        #7h-mini-player { bottom: 20px; right: 20px; width: 340px; }
      }

      /* === QUICK QUEUE (+) BUTTON ON POSTER CARDS === */
      .card-q-btn {
        position: absolute; bottom: 8px; left: 8px; z-index: 6;
        width: 26px; height: 26px; border-radius: 9999px;
        background: rgba(9, 8, 13, 0.82); backdrop-filter: blur(4px);
        border: 1px solid rgba(255,255,255,0.18);
        color: #EEEEEE; font-size: 14px; font-weight: 700; line-height: 1;
        display: inline-flex; align-items: center; justify-content: center;
        transition: transform 0.18s ease, background-color 0.18s ease, border-color 0.18s ease;
      }
      .card-q-btn:hover { background: #7C3AED; border-color: #C4B5FD; transform: scale(1.08); }
      .card-q-btn.is-queued { background: #7C3AED; border-color: #DDD6FE; color: #FFFFFF; }

      /* === CINEMA COLOR GRADING PRESETS (WORKS ON IFRAME & VIDEO) === */
      .watch-aspect.cg-vivid iframe, .watch-aspect.cg-vivid video { filter: saturate(1.28) contrast(1.08); }
      .watch-aspect.cg-hdr iframe, .watch-aspect.cg-hdr video { filter: contrast(1.16) saturate(1.14) brightness(1.04); }
      .watch-aspect.cg-warm iframe, .watch-aspect.cg-warm video { filter: sepia(0.24) saturate(1.08) brightness(0.92); }
      .watch-aspect.cg-bright iframe, .watch-aspect.cg-bright video { filter: brightness(1.24) contrast(1.06); }

      /* === LOW-DATA / BATTERY SAVER MODE === */
      body.low-data-mode *, body.low-data-mode *::before, body.low-data-mode *::after {
        animation: none !important;
        backdrop-filter: none !important;
      }
      body.low-data-mode .banner-sparkle, body.low-data-mode #danmaku-layer { display: none !important; }
      body.low-data-mode .ambient-cinema-glow, body.low-data-mode .det-ambient-hero { box-shadow: none !important; }

      /* === DRAGGABLE MINI-PLAYER HANDLE === */
      #7h-mini-player { touch-action: none; user-select: none; transition: left 0.25s cubic-bezier(0.22,1,0.36,1), top 0.25s cubic-bezier(0.22,1,0.36,1); }
      #7h-mini-player.is-dragging { transition: none !important; opacity: 0.94; transform: scale(1.02); }
      .mini-drag-bar { cursor: grab; }
      .mini-drag-bar:active { cursor: grabbing; }

      /* === COMMAND PALETTE (SPOTLIGHT) === */
      #7h-cmd-backdrop {
        position: fixed; inset: 0; z-index: 9995;
        background: rgba(5, 4, 10, 0.78); backdrop-filter: blur(8px);
        display: flex; align-items: flex-start; justify-content: center;
        padding: 10vh 14px 20px;
        opacity: 0; pointer-events: none; transition: opacity 0.2s ease;
      }
      #7h-cmd-backdrop.open { opacity: 1; pointer-events: auto; }
      #7h-cmd-box {
        width: 100%; max-width: 540px; background: #13111C;
        border: 1px solid rgba(167,139,250,0.32); border-radius: 18px;
        box-shadow: 0 24px 64px rgba(0,0,0,0.85), 0 0 36px rgba(var(--7h-ambient-rgb),0.22);
        overflow: hidden; transform: translateY(-12px) scale(0.97);
        transition: transform 0.24s cubic-bezier(0.22,1,0.36,1);
      }
      #7h-cmd-backdrop.open #7h-cmd-box { transform: translateY(0) scale(1); }

      /* === FLOATING SCROLL-TO-TOP & COMMAND TRIGGER (COLLISION-FREE) === */
      #7h-fab-cluster {
        position: fixed; right: 14px; bottom: calc(78px + env(safe-area-inset-bottom, 0px)); z-index: 8800;
        display: flex; flex-direction: column; gap: 8px;
        transition: opacity 0.2s ease, transform 0.2s ease;
      }
      @media (min-width: 1024px) {
        #7h-fab-cluster { right: 20px; bottom: 20px; }
      }
      body.mini-player-active #7h-fab-cluster, body.watch-mode #7h-fab-cluster {
        opacity: 0; pointer-events: none; transform: translateY(12px);
      }
      .poster-card[role="link"] { cursor: pointer; text-align: left; }
      .poster-card[role="link"]:focus-visible { outline: 2px solid #A78BFA; outline-offset: 2px; }
      .fab-pill {
        width: 40px; height: 40px; border-radius: 9999px;
        background: rgba(19, 17, 28, 0.92); backdrop-filter: blur(8px);
        border: 1px solid rgba(255,255,255,0.14); color: #E9D5FF;
        display: inline-flex; align-items: center; justify-content: center;
        box-shadow: 0 8px 24px rgba(0,0,0,0.55);
        transition: transform 0.2s ease, opacity 0.2s ease, border-color 0.2s ease;
      }
      .fab-pill:hover { border-color: rgba(167,139,250,0.65); transform: translateY(-2px); }
      .fab-pill:active { transform: scale(0.92); }
      #7h-scroll-top-btn.is-hidden { opacity: 0; pointer-events: none; transform: translateY(10px); }

      /* === UNREAD NOTIFICATION DOT === */
      .notif-unread-dot {
        position: absolute; top: 4px; right: 4px; width: 8px; height: 8px;
        border-radius: 9999px; background: #F43F5E;
        box-shadow: 0 0 8px rgba(244, 63, 94, 0.9);
      }

      /* === DOUBLE-TAP SEEK RIPPLE === */
      @keyframes seekFlash { 0% { opacity: 0; transform: scale(0.75); } 25% { opacity: 1; transform: scale(1); } 100% { opacity: 0; transform: scale(1.18); } }
      .seek-ripple-badge {
        position: absolute; top: 50%; transform: translateY(-50%);
        padding: 10px 16px; border-radius: 9999px;
        background: rgba(9, 8, 13, 0.78); border: 1px solid rgba(167,139,250,0.5);
        color: #FFFFFF; font-size: 13px; font-weight: 700; pointer-events: none; z-index: 25;
        animation: seekFlash 0.65s ease forwards;
      }

      /* === 7HEAVENLY IN-PLAYER CC OVERLAY & POPOVER === */
      #custom-sub-overlay {
        position: absolute; left: 3%; right: 3%; z-index: 22;
        pointer-events: none; display: flex; justify-content: center; text-align: center;
        transition: bottom 0.18s ease, top 0.18s ease;
      }
      #custom-sub-overlay.sub-pos-low { bottom: 9%; top: auto; }
      #custom-sub-overlay.sub-pos-mid { bottom: 17%; top: auto; }
      #custom-sub-overlay.sub-pos-top { top: 12%; bottom: auto; }
      .custom-sub-cue {
        display: inline-block; max-width: 92%;
        padding: 3px 10px; border-radius: 7px;
        background: rgba(5, 4, 10, 0.74);
        font-weight: 700; line-height: 1.38;
        text-shadow: 0 2px 5px rgba(0,0,0,0.98), 0 0 2px #000;
        white-space: pre-line; word-break: break-word;
      }
      .custom-sub-cue.sub-sz-sm { font-size: clamp(11px, 2.3vw, 14px); }
      .custom-sub-cue.sub-sz-md { font-size: clamp(13px, 3vw, 18px); }
      .custom-sub-cue.sub-sz-lg { font-size: clamp(16px, 3.8vw, 24px); }
      .custom-sub-cue.sub-col-white { color: #FFFFFF; }
      .custom-sub-cue.sub-col-yellow { color: #FDE047; }
      #watch-player-wrap:fullscreen .custom-sub-cue.sub-sz-sm,
      #watch-player-wrap:-webkit-full-screen .custom-sub-cue.sub-sz-sm { font-size: clamp(15px, 2.1vw, 22px); }
      #watch-player-wrap:fullscreen .custom-sub-cue.sub-sz-md,
      #watch-player-wrap:-webkit-full-screen .custom-sub-cue.sub-sz-md { font-size: clamp(19px, 2.8vw, 30px); }
      #watch-player-wrap:fullscreen .custom-sub-cue.sub-sz-lg,
      #watch-player-wrap:-webkit-full-screen .custom-sub-cue.sub-sz-lg { font-size: clamp(24px, 3.6vw, 38px); }

      /* Floating CC Pill directly on video screen */
      #player-cc-btn {
        position: absolute; top: 10px; right: 10px; z-index: 26;
        display: inline-flex; align-items: center; gap: 5px;
        height: 28px; padding: 0 10px; border-radius: 999px;
        background: rgba(11, 10, 15, 0.62); backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px);
        border: 1px solid rgba(255, 255, 255, 0.18);
        color: #EEEEEE; font-family: 'JetBrains Mono', monospace; font-size: 11px; font-weight: 700;
        cursor: pointer; opacity: 0.68; transition: opacity 0.2s ease, background-color 0.2s ease, border-color 0.2s ease;
      }
      #player-cc-btn:hover, #player-cc-btn:active, #player-cc-btn.is-open { opacity: 1; background: rgba(19, 17, 28, 0.92); border-color: rgba(167, 139, 250, 0.7); }
      #player-cc-btn.is-active .cc-dot { background: #34D399; box-shadow: 0 0 6px #34D399; }
      #player-cc-btn .cc-dot { width: 6px; height: 6px; border-radius: 999px; background: #726C85; flex-shrink: 0; }

      /* Compact Glass CC Popover right inside video screen */
      #player-cc-pop {
        position: absolute; top: 44px; right: 10px; z-index: 28;
        width: min(248px, calc(100% - 20px));
        max-height: calc(100% - 56px);
        display: flex; flex-direction: column;
        background: rgba(15, 13, 24, 0.94); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
        border: 1px solid rgba(167, 139, 250, 0.38); border-radius: 12px;
        box-shadow: 0 14px 36px rgba(0,0,0,0.8);
        overflow: hidden;
      }
      #player-cc-pop.hidden { display: none; }
      #player-cc-list { overflow-y: auto; max-height: 150px; padding: 4px; }
      .cc-opt-btn {
        width: 100%; text-align: left; padding: 6px 9px; border-radius: 8px;
        font-size: 11px; font-weight: 500; color: #D6D1E5;
        display: flex; align-items: center; justify-content: space-between; gap: 6px;
        background: transparent; border: none; cursor: pointer;
      }
      .cc-opt-btn:hover { background: rgba(255,255,255,0.08); color: #FFFFFF; }
      .cc-opt-btn.is-picked { background: rgba(124, 58, 237, 0.34); color: #FFFFFF; font-weight: 700; }
      .cc-mini-btn {
        min-height: 24px; padding: 0 7px; border-radius: 6px;
        background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.12);
        color: #EEEEEE; font-family: 'JetBrains Mono', monospace; font-size: 10px; font-weight: 600;
        cursor: pointer;
      }
      .cc-mini-btn:hover { background: rgba(124, 58, 237, 0.45); border-color: rgba(196,181,253,0.45); }
      .cc-mini-btn.is-on { background: rgba(16, 185, 129, 0.25); border-color: rgba(52, 211, 153, 0.55); color: #A7F3D0; }
      .cc-cue-snap {
        width: 100%; text-align: left; padding: 5px 7px; border-radius: 6px;
        background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.08);
        color: #E2DCF2; font-size: 10px; line-height: 1.3; cursor: pointer;
        display: flex; align-items: baseline; gap: 6px;
      }
      .cc-cue-snap:hover { background: rgba(124, 58, 237, 0.35); border-color: rgba(196,181,253,0.45); color: #fff; }
      .cc-cue-snap.is-now { border-color: rgba(52, 211, 153, 0.55); background: rgba(16, 185, 129, 0.16); }

      /* === 7HEAVENLY STEPPED TROPHY PODIUM (TODAY · MINGGUAN · BULANAN) === */
      #home-top-exp-card.top-exp-panel, .top-exp-panel {
        padding: clamp(0.95rem, 3vw, 1.35rem) !important;
        background: radial-gradient(ellipse 70% 55% at 50% 0%, rgba(124, 58, 237, 0.16), transparent 72%), linear-gradient(160deg, #1b152a, #110d1b 65%) !important;
        border: 1px solid rgba(189, 160, 237, 0.22) !important;
        position: relative;
        overflow: hidden;
      }
      .top-exp-head {
        display: flex; align-items: center; justify-content: space-between;
        gap: 0.65rem; flex-wrap: wrap; margin-bottom: 0.85rem;
      }
      .top-exp-tabs {
        display: inline-flex; align-items: center; gap: 3px;
        padding: 3px; border-radius: 999px;
        background: rgba(9, 8, 13, 0.78);
        border: 1px solid rgba(255, 255, 255, 0.09);
      }
      .top-exp-tab {
        min-height: 28px; padding: 0 11px; border-radius: 999px;
        font-size: 11px; font-weight: 600; color: #A6A0B8;
        background: transparent; border: none; cursor: pointer;
        transition: all 0.2s cubic-bezier(0.22, 1, 0.36, 1);
      }
      .top-exp-tab:hover { color: #FFFFFF; }
      .top-exp-tab[aria-selected="true"] {
        background: linear-gradient(135deg, #7C3AED, #6D28D9);
        color: #FFFFFF;
        box-shadow: 0 4px 14px -2px rgba(124, 58, 237, 0.7);
      }
      .podium-stage {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        grid-template-areas: 'second first third';
        gap: clamp(0.45rem, 2.2vw, 0.9rem);
        align-items: end;
        padding-top: 0.85rem;
      }
      .podium-col {
        display: flex; flex-direction: column; align-items: center;
        min-width: 0; position: relative;
      }
      .podium-col[data-rank="1"] { grid-area: first; z-index: 2; }
      .podium-col[data-rank="2"] { grid-area: second; }
      .podium-col[data-rank="3"] { grid-area: third; }

      .podium-actor {
        display: flex; flex-direction: column; align-items: center;
        text-align: center; gap: 0.3rem; width: 100%;
        margin-bottom: 0.55rem; position: relative;
      }
      .podium-crown {
        font-size: 18px; line-height: 1; margin-bottom: -2px;
        filter: drop-shadow(0 2px 8px rgba(251, 191, 36, 0.75));
        animation: podiumFloat 2.8s ease-in-out infinite;
      }
      @keyframes podiumFloat { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-4px); } }

      .podium-av-ring {
        position: relative; padding: 2.5px; border-radius: 9999px;
        display: inline-flex; align-items: center; justify-content: center;
      }
      .podium-col[data-rank="1"] .podium-av-ring {
        background: linear-gradient(135deg, #FEF08A, #F59E0B, #D97706);
        box-shadow: 0 0 22px rgba(245, 158, 11, 0.45);
      }
      .podium-col[data-rank="2"] .podium-av-ring {
        background: linear-gradient(135deg, #F1F5F9, #94A3B8, #64748B);
        box-shadow: 0 0 14px rgba(148, 163, 184, 0.3);
      }
      .podium-col[data-rank="3"] .podium-av-ring {
        background: linear-gradient(135deg, #FDBA74, #C2410C, #9A3412);
        box-shadow: 0 0 14px rgba(234, 88, 12, 0.28);
      }
      .podium-av-core {
        border-radius: 9999px; overflow: hidden;
        background: #231838; color: #FFFFFF; font-weight: 800;
        display: grid; place-items: center;
        border: 2px solid #130F1E;
      }
      .podium-col[data-rank="1"] .podium-av-core { width: clamp(46px, 12vw, 62px); height: clamp(46px, 12vw, 62px); font-size: 0.95rem; }
      .podium-col[data-rank="2"] .podium-av-core { width: clamp(40px, 10vw, 52px); height: clamp(40px, 10vw, 52px); font-size: 0.85rem; }
      .podium-col[data-rank="3"] .podium-av-core { width: clamp(38px, 9.5vw, 48px); height: clamp(38px, 9.5vw, 48px); font-size: 0.8rem; }
      .podium-av-core img { width: 100%; height: 100%; object-fit: cover; }

      .podium-rank-dot {
        position: absolute; bottom: -4px; left: 50%; transform: translateX(-50%);
        min-width: 18px; height: 18px; padding: 0 4px; border-radius: 999px;
        font-family: 'JetBrains Mono', monospace; font-size: 9px; font-weight: 800;
        display: inline-flex; align-items: center; justify-content: center;
        border: 1.5px solid #130F1E;
      }
      .podium-col[data-rank="1"] .podium-rank-dot { background: #F59E0B; color: #1A1002; }
      .podium-col[data-rank="2"] .podium-rank-dot { background: #CBD5E1; color: #0F172A; }
      .podium-col[data-rank="3"] .podium-rank-dot { background: #EA580C; color: #FFF7ED; }

      .podium-name {
        font-size: clamp(11px, 2.7vw, 13px); font-weight: 700; color: #FFFFFF;
        max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
        margin-top: 2px;
      }
      .podium-name.is-empty { color: #726C85; font-weight: 500; }

      .podium-xp-pill {
        font-family: 'JetBrains Mono', monospace;
        font-size: clamp(9.5px, 2.3vw, 11px); font-weight: 700;
        padding: 1px 7px; border-radius: 999px;
        background: rgba(255,255,255,0.06);
        border: 1px solid rgba(255,255,255,0.1);
        color: #D7C3FF;
      }
      .podium-col[data-rank="1"] .podium-xp-pill {
        background: rgba(245, 158, 11, 0.16);
        border-color: rgba(251, 191, 36, 0.45);
        color: #FDE68A;
      }

      /* Stepped 3D-feel Pedestals */
      .podium-pedestal {
        width: 100%;
        border-radius: 14px 14px 6px 6px;
        display: flex; flex-direction: column; align-items: center; justify-content: center;
        position: relative; overflow: hidden;
        animation: podiumRise 0.36s cubic-bezier(0.22, 1, 0.36, 1) both;
      }
      @keyframes podiumRise {
        from { opacity: 0.4; transform: translateY(10px) scaleY(0.92); transform-origin: bottom; }
        to { opacity: 1; transform: translateY(0) scaleY(1); transform-origin: bottom; }
      }
      .podium-col[data-rank="1"] .podium-pedestal {
        min-height: clamp(82px, 16vw, 108px);
        background: linear-gradient(180deg, rgba(245, 158, 11, 0.34) 0%, rgba(124, 58, 237, 0.24) 55%, rgba(22, 18, 33, 0.92) 100%);
        border: 1px solid rgba(251, 191, 36, 0.38);
        border-top: 2.5px solid #FDE68A;
        box-shadow: 0 -8px 26px -6px rgba(245, 158, 11, 0.3), inset 0 1px 0 rgba(255,255,255,0.25);
      }
      .podium-col[data-rank="2"] .podium-pedestal {
        min-height: clamp(62px, 12vw, 82px);
        background: linear-gradient(180deg, rgba(148, 163, 184, 0.26) 0%, rgba(88, 66, 130, 0.2) 60%, rgba(22, 18, 33, 0.9) 100%);
        border: 1px solid rgba(203, 213, 225, 0.28);
        border-top: 2px solid #E2E8F0;
        box-shadow: inset 0 1px 0 rgba(255,255,255,0.2);
      }
      .podium-col[data-rank="3"] .podium-pedestal {
        min-height: clamp(46px, 9.5vw, 64px);
        background: linear-gradient(180deg, rgba(234, 88, 12, 0.26) 0%, rgba(76, 46, 86, 0.22) 60%, rgba(22, 18, 33, 0.9) 100%);
        border: 1px solid rgba(251, 146, 60, 0.28);
        border-top: 2px solid #FDBA74;
        box-shadow: inset 0 1px 0 rgba(255,255,255,0.16);
      }
      .podium-num {
        font-family: 'Space Grotesk', Inter, sans-serif;
        font-weight: 900; line-height: 1; letter-spacing: -0.04em;
      }
      .podium-col[data-rank="1"] .podium-num { font-size: clamp(28px, 6.5vw, 40px); color: rgba(254, 240, 138, 0.92); text-shadow: 0 4px 16px rgba(245, 158, 11, 0.45); }
      .podium-col[data-rank="2"] .podium-num { font-size: clamp(22px, 5vw, 32px); color: rgba(226, 232, 240, 0.85); }
      .podium-col[data-rank="3"] .podium-num { font-size: clamp(19px, 4.4vw, 26px); color: rgba(253, 186, 116, 0.85); }
      .podium-sub-tag {
        font-family: 'JetBrains Mono', monospace;
        font-size: 9px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase;
        opacity: 0.72; margin-top: 2px;
      }
      .top-exp-foot {
        margin-top: 0.85rem; padding-top: 0.65rem;
        border-top: 1px solid rgba(255,255,255,0.08);
        display: flex; align-items: center; justify-content: space-between; gap: 0.5rem; flex-wrap: wrap;
        font-size: 11px; color: #A6A0B8;
      }
      @media (prefers-reduced-motion: reduce) {
        .podium-crown, .podium-pedestal { animation: none !important; }
      }
    `;
    document.head.appendChild(st);
  })();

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
          queue: getWatchQueue(),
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
      ...(keepCustom ? existing : {}),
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
      if (fbAuth?.currentUser?.uid !== fbUser.uid || getSession()?.uid !== fbUser.uid) return getSession();
      if (snap && snap.exists) {
        const d = snap.data() || {};
        if (d.profile) saveJSON(KEYS.session, { ...immediate, ...d.profile, uid: fbUser.uid });
        if (d.stats) saveJSON(KEYS.stats, d.stats);
        if (Array.isArray(d.favorites)) saveJSON(KEYS.favorites, d.favorites);
        if (Array.isArray(d.history)) saveJSON(KEYS.history, d.history);
        if (Array.isArray(d.playlists)) saveJSON(KEYS.playlists, d.playlists);
        if (Array.isArray(d.queue)) saveJSON(KEYS.queue, d.queue);
        renderTopProfile();
      } else {
        syncUserToCloud();
      }
    } catch {}
    return getSession();
  }

  // ==================== 1. HYBRID STREAMING LAYER (SUPABASE FILM + LIVE DONGHUA/ANIME + CUSTOM SUBTITLE ENGINE) ====================
  const SUPABASE_CONFIG = {
    url: 'https://onjjjqsogptcshmteany.supabase.co',
    anonKey: 'sb_publishable_va1HINtVwGTVKI1vJ5M7Eg_KA2l8eEP',
    table: 'catalog',
    timeoutMs: 18000,
  };

  // Backend Proxy Cloudflare Workers (isi baseUrl dengan URL worker kamu agar semua user otomatis bebas iklan)
  const PROXY_CONFIG = {
    baseUrl: 'https://heavenly.clawzee7.workers.dev/',
    timeoutMs: 12000,
  };

  function getProxyBaseUrl() {
    const raw = (PROXY_CONFIG.baseUrl || loadJSON('7h_v3_proxy_url', '') || '').trim();
    return raw ? raw.replace(/\/+$/, '') : '';
  }

  function wrapStreamWithProxy(url, referer = '') {
    const base = getProxyBaseUrl();
    const clean = String(url || '').trim();
    if (!base || !clean || clean.startsWith(base)) return clean;
    const qs = new URLSearchParams();
    qs.set('url', clean);
    if (referer) qs.set('referer', referer);
    return `${base}/proxy?${qs.toString()}`;
  }

  async function resolveStreamViaProxy({ imdb = '', kind = 'movie', season = 1, episode = 1, embed = '' } = {}) {
    const base = getProxyBaseUrl();
    if (!base) return null;
    const qs = new URLSearchParams();
    if (imdb) qs.set('imdb', imdb);
    qs.set('type', kind === 'tv' ? 'tv' : 'movie');
    if (kind === 'tv') {
      qs.set('season', String(season));
      qs.set('episode', String(episode));
    }
    if (embed) qs.set('embed', embed);
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), PROXY_CONFIG.timeoutMs);
    try {
      const res = await fetch(`${base}/resolve?${qs.toString()}`, { signal: ctrl.signal, headers: { Accept: 'application/json' } });
      if (!res.ok) return null;
      const j = await res.json();
      if (j && j.ok && j.proxiedUrl) return j;
      return null;
    } catch {
      return null;
    } finally {
      clearTimeout(t);
    }
  }

  // Live API untuk Donghua (Odysee, Rumble, Dailymotion, OK.ru) & Anime (AnimeIndo)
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

  // Katalog Film & Series tetap dari Supabase public.catalog
  const MOVIE_API_CONFIG = {
    baseUrl: 'https://onjjjqsogptcshmteany.supabase.co',
    endpoints: {
      movies: (page = 1) => `/sb/movie/latest?page=${page}`,
      trendingMovies: (page = 1) => `/sb/movie/trending?page=${page}`,
      popularMovies: (page = 1) => `/sb/movie/popular?page=${page}`,
      tv: (page = 1) => `/sb/tv/popular?page=${page}`,
      trendingTv: (page = 1) => `/sb/tv/trending?page=${page}`,
      topRatedTv: (page = 1) => `/sb/tv/top_rated?page=${page}`,
      genres: (type = 'movie') => `/sb/genre?type=${encodeURIComponent(type)}`,
      byGenre: (id, type = 'movie', page = 1) => `/sb/genre?type=${encodeURIComponent(type)}&id=${encodeURIComponent(id)}&page=${page}`,
      search: (q, type = 'multi', page = 1) => `/sb/search?q=${encodeURIComponent(q)}&type=${encodeURIComponent(type)}&page=${page}`,
      detail: (kind, id) => `/sb/detail?id=${encodeURIComponent(id)}&type=${encodeURIComponent(kind === 'tv' ? 'tv' : 'movie')}`,
      season: (id, season = 1) => `/sb/season?id=${encodeURIComponent(id)}&season=${encodeURIComponent(season)}`,
      playerUrl: (id, kind = 'movie', season = 1, episode = 1, server = 1) => {
        const cleanId = String(id || '').replace(/^imdb:/i, '').trim();
        const ttMatch = cleanId.match(/tt\d+/i);
        const targetId = ttMatch ? ttMatch[0] : encodeURIComponent(cleanId);
        if (kind === 'tv') {
          return `https://embed.vidsrc.pk/tv/${targetId}/${season}/${episode}`;
        }
        return `https://embed.vidsrc.pk/movies/${targetId}`;
      },
    },
  };

  function isSupabaseConfigured() {
    return (
      Boolean(SUPABASE_CONFIG.url) &&
      !SUPABASE_CONFIG.url.includes('YOUR_PROJECT_REF') &&
      Boolean(SUPABASE_CONFIG.anonKey) &&
      !SUPABASE_CONFIG.anonKey.includes('YOUR_SUPABASE_ANON_KEY')
    );
  }

  function normalizeCatalogRow(row) {
    if (!row || typeof row !== 'object') return null;
    const rawType = String(row.media_type || row.mediaType || row.kind || '').toLowerCase().trim();
    let kind = 'movie';
    if (rawType === 'donghua') kind = 'donghua';
    else if (rawType === 'anime') kind = 'anime';
    else if (rawType === 'series' || rawType === 'tv') kind = 'tv';
    else kind = 'movie';

    const rowKey = String(row.source_key || row.sourceKey || row.id || row.external_id || row.externalId || row.title || '').trim();
    const title = String(row.title || 'Untitled').trim();
    const poster = String(row.poster_url || row.poster || '').trim();
    const streamUrl = String(row.stream_url || row.streamUrl || '').trim();
    const ratingNum = Number(row.rating);
    const cleanRating = Number.isFinite(ratingNum) && ratingNum > 0 ? Number(ratingNum.toFixed(1)) : 0;
    const yearNum = row.release_year ? String(row.release_year) : (row.year ? String(row.year) : '');
    const genreStr = String(row.genre || '').trim();
    const genresArr = Array.isArray(row.genres)
      ? row.genres.map((g) => (typeof g === 'string' ? g : g?.name || '')).filter(Boolean)
      : genreStr.split(',').map((s) => s.trim()).filter(Boolean);
    const syn = String(row.synopsis || row.overview || '').trim();

    return {
      id: row.id ?? rowKey,
      key: rowKey,
      query: rowKey,
      sourceKey: rowKey,
      externalId: String(row.external_id || row.externalId || rowKey),
      kind,
      type: kind === 'tv' ? 'tv' : (kind === 'movie' ? 'movie' : kind.toUpperCase()),
      mediaType: rawType || kind,
      source: String(row.source || 'supabase'),
      language: String(row.source || 'HD').toUpperCase(),
      title,
      poster,
      backdrop: poster,
      year: yearNum,
      release_date: yearNum,
      released: yearNum,
      genre: genreStr || genresArr.join(', '),
      genres: genresArr.length ? genresArr : [kind === 'donghua' ? 'Donghua' : kind === 'anime' ? 'Anime' : 'Film'],
      rating: cleanRating,
      pop: cleanRating > 0 ? Math.round(cleanRating * 10) : 50,
      status: kind === 'movie' ? 'Completed' : 'Ongoing',
      synopsis: syn,
      overview: syn,
      streamUrl,
      episode: kind === 'movie' ? (yearNum || 'HD') : 'EP 1',
      raw: row.raw || row,
    };
  }

  // ==================== 1B. AUTO SUBTITLE ENGINE (MULTI-SOURCE SUB INDO + AUTO-TRANSLATE ID + SRT/VTT) ====================
  const subTracksCache = new Map();
  const subCuesCache = new Map();
  const imdbLookupCache = new Map();

  function parseTimecodeToSec(tc) {
    const clean = String(tc || '').trim().replace(',', '.');
    const parts = clean.split(':').map((p) => parseFloat(p));
    if (parts.some((n) => !Number.isFinite(n))) return NaN;
    if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
    if (parts.length === 2) return parts[0] * 60 + parts[1];
    return NaN;
  }

  function parseSubtitleText(rawText) {
    const text = String(rawText || '').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n').replace(/\r/g, '\n');
    const blocks = text.split(/\n{2,}/);
    const cues = [];
    for (const block of blocks) {
      const lines = block.split('\n').map((l) => l.trim()).filter(Boolean);
      if (!lines.length) continue;
      const tcIdx = lines.findIndex((l) => l.includes('-->'));
      if (tcIdx === -1) continue;
      const tcLine = lines[tcIdx];
      const m = tcLine.match(/(\d{1,2}:)?\d{1,2}:\d{2}[.,]\d{1,3}\s*-->\s*(\d{1,2}:)?\d{1,2}:\d{2}[.,]\d{1,3}/);
      if (!m) continue;
      const [startStr, endStr] = m[0].split('-->').map((s) => s.trim());
      const start = parseTimecodeToSec(startStr);
      const end = parseTimecodeToSec(endStr);
      if (!Number.isFinite(start) || !Number.isFinite(end) || end <= start) continue;
      const body = lines
        .slice(tcIdx + 1)
        .join('\n')
        .replace(/\{\\[^}]+\}/g, '')
        .replace(/<[^>]+>/g, '')
        .trim();
      if (body) cues.push({ start, end, text: body });
    }
    cues.sort((a, b) => a.start - b.start);
    return cues;
  }

  async function resolveImdbIdByTitle(title, kind = 'movie') {
    const cleanTitle = String(title || '').replace(/\s*\(\d{4}\)\s*$/, '').trim();
    if (!cleanTitle) return '';
    const k = `${kind}:${cleanTitle.toLowerCase()}`;
    if (imdbLookupCache.has(k)) return imdbLookupCache.get(k);

    const mediaType = kind === 'movie' ? 'movie' : 'series';
    const url = `https://v3-cinemeta.strem.io/catalog/${mediaType}/top/search=${encodeURIComponent(cleanTitle)}.json`;
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 5000);
    try {
      const res = await fetch(url, { signal: ctrl.signal });
      if (!res.ok) { imdbLookupCache.set(k, ''); return ''; }
      const json = await res.json();
      const metas = Array.isArray(json?.metas) ? json.metas : [];
      const exact = metas.find((m) => String(m.name || '').toLowerCase() === cleanTitle.toLowerCase()) || metas[0];
      const imdb = String(exact?.imdb_id || exact?.id || '').match(/tt\d+/i)?.[0] || '';
      imdbLookupCache.set(k, imdb);
      return imdb;
    } catch {
      imdbLookupCache.set(k, '');
      return '';
    } finally {
      clearTimeout(t);
    }
  }

  async function fetchSubtitleTracks(imdbId, kind = 'movie', season = 1, episode = 1) {
    const cleanImdb = String(imdbId || '').match(/tt\d+/i)?.[0] || '';
    if (!cleanImdb) return [];
    const cacheKey = `${kind}:${cleanImdb}:${season}:${episode}`;
    if (subTracksCache.has(cacheKey)) return subTracksCache.get(cacheKey);

    const stremPath = kind === 'tv'
      ? `subtitles/series/${cleanImdb}:${season}:${episode}.json`
      : `subtitles/movie/${cleanImdb}.json`;

    const endpoints = [
      `https://opensubtitles-v3.strem.io/${stremPath}`,
      `https://opensubtitlesv3-pro.dexter21767.com/${stremPath}`,
      `https://sub.wyzie.ru/search?id=${cleanImdb}${kind === 'tv' ? `&season=${season}&episode=${episode}` : ''}`,
    ];

    const results = await Promise.allSettled(endpoints.map(async (ep) => {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 6500);
      try {
        const res = await fetch(ep, { signal: ctrl.signal, headers: { Accept: 'application/json' } });
        if (!res.ok) return [];
        const json = await res.json();
        if (Array.isArray(json)) return json;
        if (Array.isArray(json?.subtitles)) return json.subtitles;
        return [];
      } catch {
        return [];
      } finally {
        clearTimeout(timer);
      }
    }));

    const seen = new Set();
    const indList = [];
    const mayList = [];
    const engList = [];

    const scoreSub = (s) => {
      const meta = `${s.release || ''} ${s.filename || ''} ${s.id || ''} ${s.url || ''}`.toLowerCase();
      let sc = 0;
      if (/web[-.]?dl|webrip|nf|amzn|dsnp|hmax|bluray|blu-ray|bdrip|1080p|720p/.test(meta)) sc += 30;
      if (/cam|hdts|telesync|ts\.|dvdscr/.test(meta)) sc -= 40;
      if (s.isHearingImpaired === false) sc += 5;
      if (/\.vtt(\?|$)/i.test(s.url || '')) sc += 4;
      return sc;
    };

    results.forEach((r) => {
      if (r.status !== 'fulfilled' || !Array.isArray(r.value)) return;
      r.value.forEach((s) => {
        const u = String(s?.url || '').trim();
        if (!u || !/^https?:\/\//i.test(u) || seen.has(u)) return;
        seen.add(u);
        const lang = String(s.lang || s.language || s.display || '').toLowerCase().trim();
        const item = { url: u, score: scoreSub(s) };
        if (lang === 'ind' || lang === 'id' || lang.includes('indones')) indList.push(item);
        else if (lang === 'may' || lang === 'msa' || lang === 'ms' || lang.includes('malay')) mayList.push(item);
        else if (lang === 'eng' || lang === 'en' || lang.includes('english')) engList.push(item);
      });
    });

    indList.sort((a, b) => b.score - a.score);
    mayList.sort((a, b) => b.score - a.score);
    engList.sort((a, b) => b.score - a.score);

    const out = [];
    indList.slice(0, 5).forEach((s, i) => out.push({
      id: `ind_${i}`,
      label: indList.length > 1 ? `🇮🇩 Indonesia #${i + 1}` : '🇮🇩 Bahasa Indonesia',
      short: 'ID',
      lang: 'ind',
      url: s.url,
      autoTranslate: false,
    }));

    // Jika Sub Indo asli tidak ditemukan tapi ada English/Melayu -> otomatis sediakan Sub Indo Auto-Terjemah!
    if (!indList.length && (engList.length || mayList.length)) {
      const srcTrack = engList[0] || mayList[0];
      out.push({
        id: 'ind_auto',
        label: '🇮🇩 Indonesia (Auto)',
        short: 'ID',
        lang: 'ind',
        url: srcTrack.url,
        autoTranslate: true,
      });
    } else if (engList.length) {
      // Tetap sediakan opsi cadangan auto-terjemah bila Sub Indo asli kurang cocok timingnya
      out.push({
        id: 'ind_auto_backup',
        label: '🇮🇩 Indonesia (Auto-Terjemah)',
        short: 'ID',
        lang: 'ind',
        url: engList[0].url,
        autoTranslate: true,
      });
    }

    mayList.slice(0, 1).forEach((s) => out.push({
      id: 'may_0',
      label: '🇲🇾 Melayu',
      short: 'MY',
      lang: 'may',
      url: s.url,
      autoTranslate: false,
    }));
    engList.slice(0, 2).forEach((s, i) => out.push({
      id: `eng_${i}`,
      label: i === 0 ? '🇬🇧 English' : `🇬🇧 English #${i + 1}`,
      short: 'EN',
      lang: 'eng',
      url: s.url,
      autoTranslate: false,
    }));

    subTracksCache.set(cacheKey, out);
    return out;
  }

  async function downloadAndParseSubtitle(url) {
    const cleanUrl = String(url || '').trim();
    if (!cleanUrl) return [];
    if (subCuesCache.has(cleanUrl)) return subCuesCache.get(cleanUrl);

    const proxyBase = getProxyBaseUrl();
    const attempts = [
      ...(proxyBase ? [`${proxyBase}/sub?url=${encodeURIComponent(cleanUrl)}`] : []),
      cleanUrl,
      `https://corsproxy.io/?url=${encodeURIComponent(cleanUrl)}`,
      `https://api.allorigins.win/raw?url=${encodeURIComponent(cleanUrl)}`,
      `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(cleanUrl)}`,
    ];

    for (const target of attempts) {
      const ctrl = new AbortController();
      const t = setTimeout(() => ctrl.abort(), 7000);
      try {
        const res = await fetch(target, { signal: ctrl.signal });
        if (!res.ok) continue;
        const txt = await res.text();
        const cues = parseSubtitleText(txt);
        if (cues.length) {
          subCuesCache.set(cleanUrl, cues);
          return cues;
        }
      } catch {} finally {
        clearTimeout(t);
      }
    }
    return [];
  }

  async function translateCueBatchToIndo(cueSlice) {
    if (!Array.isArray(cueSlice) || !cueSlice.length) return;
    const SEP = '\n[[[7H]]]\n';
    const joined = cueSlice.map((c) => c.origText || c.text).join(SEP);
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=id&dt=t&q=${encodeURIComponent(joined)}`;
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 7000);
    try {
      const res = await fetch(url, { signal: ctrl.signal });
      if (!res.ok) return;
      const json = await res.json();
      const fullTranslated = Array.isArray(json?.[0])
        ? json[0].map((part) => (Array.isArray(part) ? part[0] : '')).join('')
        : '';
      if (!fullTranslated) return;
      const parts = fullTranslated.split(/\s*\[\[\[\s*7H\s*\]\]\]\s*/i);
      if (parts.length === cueSlice.length) {
        cueSlice.forEach((c, idx) => {
          const tr = String(parts[idx] || '').trim();
          if (tr) {
            c.text = tr;
            c._translated = true;
          }
        });
      }
    } catch {} finally {
      clearTimeout(t);
    }
  }

  function buildCatalogServers(itemOrRow, opts = {}) {
    const item = itemOrRow && itemOrRow.sourceKey !== undefined ? itemOrRow : normalizeCatalogRow(itemOrRow);
    const primaryUrl = String((item && (item.streamUrl || item.raw?.stream_url)) || '').trim();
    const extId = String((item && (item.externalId || item.raw?.external_id)) || '').trim();
    const sourceKey = String((item && (item.sourceKey || item.raw?.source_key)) || '').trim();
    const kind = (opts && opts.kind) || (item && item.kind) || 'movie';
    const season = Math.max(1, parseInt(opts.season, 10) || 1);
    const episode = Math.max(1, parseInt(opts.episode, 10) || 1);
    const subIndoUrl = String((opts && opts.subIndoUrl) || '').trim();

    const ttMatch = (
      extId.match(/tt\d+/i) ||
      sourceKey.match(/tt\d+/i) ||
      primaryUrl.match(/tt\d+/i) ||
      String(opts.id || '').match(/tt\d+/i) ||
      []
    );
    const imdbId = ttMatch[0] || '';
    const malMatch = (sourceKey.match(/(?:donghua_mal|mal):(\d+)/i) || primaryUrl.match(/mal(\d+)/i) || []);
    const malId = malMatch[1] || (/^\d+$/.test(extId) && (kind === 'anime' || kind === 'donghua') ? extId : '');

    const servers = [];
    const seenUrls = new Set();
    const addSrv = (name, url, srvKind = 'iframe') => {
      const clean = String(url || '').trim();
      if (!clean || seenUrls.has(clean)) return;
      seenUrls.add(clean);
      servers.push({ name, url: clean, kind: srvKind, subtitle: subIndoUrl });
    };

    const isDirectHls = /\.m3u8(\?|$)/i.test(primaryUrl);
    const isDirectMp4 = /\.(mp4|webm|mkv)(\?|$)/i.test(primaryUrl);
    const isDeadEmbed = /(?:vidsrc\.cc|vidsrcme\.ru|xxiku\.com)\b/i.test(primaryUrl);

    // 1. Direct video (.mp4 / .m3u8) di Supabase selalu jadi prioritas utama
    if (primaryUrl && (isDirectHls || isDirectMp4)) {
      addSrv('Direct HD · Bebas Iklan', wrapStreamWithProxy(primaryUrl), isDirectHls ? 'hls' : 'mp4');
    } else if (primaryUrl && !isDeadEmbed && !/vidsrc\.pk/i.test(primaryUrl)) {
      addSrv('Server Supabase', primaryUrl, 'iframe');
    }

    // 1B. Jika Cloudflare Worker Proxy aktif -> tambahkan Direct Proxy HD bebas iklan di urutan teratas
    if (getProxyBaseUrl() && imdbId && !(primaryUrl && (isDirectHls || isDirectMp4))) {
      servers.unshift({
        name: '⚡ Proxy HD · Bebas Iklan',
        url: `${getProxyBaseUrl()}/resolve`,
        kind: 'proxy-resolve',
        imdb: imdbId,
        mediaKind: kind === 'tv' ? 'tv' : 'movie',
        season,
        episode,
        subtitle: subIndoUrl,
      });
    }

    const encSub = subIndoUrl ? encodeURIComponent(subIndoUrl) : '';
    const multiSubQs = encSub ? `&sub_url=${encSub}&sub_label=Indonesia` : '';
    const vidsrcSubQs = encSub ? `?ds_lang=id&sub_url=${encSub}` : '?ds_lang=id';

    // 2. Server Film & Series aktif — Prioritas Auto-Sync Subtitle (PLAYER_EVENT) + VidSrc.pk HD
    if (kind === 'tv') {
      if (imdbId) {
        addSrv('Server 1 · VidFast ⚡ Auto-Sync', `https://vidfast.pro/tv/${imdbId}/${season}/${episode}?autoPlay=false`);
        addSrv('Server 2 · VidSrc.party ⚡ Auto-Sync', `https://www.vidsrc.party/embed/tv/${imdbId}/${season}/${episode}`);
        addSrv('Server 3 · VidSrc.pk HD', `https://embed.vidsrc.pk/tv/${imdbId}/${season}/${episode}`);
        addSrv('Server 4 · VidSrc.mov HD', `https://vidsrc.mov/embed/tv/${imdbId}/${season}/${episode}`);
        addSrv('Server 5 · AutoEmbed HD', `https://player.autoembed.cc/embed/tv/${imdbId}/${season}/${episode}`);
        addSrv('Server 6 · SuperEmbed VIP', `https://multiembed.mov/directstream.php?video_id=${imdbId}&s=${season}&e=${episode}${multiSubQs}`);
      } else if (/^\d+$/.test(extId)) {
        addSrv('Server 1 · VidFast ⚡ Auto-Sync', `https://vidfast.pro/tv/${extId}/${season}/${episode}?autoPlay=false`);
        addSrv('Server 2 · VidSrc.party ⚡ Auto-Sync', `https://www.vidsrc.party/embed/tv/${extId}/${season}/${episode}`);
        addSrv('Server 3 · VidSrc.pk HD', `https://embed.vidsrc.pk/tv/${extId}/${season}/${episode}`);
        addSrv('Server 4 · AutoEmbed HD', `https://player.autoembed.cc/embed/tv/${extId}/${season}/${episode}`);
      }
    } else {
      if (imdbId) {
        addSrv('Server 1 · VidFast ⚡ Auto-Sync', `https://vidfast.pro/movie/${imdbId}?autoPlay=false`);
        addSrv('Server 2 · VidSrc.party ⚡ Auto-Sync', `https://www.vidsrc.party/embed/movie/${imdbId}`);
        addSrv('Server 3 · VidSrc.pk HD', `https://embed.vidsrc.pk/movies/${imdbId}`);
        addSrv('Server 4 · VidSrc.mov HD', `https://vidsrc.mov/embed/movie/${imdbId}`);
        addSrv('Server 5 · AutoEmbed HD', `https://player.autoembed.cc/embed/movie/${imdbId}`);
        addSrv('Server 6 · SuperEmbed VIP', `https://multiembed.mov/directstream.php?video_id=${imdbId}${multiSubQs}`);
      } else if (/^\d+$/.test(extId)) {
        addSrv('Server 1 · VidFast ⚡ Auto-Sync', `https://vidfast.pro/movie/${extId}?autoPlay=false`);
        addSrv('Server 2 · VidSrc.party ⚡ Auto-Sync', `https://www.vidsrc.party/embed/movie/${extId}`);
        addSrv('Server 3 · VidSrc.pk HD', `https://embed.vidsrc.pk/movies/${extId}`);
        addSrv('Server 4 · AutoEmbed HD', `https://player.autoembed.cc/embed/movie/${extId}`);
      }
      if (malId) {
        addSrv('VidSrc Anime Backup', `https://www.vidsrc.party/embed/tv/${malId}/1/${episode}`);
      }
    }

    return servers;
  }

  function buildXyureiServers(opts = {}) {
    return buildCatalogServers(opts, opts);
  }

  const MOVIE_GENRES = [
    { id: 0, name: 'Semua' },
    { id: 1, name: 'Action' },
    { id: 2, name: 'Adventure' },
    { id: 3, name: 'Animation' },
    { id: 4, name: 'Comedy' },
    { id: 5, name: 'Crime' },
    { id: 6, name: 'Drama' },
    { id: 7, name: 'Family' },
    { id: 8, name: 'Fantasy' },
    { id: 9, name: 'Horror' },
    { id: 10, name: 'Mystery' },
    { id: 11, name: 'Romance' },
    { id: 12, name: 'Sci-Fi' },
    { id: 13, name: 'Thriller' },
    { id: 14, name: 'War' },
    { id: 15, name: 'History' },
  ];

  // Kurasi Anime & Donghua populer untuk Home, Katalog Anime, Ongoing/Completed & Genre
  const CURATED_ANIME_DONGHUA = [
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

  const ALL_GENRES = ['Action', 'Adventure', 'Fantasy', 'Cultivation', 'Drama', 'Sci-Fi', 'Animation', 'Comedy', 'Horror', 'Thriller', 'Romance', 'War', 'History'];
  let CATALOG_INDEX = [...CURATED_ANIME_DONGHUA];
  const catalogByKeyMap = new Map();
  const apiCache = new Map();
  const SWR_KEY = '7h_v3_swr_cache';

  function rememberCatalogRows(rows) {
    if (!Array.isArray(rows)) return;
    rows.forEach((it) => {
      if (!it || typeof it !== 'object') return;
      if (it.key) catalogByKeyMap.set(String(it.key), it);
      if (it.id !== undefined && it.id !== null) catalogByKeyMap.set(String(it.id), it);
      if (it.externalId) catalogByKeyMap.set(String(it.externalId), it);
      if (it.title) catalogByKeyMap.set(String(it.title).toLowerCase(), it);
    });
  }

  function readSwrCache(cacheKey) {
    try {
      const store = JSON.parse(localStorage.getItem(SWR_KEY) || '{}');
      return store[cacheKey] || null;
    } catch { return null; }
  }

  function writeSwrCache(cacheKey, data) {
    try {
      const store = JSON.parse(localStorage.getItem(SWR_KEY) || '{}');
      store[cacheKey] = { ts: Date.now(), data };
      const keys = Object.keys(store);
      if (keys.length > 35) {
        keys.sort((a, b) => (store[a]?.ts || 0) - (store[b]?.ts || 0));
        keys.slice(0, keys.length - 35).forEach((k) => delete store[k]);
      }
      localStorage.setItem(SWR_KEY, JSON.stringify(store));
    } catch {}
  }

  async function fetchJsonWithTimeout(url, timeoutMs, errLabel) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), timeoutMs);
    try {
      const res = await fetch(url, { signal: ctrl.signal });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      if (json && json.status === false) throw new Error(json.message || errLabel);
      return (json && typeof json.result === 'object' && json.result !== null) ? json.result : json;
    } finally {
      clearTimeout(timer);
    }
  }

  async function supabaseSelect({
    mediaType = null,
    search = '',
    genre = '',
    orderBy = 'id.desc',
    limit = 30,
    offset = 0,
    cacheKey = '',
    swr = true,
    force = false,
  } = {}) {
    const key = cacheKey || `sb:${Array.isArray(mediaType) ? mediaType.join(',') : (mediaType || 'all')}:${search}:${genre}:${orderBy}:${limit}:${offset}`;
    if (!force && apiCache.has(key)) return apiCache.get(key);

    const swrEntry = !force && swr ? readSwrCache(key) : null;
    if (swrEntry && Array.isArray(swrEntry.data) && swrEntry.data.length) {
      const normalizedCached = swrEntry.data.map(normalizeCatalogRow).filter(Boolean);
      apiCache.set(key, normalizedCached);
      rememberCatalogRows(normalizedCached);
      return normalizedCached;
    }

    if (!isSupabaseConfigured()) {
      throw new Error('Supabase belum dikonfigurasi');
    }

    const params = new URLSearchParams();
    params.set('select', 'id,source_key,external_id,media_type,source,title,release_year,genre,rating,synopsis,poster_url,stream_url');
    if (mediaType) {
      if (Array.isArray(mediaType)) {
        params.set('media_type', `in.(${mediaType.join(',')})`);
      } else {
        params.set('media_type', `eq.${mediaType}`);
      }
    }
    if (search && String(search).trim()) {
      const cleanQ = String(search).trim().replace(/[,()*]/g, ' ');
      params.set('title', `ilike.*${cleanQ}*`);
    }
    if (genre && String(genre).trim() && String(genre).toLowerCase() !== 'semua') {
      const cleanG = String(genre).trim().replace(/[,()*]/g, ' ');
      params.set('genre', `ilike.*${cleanG}*`);
    }
    if (orderBy) params.set('order', orderBy);
    params.set('limit', String(Math.max(1, Math.min(200, Number(limit) || 30))));
    params.set('offset', String(Math.max(0, Number(offset) || 0)));

    const url = `${SUPABASE_CONFIG.url.replace(/\/+$/, '')}/rest/v1/${SUPABASE_CONFIG.table}?${params.toString()}`;
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), SUPABASE_CONFIG.timeoutMs);

    try {
      const res = await fetch(url, {
        method: 'GET',
        signal: ctrl.signal,
        headers: {
          apikey: SUPABASE_CONFIG.anonKey,
          Authorization: `Bearer ${SUPABASE_CONFIG.anonKey}`,
          Accept: 'application/json',
        },
      });
      if (!res.ok) {
        const errTxt = await res.text().catch(() => '');
        throw new Error(`Supabase HTTP ${res.status}${errTxt ? `: ${errTxt.slice(0, 120)}` : ''}`);
      }
      const rawRows = await res.json();
      const normalized = (Array.isArray(rawRows) ? rawRows : []).map(normalizeCatalogRow).filter(Boolean);
      apiCache.set(key, normalized);
      rememberCatalogRows(normalized);
      if (swr && normalized.length) writeSwrCache(key, normalized);
      return normalized;
    } finally {
      clearTimeout(timer);
    }
  }

  async function fetchCatalogItemByKey(kind, key) {
    const cleanKey = String(key || '').trim();
    if (!cleanKey) return null;

    if (catalogByKeyMap.has(cleanKey)) return catalogByKeyMap.get(cleanKey);
    if (catalogByKeyMap.has(cleanKey.toLowerCase())) return catalogByKeyMap.get(cleanKey.toLowerCase());

    const cacheHit = [...apiCache.values()].flat().find(
      (it) => it && typeof it === 'object' && (
        String(it.key) === cleanKey ||
        String(it.sourceKey) === cleanKey ||
        String(it.id) === cleanKey ||
        String(it.externalId) === cleanKey ||
        String(it.title || '').toLowerCase() === cleanKey.toLowerCase()
      )
    );
    if (cacheHit) {
      rememberCatalogRows([cacheHit]);
      return cacheHit;
    }

    const baseRest = `${SUPABASE_CONFIG.url.replace(/\/+$/, '')}/rest/v1/${SUPABASE_CONFIG.table}`;
    const headers = {
      apikey: SUPABASE_CONFIG.anonKey,
      Authorization: `Bearer ${SUPABASE_CONFIG.anonKey}`,
      Accept: 'application/json',
    };
    const selectCols = 'id,source_key,external_id,media_type,source,title,release_year,genre,rating,synopsis,poster_url,stream_url';

    async function queryOne(col, opVal) {
      const p = new URLSearchParams();
      p.set('select', selectCols);
      p.set(col, opVal);
      p.set('limit', '1');
      const r = await fetch(`${baseRest}?${p.toString()}`, { headers });
      if (!r.ok) return null;
      const arr = await r.json().catch(() => []);
      return Array.isArray(arr) && arr.length ? normalizeCatalogRow(arr[0]) : null;
    }

    let found = null;
    if (/^\d+$/.test(cleanKey)) {
      found = await queryOne('id', `eq.${cleanKey}`);
      if (!found) found = await queryOne('external_id', `eq.${cleanKey}`);
    } else if (/^(?:imdb:|mal:|donghua_mal:)/i.test(cleanKey)) {
      found = await queryOne('source_key', `eq.${cleanKey}`);
      if (!found) {
        const stripped = cleanKey.replace(/^(?:imdb:|mal:|donghua_mal:)/i, '');
        if (stripped) found = await queryOne('external_id', `eq.${stripped}`);
      }
    } else if (/^tt\d+$/i.test(cleanKey)) {
      found = await queryOne('external_id', `eq.${cleanKey}`);
      if (!found) found = await queryOne('source_key', `eq.imdb:${cleanKey}`);
    } else {
      found = await queryOne('source_key', `eq.${cleanKey}`);
      if (!found) found = await queryOne('title', `ilike.*${cleanKey.replace(/[,()*]/g, ' ')}*`);
    }

    if (found) {
      rememberCatalogRows([found]);
      return found;
    }
    return null;
  }

  async function hydrateCatalogIndexFromSupabase(force = false) {
    const merged = [...CURATED_ANIME_DONGHUA];
    if (!isSupabaseConfigured()) {
      CATALOG_INDEX = merged;
      return CATALOG_INDEX;
    }
    try {
      const topRows = await supabaseSelect({ orderBy: 'rating.desc.nullslast,id.desc', limit: 24, cacheKey: 'idx_top_all', force }).catch(() => []);
      const seen = new Set(merged.map((x) => String(x.title || '').toLowerCase()));
      topRows.forEach((it) => {
        const sig = String(it.title || '').toLowerCase();
        if (sig && !seen.has(sig)) {
          seen.add(sig);
          merged.push(it);
        }
      });
      CATALOG_INDEX = merged;
      rememberCatalogRows(topRows);
      return CATALOG_INDEX;
    } catch {
      CATALOG_INDEX = merged;
      return CATALOG_INDEX;
    }
  }

  function buildDefaultEpisodesForItem(item) {
    if (!item || item.kind === 'movie') {
      return [{ key: '1:1', season: 1, number: 1, id: String(item?.key || item?.id || '1'), episode: 'Full Movie' }];
    }
    return Array.from({ length: 12 }).map((_, idx) => ({
      key: `1:${idx + 1}`,
      season: 1,
      number: idx + 1,
      id: `${item.key || item.id}:ep:${idx + 1}`,
      episode: `EP ${idx + 1}`,
    }));
  }

  // Live Donghua (Odysee/Rumble/Dailymotion) & AnimeIndo API dengan fallback Supabase aman
  async function apiGet(path, opts = {}) {
    const cacheKey = `liveapi:${path}`;
    if (apiCache.has(cacheKey) && !opts.force) return apiCache.get(cacheKey);
    const swrEntry = opts.swr ? readSwrCache(cacheKey) : null;
    if (swrEntry && !opts.force) {
      apiCache.set(cacheKey, swrEntry.data);
      if (Date.now() - swrEntry.ts > 60000) {
        fetchJsonWithTimeout(`${API_CONFIG.baseUrl}${path}`, API_CONFIG.timeoutMs, 'API error')
          .then((fresh) => {
            apiCache.set(cacheKey, fresh);
            writeSwrCache(cacheKey, fresh);
            if (typeof opts.onFresh === 'function') opts.onFresh(fresh);
          })
          .catch(() => {});
      }
      return swrEntry.data;
    }

    try {
      const data = await fetchJsonWithTimeout(`${API_CONFIG.baseUrl}${path}`, API_CONFIG.timeoutMs, 'API error');
      apiCache.set(cacheKey, data);
      if (opts.swr) writeSwrCache(cacheKey, data);
      return data;
    } catch (liveErr) {
      // Graceful fallback ke Supabase hanya jika endpoint live gagal
      const pStr = String(path || '');
      const qMatch = pStr.match(/[?&]q=([^&]+)/);
      const idMatch = pStr.match(/[?&]id=([^&]+)/);
      const searchQ = qMatch ? decodeURIComponent(qMatch[1]) : '';
      const itemId = idMatch ? decodeURIComponent(idMatch[1]) : searchQ;
      if (pStr.includes('/detail') && itemId) {
        const item = await fetchCatalogItemByKey(pStr.includes('/donghua') ? 'donghua' : 'anime', itemId).catch(() => null);
        if (item) return { ...item, episodes: buildDefaultEpisodesForItem(item) };
      }
      if (pStr.includes('/stream') && itemId) {
        const item = await fetchCatalogItemByKey(pStr.includes('/donghua') ? 'donghua' : 'anime', itemId).catch(() => null);
        if (item) {
          const srvs = buildCatalogServers(item, { episode: 1 });
          return { ...item, anime: item.title, servers: srvs, streams: srvs };
        }
      }
      if (pStr.includes('/latest') || pStr.includes('/search')) {
        const sbRows = await supabaseSelect({
          mediaType: pStr.includes('/donghua') ? 'donghua' : (pStr.includes('/animeindo') ? 'anime' : null),
          search: searchQ,
          limit: 20,
        }).catch(() => []);
        if (sbRows.length) return { results: sbRows };
      }
      throw liveErr;
    }
  }

  async function movieGet(path, opts = {}) {
    const pStr = String(path || '');
    const qMatch = pStr.match(/[?&]q=([^&]+)/);
    const searchQ = qMatch ? decodeURIComponent(qMatch[1]) : '';
    const idMatch = pStr.match(/[?&]id=([^&]+)/);
    const genreMatch = pStr.match(/[?&]id=(\d+)/);
    const pageMatch = pStr.match(/[?&]page=(\d+)/);
    const pageNum = Math.max(1, parseInt(pageMatch?.[1] || '1', 10) || 1);
    const perPage = 20;
    const offset = (pageNum - 1) * perPage;

    if (pStr.includes('/detail') && idMatch) {
      const item = await fetchCatalogItemByKey('movie', decodeURIComponent(idMatch[1]));
      if (item) return item;
      return { id: idMatch[1], key: idMatch[1], title: 'Catalog Item', poster: '', overview: '', synopsis: '' };
    }

    let genreName = '';
    if (pStr.includes('/genre') && genreMatch) {
      const gid = parseInt(genreMatch[1], 10) || 0;
      const gObj = MOVIE_GENRES.find((g) => g.id === gid);
      if (gObj && gObj.id > 0) genreName = gObj.name;
    }

    const isTv = /[?&]type=tv\b/i.test(pStr) || pStr.includes('/tv/');
    const isMulti = /[?&]type=multi\b/i.test(pStr);
    const rows = await supabaseSelect({
      mediaType: isMulti ? null : (isTv ? ['series', 'tv'] : 'movie'),
      search: searchQ,
      genre: genreName,
      orderBy: pStr.includes('latest') || pStr.includes('now_playing') ? 'id.desc' : 'rating.desc.nullslast,id.desc',
      limit: perPage,
      offset,
      force: Boolean(opts.force),
    });
    return { results: rows };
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
    serverPrefs: '7h_v3_server_prefs',
    reactions: '7h_v3_reactions',
    streak: '7h_v3_streak',
    searchHist: '7h_v3_search_hist',
    theme: '7h_v3_theme',
    pollVote: '7h_v3_poll_vote',
    queue: '7h_v3_queue',
    lowData: '7h_v3_low_data',
    colorGrade: '7h_v3_color_grade',
    lastRoute: '7h_v3_last_route',
  };

  function loadJSON(key, fb) {
    try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fb; }
    catch { return fb; }
  }
  function saveJSON(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
  }

  function getSession() {
    const session = loadJSON(KEYS.session, null);
    if (!session || !Object.prototype.hasOwnProperty.call(session, 'pass')) return session;
    const { pass, ...profile } = session;
    saveJSON(KEYS.session, profile);
    return profile;
  }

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

  const AVATAR_FRAMES = [
    { id: 'none', name: 'Polos', cls: '', minLv: 1 },
    { id: 'vortex', name: 'Royal Vortex', cls: 'av-frame-wrap av-frame-vortex', minLv: 1 },
    { id: 'neon', name: 'Cyber Pulse', cls: 'av-frame-wrap av-frame-neon', minLv: 1 },
    { id: 'sakura', name: 'Sakura Bloom', cls: 'av-frame-wrap av-frame-sakura', minLv: 2 },
    { id: 'cyber', name: 'Emerald Matrix', cls: 'av-frame-wrap av-frame-cyber', minLv: 3 },
    { id: 'flame', name: 'Sovereign Flame', cls: 'av-frame-wrap av-frame-flame', minLv: 4 },
  ];

  const NAME_STYLES = [
    { id: 'default', name: 'Standar', cls: 'text-white' },
    { id: 'aurora', name: 'Aurora Shimmer', cls: 'uname-aurora' },
    { id: 'purple', name: 'Royal Glow', cls: 'uname-glow-purple' },
    { id: 'gold', name: 'Sovereign Gold', cls: 'uname-glow-gold' },
    { id: 'crimson', name: 'Crimson Neon', cls: 'uname-glow-crimson' },
    { id: 'cyan', name: 'Cyan Electric', cls: 'uname-glow-cyan' },
  ];

  const WARDROBE = {
    avatarFrame: { none: 'Tanpa bingkai', eclipse: 'Halo Gerhana', jade: 'Lingkar Giok', astral: 'Mahkota Astral', ember: 'Bara Senja' },
    profileTitle: { none: 'Tanpa gelar', wanderer: 'Pengembara Langit Ketujuh', curator: 'Kurator Tengah Malam', stargazer: 'Penjaga Rasi', nightowl: 'Penonton Tengah Malam' },
    bannerStyle: { original: 'Bawaan / galeri', sect: 'Puncak Sekte', tokyo: 'Neo Tokyo', astral: 'Observatorium Astral', ember: 'Langit Senja' },
  };
  function wardrobeChoice(key, value) {
    return Object.hasOwn(WARDROBE[key], value) ? value : Object.keys(WARDROBE[key])[0];
  }
  function getFrameClass(id) {
    const frame = wardrobeChoice('avatarFrame', id);
    return frame === 'none' ? '' : `wardrobe-frame wardrobe-frame--${frame}`;
  }

  function getNameStyleClass(styleId) {
    const s = NAME_STYLES.find((x) => x.id === styleId);
    return s ? s.cls : 'text-white';
  }

  function spawnFloatingBurst(x, y, symbols = ['✨', '⚡', '🔥']) {
    for (let i = 0; i < 6; i++) {
      const el = document.createElement('span');
      el.className = 'floating-burst';
      el.textContent = symbols[i % symbols.length];
      el.style.left = `${Math.max(12, Math.min(window.innerWidth - 32, x + (Math.random() * 54 - 27)))}px`;
      el.style.top = `${Math.max(24, y - 8)}px`;
      el.style.animationDelay = `${i * 0.04}s`;
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 1050);
    }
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
    if (cur.level > prevLv) {
      showToast(`🎉 Naik ke Level ${cur.level} (${cur.tier})!`);
      spawnFloatingBurst(window.innerWidth / 2, 110, ['🎉', '⚡', '👑', '✨']);
    }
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

  function haptic(ms = 10) {
    try { if (navigator && typeof navigator.vibrate === 'function') navigator.vibrate(ms); } catch {}
  }

  function applySavedTheme(themeName = null) {
    const t = themeName || loadJSON(KEYS.theme, 'purple');
    document.body.classList.remove('theme-crimson', 'theme-emerald', 'theme-gold', 'theme-amoled');
    if (t && t !== 'purple') document.body.classList.add(`theme-${t}`);
    saveJSON(KEYS.theme, t);
  }

  function applyLowDataMode(val = null) {
    const on = val !== null ? Boolean(val) : Boolean(loadJSON(KEYS.lowData, false));
    document.body.classList.toggle('low-data-mode', on);
    saveJSON(KEYS.lowData, on);
    return on;
  }

  // === ATOMIC CLOUD SOCIAL SYNC (SUBCOLLECTION COMMENTS & ATOMIC INCREMENT REACTIONS) ===
  function safeDocId(epKey) {
    return String(epKey || 'ep').replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 120);
  }

  async function pullEpisodeSocialFromCloud(epKey, onUpdate) {
    if (!fbDb || !epKey) return;
    const docRef = fbDb.collection('episode_social').doc(safeDocId(epKey));
    try {
      const [metaRes, subRes] = await Promise.allSettled([
        withTimeout(docRef.get(), 3500),
        withTimeout(docRef.collection('comments').orderBy('createdAt', 'desc').limit(50).get(), 3500),
      ]);
      let changed = false;
      const incoming = [];
      if (subRes.status === 'fulfilled' && subRes.value && !subRes.value.empty) {
        subRes.value.forEach((doc) => {
          const item = doc.data();
          if (item && item.id) incoming.push(item);
        });
      }
      if (metaRes.status === 'fulfilled' && metaRes.value && metaRes.value.exists) {
        const d = metaRes.value.data() || {};
        if (Array.isArray(d.comments)) d.comments.forEach((c) => { if (c && c.id) incoming.push(c); });
        if (d.reactions && typeof d.reactions === 'object') {
          const allR = loadJSON(KEYS.reactions, {});
          const cur = allR[epKey] || { fire: 12, cry: 4, mind: 7, laugh: 5, userPick: '' };
          allR[epKey] = {
            fire: Math.max(0, 12 + (Number(d.reactions.fire) || 0)),
            cry: Math.max(0, 4 + (Number(d.reactions.cry) || 0)),
            mind: Math.max(0, 7 + (Number(d.reactions.mind) || 0)),
            laugh: Math.max(0, 5 + (Number(d.reactions.laugh) || 0)),
            userPick: cur.userPick || '',
          };
          saveJSON(KEYS.reactions, allR);
          changed = true;
        }
      }
      if (incoming.length) {
        const allC = loadJSON(KEYS.comments, {});
        const local = Array.isArray(allC[epKey]) ? allC[epKey] : [];
        const map = new Map();
        [...local, ...incoming].forEach((c) => { if (c && c.id) map.set(c.id, { ...(map.get(c.id) || {}), ...c }); });
        allC[epKey] = [...map.values()].sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0)).slice(0, 60);
        saveJSON(KEYS.comments, allC);
        changed = true;
      }
      if (changed && typeof onUpdate === 'function') onUpdate();
    } catch {}
  }

  function pushCommentToCloud(epKey, commentObj) {
    if (!fbDb || !epKey || !commentObj || !commentObj.id) return;
    try {
      const docRef = fbDb.collection('episode_social').doc(safeDocId(epKey));
      docRef.collection('comments').doc(commentObj.id).set(commentObj).catch(() => {});
    } catch {}
  }

  function pushReactionDeltaToCloud(epKey, prevPick, nextPick) {
    if (!fbDb || !epKey || prevPick === nextPick) return;
    const FV = window.firebase?.firestore?.FieldValue;
    if (!FV || typeof FV.increment !== 'function') return;
    const patch = { updatedAt: Date.now() };
    const reactionsPatch = {};
    if (prevPick) reactionsPatch[prevPick] = FV.increment(-1);
    if (nextPick) reactionsPatch[nextPick] = FV.increment(1);
    patch.reactions = reactionsPatch;
    try {
      fbDb.collection('episode_social').doc(safeDocId(epKey)).set(patch, { merge: true }).catch(() => {});
    } catch {}
  }

  // === BACKUP & RESTORE JSON ENGINE ===
  function exportAccountBackupJSON() {
    const payload = {
      app: '7HEAVENLY',
      version: '5.0',
      exportedAt: new Date().toISOString(),
      data: {
        session: getSession(),
        stats: loadJSON(KEYS.stats, null),
        favorites: loadJSON(KEYS.favorites, []),
        history: loadJSON(KEYS.history, []),
        playlists: loadJSON(KEYS.playlists, []),
        queue: loadJSON(KEYS.queue, []),
        watchedEps: loadJSON(KEYS.watchedEps, []),
        streak: loadJSON(KEYS.streak, null),
        theme: loadJSON(KEYS.theme, 'purple'),
      },
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `7heavenly-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    showToast('File backup JSON berhasil diunduh!');
  }

  function importAccountBackupFile(file, onDone) {
    const reader = new FileReader();
    reader.onerror = () => showToast('Gagal membaca file backup.');
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || '{}'));
        const d = parsed && parsed.data ? parsed.data : parsed;
        if (!d || typeof d !== 'object' || Array.isArray(d) || !Object.keys(d).some((key) =>
          ['session', 'stats', 'favorites', 'history', 'playlists', 'queue', 'watchedEps', 'streak', 'theme'].includes(key)
        )) throw new Error('Format JSON tidak valid.');
        if (d.stats != null && (typeof d.stats !== 'object' || Array.isArray(d.stats) ||
          !Number.isFinite(d.stats.xp) || !Number.isFinite(d.stats.epsWatched) || !Array.isArray(d.stats.watchedKeys))) {
          throw new Error('Statistik backup tidak valid.');
        }
        if (d.stats) saveJSON(KEYS.stats, d.stats);
        if (Array.isArray(d.favorites)) saveJSON(KEYS.favorites, d.favorites);
        if (Array.isArray(d.history)) saveJSON(KEYS.history, d.history);
        if (Array.isArray(d.playlists)) saveJSON(KEYS.playlists, d.playlists);
        if (Array.isArray(d.queue)) saveJSON(KEYS.queue, d.queue);
        if (Array.isArray(d.watchedEps)) saveJSON(KEYS.watchedEps, d.watchedEps);
        if (d.streak) saveJSON(KEYS.streak, d.streak);
        if (d.theme) applySavedTheme(d.theme);
        if (d.session && !getSession()) saveJSON(KEYS.session, d.session);
        renderTopProfile();
        syncUserToCloud();
        showToast('Backup akun berhasil dipulihkan!');
        if (typeof onDone === 'function') onDone();
      } catch (err) {
        showToast(err.message || 'Gagal membaca file backup.');
      }
    };
    reader.readAsText(file);
  }

  // === VISUAL VIP MEMBER ID CARD (CANVAS PNG GENERATOR) ===
  function openMemberIdCardSheet(user, st, rk) {
    openBottomSheet({
      title: 'Kartu VIP Member 7HEAVENLY',
      subtitle: 'Unduh gambar PNG siap pamer ke Discord, WA, atau IG',
      html: `
        <div class="space-y-3.5">
          <div class="rounded-xl overflow-hidden border border-white/15 bg-[#09080D]">
            <canvas id="vip-card-canvas" width="900" height="500" class="w-full h-auto block"></canvas>
          </div>
          <div class="flex flex-wrap gap-2">
            <button type="button" id="btn-dl-vip-png" class="btn-primary flex-1 !justify-center !text-xs">⬇ Unduh PNG HD</button>
            <button type="button" id="btn-copy-vip-txt" class="btn-secondary !text-xs">📋 Salin Teks</button>
          </div>
        </div>
      `,
      onMount: (body) => {
        const cv = body.querySelector('#vip-card-canvas');
        if (!cv) return;
        const ctx = cv.getContext('2d');
        const accent = user.accent || '#7C3AED';
        const streak = getDailyStreak();

        const drawCard = (avImg = null) => {
          // Background gradient
          const grad = ctx.createLinearGradient(0, 0, 900, 500);
          grad.addColorStop(0, '#130D24');
          grad.addColorStop(0.55, '#0B0A12');
          grad.addColorStop(1, '#1A1030');
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, 900, 500);

          // Decorative ambient glow circles
          const glow1 = ctx.createRadialGradient(780, 90, 10, 780, 90, 260);
          glow1.addColorStop(0, `${accent}66`);
          glow1.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = glow1;
          ctx.fillRect(0, 0, 900, 500);

          const glow2 = ctx.createRadialGradient(140, 440, 10, 140, 440, 240);
          glow2.addColorStop(0, 'rgba(245, 158, 11, 0.22)');
          glow2.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = glow2;
          ctx.fillRect(0, 0, 900, 500);

          // Outer VIP border
          ctx.strokeStyle = 'rgba(255,255,255,0.14)';
          ctx.lineWidth = 3;
          ctx.strokeRect(20, 20, 860, 460);

          // Header brand
          ctx.fillStyle = '#C4B5FD';
          ctx.font = 'bold 20px monospace';
          ctx.fillText('7HEAVENLY · VIP MEMBER PASS', 52, 68);
          ctx.fillStyle = '#E5C07B';
          ctx.font = 'bold 18px monospace';
          ctx.fillText(`RANK ${rk.grade} · LV.${rk.level}`, 700, 68);

          // Avatar Circle + Frame
          ctx.save();
          ctx.beginPath();
          ctx.arc(130, 196, 68, 0, Math.PI * 2);
          ctx.strokeStyle = accent;
          ctx.lineWidth = 6;
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(130, 196, 62, 0, Math.PI * 2);
          ctx.clip();
          if (avImg) {
            ctx.drawImage(avImg, 68, 134, 124, 124);
          } else {
            ctx.fillStyle = accent;
            ctx.fillRect(68, 134, 124, 124);
            ctx.fillStyle = '#FFFFFF';
            ctx.font = 'bold 44px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText((user.username || '7H').slice(0, 2).toUpperCase(), 130, 212);
            ctx.textAlign = 'left';
          }
          ctx.restore();

          // Username & Title
          ctx.fillStyle = '#FFFFFF';
          ctx.font = 'bold 42px sans-serif';
          ctx.fillText((user.username || 'Member').slice(0, 20), 226, 178);

          ctx.fillStyle = '#C4B5FD';
          ctx.font = 'bold 20px monospace';
          ctx.fillText(`${rk.tier}${user.titleBadge ? ` · [${user.titleBadge}]` : ''}`, 226, 214);

          ctx.fillStyle = '#A6A0B8';
          ctx.font = '18px sans-serif';
          ctx.fillText((user.bio || 'Enter The World Beyond Imagination.').slice(0, 48), 226, 248);

          // XP Bar
          ctx.fillStyle = 'rgba(255,255,255,0.12)';
          ctx.fillRect(52, 294, 796, 14);
          ctx.fillStyle = accent;
          ctx.fillRect(52, 294, Math.max(24, Math.round(796 * (rk.progress / 100))), 14);
          ctx.fillStyle = '#D6D1E5';
          ctx.font = '15px monospace';
          ctx.fillText(`TOTAL XP: ${st.xp || 0}   |   PROGRESS: ${rk.progress}/100 KE LV.${rk.level + 1}`, 52, 332);

          // Stat Boxes
          const statsRow = [
            { lbl: 'EPISODE DITONTON', val: `${st.epsWatched || 0} EP` },
            { lbl: 'DAILY STREAK', val: `${streak.count} HARI` },
            { lbl: 'KOLEKSI FAVORIT', val: `${getFavorites().length} JUDUL` },
            { lbl: 'PLAYLIST', val: `${getPlaylists().length} LIST` },
          ];
          statsRow.forEach((bx, idx) => {
            const x = 52 + idx * 204;
            ctx.fillStyle = 'rgba(255,255,255,0.05)';
            ctx.fillRect(x, 360, 186, 86);
            ctx.strokeStyle = 'rgba(255,255,255,0.1)';
            ctx.lineWidth = 1.5;
            ctx.strokeRect(x, 360, 186, 86);
            ctx.fillStyle = '#A6A0B8';
            ctx.font = 'bold 12px monospace';
            ctx.fillText(bx.lbl, x + 16, 388);
            ctx.fillStyle = idx === 1 ? '#E5C07B' : '#FFFFFF';
            ctx.font = 'bold 26px monospace';
            ctx.fillText(bx.val, x + 16, 426);
          });
        };

        if (user.avatar) {
          const im = new Image();
          im.crossOrigin = 'anonymous';
          im.onload = () => drawCard(im);
          im.onerror = () => drawCard(null);
          im.src = user.avatar;
        } else {
          drawCard(null);
        }

        body.querySelector('#btn-dl-vip-png')?.addEventListener('click', () => {
          haptic(12);
          try {
            const a = document.createElement('a');
            a.download = `7heavenly-vip-${(user.username || 'member').replace(/[^a-z0-9]/gi, '_')}.png`;
            a.href = cv.toDataURL('image/png');
            document.body.appendChild(a);
            a.click();
            a.remove();
            showToast('Kartu VIP PNG berhasil diunduh!');
          } catch {
            showToast('Gagal ekspor PNG. Gunakan screenshot layar.');
          }
        });

        body.querySelector('#btn-copy-vip-txt')?.addEventListener('click', () => {
          const cardTxt = `🪪 7HEAVENLY MEMBER ID
👤 ${user.username}${user.titleBadge ? ` [${user.titleBadge}]` : ''}
⚡ Lv.${rk.level} (${rk.tier}) · ${st.xp} XP
🎬 ${st.epsWatched} Episode · 🔥 Streak ${streak.count} Hari`;
          if (navigator.clipboard) navigator.clipboard.writeText(cardTxt).then(() => showToast('Teks ID Card disalin!')).catch(() => showToast(cardTxt));
          else showToast(cardTxt);
        });
      },
    });
  }

  function getServerPref(kind, seriesKey) {
    const map = loadJSON(KEYS.serverPrefs, {});
    return map[`${kind}:${seriesKey}`] || '';
  }
  function setServerPref(kind, seriesKey, srvName) {
    if (!kind || !seriesKey || !srvName) return;
    const map = loadJSON(KEYS.serverPrefs, {});
    map[`${kind}:${seriesKey}`] = srvName;
    saveJSON(KEYS.serverPrefs, map);
  }

  function getEpReactions(epKey) {
    const all = loadJSON(KEYS.reactions, {});
    return all[epKey] || { fire: 12, cry: 4, mind: 7, laugh: 5, userPick: '' };
  }
  function toggleEpReaction(epKey, type) {
    const all = loadJSON(KEYS.reactions, {});
    const cur = all[epKey] || { fire: 12, cry: 4, mind: 7, laugh: 5, userPick: '' };
    const prevPick = cur.userPick || '';
    if (cur.userPick === type) {
      cur[type] = Math.max(0, (cur[type] || 1) - 1);
      cur.userPick = '';
    } else {
      if (cur.userPick && cur[cur.userPick] > 0) cur[cur.userPick] -= 1;
      cur[type] = (cur[type] || 0) + 1;
      cur.userPick = type;
    }
    all[epKey] = cur;
    saveJSON(KEYS.reactions, all);
    pushReactionDeltaToCloud(epKey, prevPick, cur.userPick);
    return cur;
  }

  function getDailyStreak() {
    return loadJSON(KEYS.streak, { count: 1, lastDay: '', best: 1 });
  }
  function recordDailyStreak() {
    const today = new Date().toISOString().slice(0, 10);
    const s = getDailyStreak();
    if (s.lastDay === today) return s;
    const yest = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    const nextCount = s.lastDay === yest ? (Number(s.count) || 1) + 1 : 1;
    const next = { count: nextCount, lastDay: today, best: Math.max(Number(s.best) || 1, nextCount) };
    saveJSON(KEYS.streak, next);
    return next;
  }

  function getUnlockedBadges() {
    const st = getStats();
    const favs = getFavorites();
    const streak = getDailyStreak();
    const hr = new Date().getHours();
    const badges = [
      { id: 'newcomer', icon: '🌱', title: 'Pendatang Baru', desc: 'Bergabung di 7HEAVENLY', unlocked: true },
      { id: 'marathon', icon: '🔥', title: 'Marathoner', desc: 'Tonton minimal 5 episode', unlocked: (st.epsWatched || 0) >= 5 },
      { id: 'cultivator', icon: '⚡', title: 'Kultivator Sejati', desc: 'Kumpulkan 300+ XP', unlocked: (st.xp || 0) >= 300 },
      { id: 'collector', icon: '🔖', title: 'Kolektor', desc: 'Simpan 3+ judul ke Favorit', unlocked: favs.length >= 3 },
      { id: 'nightowl', icon: '🦉', title: 'Kelelawar Malam', desc: 'Aktif nonton lewat tengah malam', unlocked: hr >= 0 && hr <= 4 || (st.xp || 0) >= 500 },
      { id: 'streaker', icon: '📆', title: 'Setia Harian', desc: 'Streak nonton 2+ hari', unlocked: (streak.best || 1) >= 2 },
    ];
    return badges;
  }

  function getSearchHistory() {
    const arr = loadJSON(KEYS.searchHist, []);
    return Array.isArray(arr) ? arr : [];
  }
  function pushSearchHistory(q) {
    const clean = String(q || '').trim();
    if (!clean) return;
    const next = [clean, ...getSearchHistory().filter((x) => x.toLowerCase() !== clean.toLowerCase())].slice(0, 8);
    saveJSON(KEYS.searchHist, next);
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
  function isSpoilerText(txt) {
    return /\b(spoiler|mati|tewas|dibunuh|ending|khianat|bocoran)\b/i.test(String(txt || ''));
  }

  function addComment(epKey, text, forceSpoiler = false) {
    const user = getSession();
    if (!user) { openAuthModal('login'); return false; }
    const rk = getRank(getStats().xp);
    const all = loadJSON(KEYS.comments, {});
    const list = Array.isArray(all[epKey]) ? all[epKey] : [];
    const newCommentObj = {
      id: `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
      user: user.username,
      avatar: user.avatar || '',
      accent: user.accent || '#7C3AED',
      avatarFrame: user.avatarFrame || 'vortex',
      nameStyle: user.nameStyle || 'default',
      titleBadge: user.titleBadge || '',
      level: rk.level,
      grade: rk.grade,
      ring: rk.ring,
      likes: 0,
      liked: false,
      spoiler: Boolean(forceSpoiler || isSpoilerText(text)),
      text,
      createdAt: Date.now(),
    };
    list.unshift(newCommentObj);
    all[epKey] = list.slice(0, 60);
    saveJSON(KEYS.comments, all);
    pushCommentToCloud(epKey, newCommentObj);
    return newCommentObj;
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
  let sleepTimeout = null;
  let sleepMins = 0;
  let autoNextTimer = null;
  let danmakuBootTimer = null;
  let danmakuLoopTimer = null;
  let subTickTimer = null;
  let subMsgHandler = null;
  let subBlurHandler = null;
  let subDocClickHandler = null;

  function stopSubEngine() {
    if (subTickTimer) { clearInterval(subTickTimer); subTickTimer = null; }
    if (typeof subMsgHandler === 'function') {
      window.removeEventListener('message', subMsgHandler);
      subMsgHandler = null;
    }
    if (typeof subBlurHandler === 'function') {
      window.removeEventListener('blur', subBlurHandler);
      subBlurHandler = null;
    }
    if (typeof subDocClickHandler === 'function') {
      document.removeEventListener('click', subDocClickHandler);
      subDocClickHandler = null;
    }
  }

  function stopWatchTimer() {
    if (watchTimer) { clearInterval(watchTimer); watchTimer = null; }
  }

  function stopSleepTimer() {
    if (sleepTimeout) { clearTimeout(sleepTimeout); sleepTimeout = null; }
    sleepMins = 0;
  }

  function stopAutoNextTimer() {
    if (autoNextTimer) { clearInterval(autoNextTimer); autoNextTimer = null; }
  }

  function stopDanmakuBoot() {
    if (danmakuBootTimer) { clearTimeout(danmakuBootTimer); danmakuBootTimer = null; }
    if (danmakuLoopTimer) { clearInterval(danmakuLoopTimer); danmakuLoopTimer = null; }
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

  // === WATCH QUEUE (ANTREAN TONTONAN) ===
  function getWatchQueue() {
    const q = loadJSON(KEYS.queue, []);
    return Array.isArray(q) ? q : [];
  }
  function isInWatchQueue(kind, key) {
    return getWatchQueue().some((x) => String(x.kind) === String(kind) && String(x.key) === String(key));
  }
  function toggleWatchQueue(item) {
    let list = getWatchQueue();
    const exists = list.some((x) => String(x.kind) === String(item.kind) && String(x.key) === String(item.key));
    if (exists) {
      list = list.filter((x) => !(String(x.kind) === String(item.kind) && String(x.key) === String(item.key)));
      saveJSON(KEYS.queue, list);
      syncUserToCloud();
      showToast('Dihapus dari Antrean.');
      return false;
    }
    list.push({ ...item, queuedAt: Date.now() });
    saveJSON(KEYS.queue, list.slice(-40));
    syncUserToCloud();
    showToast(`Ditambahkan ke Antrean (${list.length})`);
    return true;
  }
  function removeWatchQueueItem(kind, key) {
    const next = getWatchQueue().filter((x) => !(String(x.kind) === String(kind) && String(x.key) === String(key)));
    saveJSON(KEYS.queue, next);
    syncUserToCloud();
  }

  // === ADAPTIVE AMBIENT COLOR EXTRACTOR ===
  function hashTitleToAmbientRGB(seed) {
    const palette = [
      '124, 58, 237',  // Royal Violet
      '217, 70, 239',  // Fuchsia Neon
      '14, 165, 233',  // Ocean Cyan
      '239, 68, 68',   // Crimson Cinema
      '245, 158, 11',  // Warm Amber
      '16, 185, 129',  // Emerald Glow
      '99, 102, 241',  // Indigo Aura
    ];
    let h = 0;
    const str = String(seed || '7HEAVENLY');
    for (let i = 0; i < str.length; i++) h = ((h << 5) - h + str.charCodeAt(i)) | 0;
    return palette[Math.abs(h) % palette.length];
  }

  function applyAmbientColorFromPoster(imgUrl, seedTitle = '') {
    const fallbackRgb = hashTitleToAmbientRGB(seedTitle || imgUrl);
    document.documentElement.style.setProperty('--7h-ambient-rgb', fallbackRgb);
    if (!imgUrl || String(imgUrl).startsWith('data:')) return;
    try {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        try {
          const cv = document.createElement('canvas');
          cv.width = 10;
          cv.height = 10;
          const ctx = cv.getContext('2d', { willReadFrequently: true });
          ctx.drawImage(img, 0, 0, 10, 10);
          const data = ctx.getImageData(0, 0, 10, 10).data;
          let r = 0, g = 0, b = 0, count = 0;
          for (let i = 0; i < data.length; i += 4) {
            const lum = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
            if (lum > 35 && lum < 225) {
              r += data[i]; g += data[i + 1]; b += data[i + 2]; count++;
            }
          }
          if (count > 0) {
            const ar = Math.min(240, Math.round(r / count * 1.15));
            const ag = Math.min(240, Math.round(g / count * 1.15));
            const ab = Math.min(240, Math.round(b / count * 1.15));
            document.documentElement.style.setProperty('--7h-ambient-rgb', `${ar}, ${ag}, ${ab}`);
          }
        } catch {}
      };
      img.src = imgUrl;
    } catch {}
  }

  // === MOBILE BOTTOM SHEET ENGINE ===
  function closeBottomSheet() {
    const bd = document.getElementById('7h-sheet-backdrop');
    if (bd) bd.classList.remove('open');
  }

  function openBottomSheet({ title = '', subtitle = '', html = '', onMount = null }) {
    let bd = document.getElementById('7h-sheet-backdrop');
    if (!bd) {
      bd = document.createElement('div');
      bd.id = '7h-sheet-backdrop';
      bd.innerHTML = `<div id="7h-sheet-panel" role="dialog" aria-modal="true"></div>`;
      bd.addEventListener('click', (e) => { if (e.target === bd) closeBottomSheet(); });
      document.body.appendChild(bd);
    }
    const panel = document.getElementById('7h-sheet-panel');
    panel.innerHTML = `
      <div id="7h-sheet-handle" class="w-10 h-1 rounded-full bg-white/20 mx-auto mb-3 cursor-grab"></div>
      <div class="flex items-start justify-between gap-3 mb-3.5">
        <div class="min-w-0">
          <h3 class="text-base font-bold text-white truncate">${esc(title)}</h3>
          ${subtitle ? `<p class="text-xs text-[#A6A0B8] mt-0.5 truncate">${esc(subtitle)}</p>` : ''}
        </div>
        <button type="button" id="7h-sheet-close" aria-label="Tutup" class="w-8 h-8 rounded-full bg-white/5 hover:bg-white/15 flex items-center justify-center text-[#A6A0B8] hover:text-white shrink-0">✕</button>
      </div>
      <div id="7h-sheet-body">${html}</div>
    `;
    document.getElementById('7h-sheet-close').addEventListener('click', closeBottomSheet);

    // Touch swipe-down to dismiss
    let sy = 0;
    const handle = document.getElementById('7h-sheet-handle');
    panel.ontouchstart = (e) => { if (panel.scrollTop <= 0) sy = e.touches[0].clientY; else sy = 0; };
    panel.ontouchend = (e) => {
      if (sy && e.changedTouches[0].clientY - sy > 70) closeBottomSheet();
      sy = 0;
    };
    if (handle) handle.onclick = closeBottomSheet;

    requestAnimationFrame(() => bd.classList.add('open'));
    icons();
    if (typeof onMount === 'function') onMount(document.getElementById('7h-sheet-body'));
  }

  function openQueueSheet() {
    const q = getWatchQueue();
    openBottomSheet({
      title: `Antrean Tontonan (${q.length})`,
      subtitle: 'Tonton berurutan atau kelola daftar antrean kamu',
      html: q.length ? `
        <div class="space-y-2 max-h-[55vh] overflow-y-auto pr-0.5">
          ${q.map((item, i) => `
            <div class="p-2.5 rounded-xl bg-[#09080D] border border-white/10 flex items-center justify-between gap-3">
              <button type="button" data-qplay-idx="${i}" class="flex items-center gap-3 min-w-0 flex-1 text-left">
                <img src="${esc(getPosterSrc(item.poster, item.title))}" alt="" referrerpolicy="no-referrer" class="w-10 h-14 rounded-md object-cover bg-[#1B1728] shrink-0" />
                <div class="min-w-0">
                  <div class="text-xs font-bold text-white truncate">${esc(item.title)}</div>
                  <div class="text-[10px] font-mono-code text-purple-300 uppercase mt-0.5">#${i + 1} · ${esc(item.kind)}</div>
                </div>
              </button>
              <button type="button" data-qdel-k="${esc(item.kind)}" data-qdel-id="${esc(item.key)}" aria-label="Hapus" class="w-8 h-8 rounded-lg bg-white/5 hover:bg-rose-500/20 text-[#A6A0B8] hover:text-rose-300 flex items-center justify-center shrink-0">✕</button>
            </div>
          `).join('')}
        </div>
        <div class="pt-3 flex justify-between items-center border-t border-white/10 mt-3">
          <button type="button" id="q-clear-all" class="text-xs text-rose-400 hover:text-rose-300">Kosongkan Antrean</button>
          <button type="button" id="q-play-first" class="btn-primary !min-h-[36px] !py-1 !px-4 !text-xs">▶ Putar #1</button>
        </div>
      ` : `<div class="p-5 text-center text-xs text-[#A6A0B8] rounded-xl bg-[#09080D] border border-white/10">Antrean kosong. Klik ikon <strong class="text-white">+</strong> pada poster mana pun untuk menambahkan ke antrean.</div>`,
      onMount: (body) => {
        const launchItem = (it) => {
          closeBottomSheet();
          if (it.kind === 'anime-query') openAnimeByQuery(it.key);
          else openDetail(it.kind, it.key, it.title);
        };
        body.querySelectorAll('[data-qplay-idx]').forEach((b) => {
          b.addEventListener('click', () => {
            const it = q[parseInt(b.dataset.qplayIdx, 10)];
            if (it) launchItem(it);
          });
        });
        body.querySelectorAll('[data-qdel-k]').forEach((b) => {
          b.addEventListener('click', () => {
            removeWatchQueueItem(b.dataset.qdelK, b.dataset.qdelId);
            openQueueSheet();
          });
        });
        body.querySelector('#q-clear-all')?.addEventListener('click', () => {
          saveJSON(KEYS.queue, []);
          syncUserToCloud();
          showToast('Antrean dikosongkan.');
          closeBottomSheet();
        });
        body.querySelector('#q-play-first')?.addEventListener('click', () => {
          if (q[0]) launchItem(q[0]);
        });
      },
    });
  }

  // === FLOATING MINI-PLAYER (IN-APP PiP) ===
  let miniPlayerState = null;

  function closeMiniPlayer() {
    const el = document.getElementById('7h-mini-player');
    if (el) el.remove();
    document.body.classList.remove('mini-player-active');
    miniPlayerState = null;
  }

  function launchMiniPlayer(watchSnap, srv) {
    if (!watchSnap || !srv || !srv.url) {
      showToast('Stream belum siap untuk mode Mini-Player.');
      return;
    }
    haptic(12);
    closeMiniPlayer();
    miniPlayerState = { watchSnap: { ...watchSnap }, srv: { ...srv } };
    const box = document.createElement('div');
    box.id = '7h-mini-player';
    box.innerHTML = `
      <div id="mini-drag-bar" class="mini-drag-bar px-3 py-1.5 bg-[#1B1728] border-b border-white/10 flex items-center justify-between gap-2">
        <span class="text-[10px] font-mono-code text-purple-300 truncate">⠿ GESER MINI-PLAYER</span>
        <div class="flex items-center gap-1.5 shrink-0">
          <button type="button" id="mini-expand-btn" title="Kembali ke layar penuh" class="px-2 py-0.5 rounded bg-[#6D28D9] hover:bg-[#7C3AED] text-[10px] font-semibold text-white">Buka</button>
          <button type="button" id="mini-close-btn" aria-label="Tutup mini player" class="w-5 h-5 rounded bg-white/10 hover:bg-rose-500/30 text-[10px] text-white flex items-center justify-center">✕</button>
        </div>
      </div>
      <div class="aspect-video w-full bg-black relative">
        <iframe src="${esc(srv.url)}" title="${esc(watchSnap.seriesTitle)}" class="w-full h-full border-0" allow="autoplay; fullscreen; picture-in-picture; encrypted-media" allowfullscreen referrerpolicy="no-referrer"></iframe>
      </div>
      <div class="px-3 py-2 bg-[#13111C] flex items-center justify-between gap-2">
        <div class="text-xs font-bold text-white truncate">${esc(watchSnap.seriesTitle)}</div>
        <div class="text-[10px] font-mono-code text-purple-300 shrink-0">${esc(watchSnap.epLabel || 'Mini')}</div>
      </div>
    `;
    document.body.appendChild(box);
    document.body.classList.add('mini-player-active');

    // Drag & Snap-to-Corner Physics
    const handle = document.getElementById('mini-drag-bar');
    let dragging = false, startX = 0, startY = 0, origLeft = 0, origTop = 0;
    const onStart = (cx, cy) => {
      const rect = box.getBoundingClientRect();
      dragging = true;
      startX = cx; startY = cy;
      origLeft = rect.left; origTop = rect.top;
      box.style.right = 'auto';
      box.style.bottom = 'auto';
      box.style.left = `${origLeft}px`;
      box.style.top = `${origTop}px`;
      box.classList.add('is-dragging');
    };
    const onMove = (cx, cy) => {
      if (!dragging) return;
      const nx = Math.max(8, Math.min(window.innerWidth - box.offsetWidth - 8, origLeft + (cx - startX)));
      const ny = Math.max(56, Math.min(window.innerHeight - box.offsetHeight - 16, origTop + (cy - startY)));
      box.style.left = `${nx}px`;
      box.style.top = `${ny}px`;
    };
    const onEnd = () => {
      if (!dragging) return;
      dragging = false;
      box.classList.remove('is-dragging');
      const rect = box.getBoundingClientRect();
      const snapLeft = rect.left + rect.width / 2 < window.innerWidth / 2 ? 12 : window.innerWidth - rect.width - 12;
      box.style.left = `${Math.max(8, snapLeft)}px`;
    };

    handle.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button')) return;
      handle.setPointerCapture(e.pointerId);
      onStart(e.clientX, e.clientY);
    });
    handle.addEventListener('pointermove', (e) => onMove(e.clientX, e.clientY));
    handle.addEventListener('pointerup', onEnd);
    handle.addEventListener('pointercancel', onEnd);

    document.getElementById('mini-expand-btn').addEventListener('click', () => {
      const snap = miniPlayerState?.watchSnap;
      closeMiniPlayer();
      if (snap) openWatch(snap);
    });
    document.getElementById('mini-close-btn').addEventListener('click', closeMiniPlayer);
    showToast('Mini-Player aktif! Seret bar atas untuk pindah posisi.');
    navigate('home');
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
    const directIdx = servers.findIndex((s) => s.kind === 'hls' || s.kind === 'mp4' || s.kind === 'proxy-resolve');
    if (directIdx >= 0) return directIdx;
    const odyRumbleIdx = servers.findIndex((s) => /odysee|rumble|dailymotion|indo|sub/i.test(s.name || ''));
    if (odyRumbleIdx >= 0) return odyRumbleIdx;
    return 0;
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
    const queued = isInWatchQueue(kind, key);
    return `
      <article role="link" tabindex="0" data-card-kind="${esc(kind)}" data-card-key="${esc(key)}" data-card-title="${esc(title)}" class="poster-card reveal-item relative">
        <div class="aspect-[2/3] w-full bg-[#1B1728] relative overflow-hidden">
          <img src="${esc(src)}" data-poster-key="${esc(title.toLowerCase())}" alt="${esc(title)}" loading="lazy" referrerpolicy="no-referrer" class="poster-img blur-up-img" onload="this.classList.add('is-loaded')" onerror="this.classList.add('is-loaded');window.rescuePoster(this,'${escAttr(title)}')" />
          ${badgeLeft ? `<span class="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/80 border border-white/10 font-mono-code text-[10px] font-medium text-[#EEEEEE]">${esc(badgeLeft)}</span>` : ''}
          ${badgeRight ? `<span class="absolute top-2 right-2 px-1.5 py-0.5 rounded bg-[#6D28D9]/90 font-mono-code text-[9px] font-semibold text-white uppercase">${esc(badgeRight)}</span>` : ''}
          <button type="button" aria-label="Tambah ke Antrean" title="Tambah ke Antrean" data-q-add-k="${esc(kind)}" data-q-add-id="${esc(key)}" data-q-add-t="${esc(title)}" data-q-add-p="${esc(poster || '')}" class="card-q-btn ${queued ? 'is-queued' : ''}">${queued ? '✓' : '+'}</button>
        </div>
        <div class="p-2.5 sm:p-3 flex-1 flex flex-col justify-between gap-1.5">
          <h3 class="text-xs sm:text-sm font-semibold text-[#EEEEEE] line-clamp-2 leading-snug">${esc(title)}</h3>
          <div class="flex items-center justify-between gap-2 font-mono-code text-[10px] text-[#A6A0B8]">
            <span class="truncate">${esc(meta)}</span>
            ${rating ? `<span class="text-[#E5C07B] shrink-0">★ ${esc(rating)}</span>` : ''}
          </div>
        </div>
      </article>
    `;
  }

  function wireCards(container) {
    container.querySelectorAll('img.blur-up-img').forEach((im) => {
      if (im.complete) im.classList.add('is-loaded');
    });
    container.querySelectorAll('[data-q-add-k]').forEach((qbtn) => {
      qbtn.addEventListener('click', (e) => {
        e.stopPropagation();
        e.preventDefault();
        const added = toggleWatchQueue({
          kind: qbtn.dataset.qAddK,
          key: qbtn.dataset.qAddId,
          title: qbtn.dataset.qAddT,
          poster: qbtn.dataset.qAddP || '',
        });
        qbtn.classList.toggle('is-queued', added);
        qbtn.textContent = added ? '✓' : '+';
        const qCountBadge = document.getElementById('home-queue-count');
        if (qCountBadge) qCountBadge.textContent = getWatchQueue().length ? `(${getWatchQueue().length})` : '';
      });
    });
    container.querySelectorAll('[data-card-kind]').forEach((card) => {
      const openCard = () => {
        const img = card.querySelector('img');
        if (img && !reducedMotion) {
          document.querySelectorAll('.vt-shared-poster').forEach((el) => { el.style.viewTransitionName = ''; el.classList.remove('vt-shared-poster'); });
          img.style.viewTransitionName = 'active-poster-hero';
          img.classList.add('vt-shared-poster');
        }
        const kind = card.dataset.cardKind;
        const key = card.dataset.cardKey;
        const title = card.dataset.cardTitle;
        if (kind === 'anime-query') openAnimeByQuery(key);
        else openDetail(kind, key, title);
      };
      card.addEventListener('click', (e) => {
        if (e.target.closest('.card-q-btn')) return;
        openCard();
      });
      card.addEventListener('keydown', (e) => {
        if (e.target.closest('.card-q-btn')) return;
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openCard();
        }
      });
    });
  }

  // ==================== 5. STATE & ROUTING ====================
  const state = {
    route: 'home',
    expPeriod: 'today',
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
    stopSleepTimer();
    stopAutoNextTimer();
    stopDanmakuBoot();
    stopSubEngine();
    stopRoomListener();
    destroyHls();
    closeBottomSheet();
    if (route === 'watch') closeMiniPlayer();
    document.body.classList.toggle('watch-mode', route === 'watch');
    state.route = route;
    if (route !== 'detail' && route !== 'watch') document.documentElement.style.setProperty('--7h-ambient-rgb', '124, 58, 237');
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
      else if (route === 'settings') renderSettingsPage();
      else if (route === 'profile') renderProfilePage();
      else if (route === 'detail') renderDetailPage();
      else if (route === 'watch') renderWatchPage();
    });
  }

  // ==================== 6. HOME PAGE ====================
  function renderMobilePortraitCard({ kind, key, title, poster, year = '', genre = '', rating = '' }, widthCls = 'w-[138px] sm:w-auto') {
    const src = getPosterSrc(poster, title);
    const queued = isInWatchQueue(kind, key);
    return `
      <article role="link" tabindex="0" data-card-kind="${esc(kind)}" data-card-key="${esc(key)}" data-card-title="${esc(title)}" class="poster-card reveal-item relative shrink-0 ${widthCls}">
        <div class="aspect-[3/4] w-full bg-[#1B1728] relative overflow-hidden">
          <img src="${esc(src)}" data-poster-key="${esc(title.toLowerCase())}" alt="${esc(title)}" loading="lazy" referrerpolicy="no-referrer" class="poster-img blur-up-img" onload="this.classList.add('is-loaded')" onerror="this.classList.add('is-loaded');window.rescuePoster(this,'${escAttr(title)}')" />
          <div class="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/85 to-transparent"></div>
          <button type="button" aria-label="Tambah ke Antrean" title="Tambah ke Antrean" data-q-add-k="${esc(kind)}" data-q-add-id="${esc(key)}" data-q-add-t="${esc(title)}" data-q-add-p="${esc(poster || '')}" class="card-q-btn ${queued ? 'is-queued' : ''}">${queued ? '✓' : '+'}</button>
          ${rating ? `<span class="absolute bottom-2 right-2 px-1.5 py-0.5 rounded-md bg-black/75 border border-white/10 font-mono-code text-[10px] font-semibold text-white flex items-center gap-1"><span class="text-[#A78BFA]">★</span>${esc(rating)}</span>` : ''}
        </div>
        <div class="p-2.5 space-y-0.5">
          <h3 class="text-xs sm:text-sm font-semibold text-white line-clamp-1">${esc(title)}</h3>
          <div class="text-[10px] text-[#A6A0B8] truncate"><span class="text-[#8B5CF6]">•</span> ${esc(year)}${genre ? ` • ${esc(genre)}` : ''}</div>
        </div>
      </article>
    `;
  }

  function renderHome() {
    const root = document.getElementById('app-content');

    root.innerHTML = `
      <div class="space-y-7">
        <section id="home-top-exp-card" class="panel-box top-exp-panel" aria-labelledby="top-exp-heading"></section>
        <section id="hero-banner" class="-mx-4 sm:mx-0 sm:rounded-2xl overflow-hidden bg-[#14111D] min-h-[270px] sm:min-h-[370px] relative flex items-end border-b sm:border border-white/10">
          <div class="w-full h-[270px] sm:h-[370px] skeleton"></div>
        </section>

        <section class="grid grid-cols-4 sm:grid-cols-8 gap-2">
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

        <section class="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
          <button type="button" id="btn-open-queue-home" class="filter-pill !rounded-full !text-xs shrink-0 border-purple-400/40 bg-[#6D28D9]/20 text-purple-100">📋 Antrean <span id="home-queue-count">${getWatchQueue().length ? `(${getWatchQueue().length})` : ''}</span></button>
          <button type="button" data-mood-g="War" class="filter-pill !rounded-full !text-xs shrink-0">⚔️ Perang</button>
          <button type="button" data-mood-g="Fantasy" class="filter-pill !rounded-full !text-xs shrink-0">🐉 Fantasi</button>
          <button type="button" data-mood-g="Action" class="filter-pill !rounded-full !text-xs shrink-0">🔥 Aksi</button>
          <button type="button" data-mood-g="Drama" class="filter-pill !rounded-full !text-xs shrink-0">😭 Drama</button>
          <button type="button" data-mood-g="Adventure" class="filter-pill !rounded-full !text-xs shrink-0">🧭 Petualangan</button>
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
            ${Array.from({ length: 6 }).map(() => '<div class="shrink-0 w-[138px] sm:w-auto aspect-[3/4] rounded-xl skeleton"></div>').join('')}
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
          <div id="home-anime-grid" class="flex sm:grid sm:grid-cols-4 gap-3 overflow-x-auto no-scrollbar pb-1">
            ${Array.from({ length: 4 }).map(() => '<div class="shrink-0 w-[126px] sm:w-auto aspect-[3/4] rounded-xl skeleton"></div>').join('')}
          </div>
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
              <h2 class="text-base sm:text-lg font-bold text-white">Film Perang &amp; Sejarah</h2>
            </div>
            <button type="button" id="btn-see-indo-war" class="text-xs font-medium text-[#A78BFA] hover:text-white">Lihat Semua →</button>
          </div>
          <div id="home-indowar-grid" class="flex sm:grid sm:grid-cols-3 md:grid-cols-6 gap-3 overflow-x-auto no-scrollbar pb-1">
            ${Array.from({ length: 6 }).map(() => '<div class="shrink-0 w-[138px] sm:w-auto aspect-[3/4] rounded-xl skeleton"></div>').join('')}
          </div>
        </section>

        <section class="space-y-3.5">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2.5">
              <span class="sec-bar"></span>
              <h2 class="text-base sm:text-lg font-bold text-white">Komunitas 7HEAVENLY</h2>
            </div>
            <button type="button" data-go="leaderboard" class="text-xs font-medium text-[#A78BFA] hover:text-white">Top XP →</button>
          </div>
          <div class="grid lg:grid-cols-2 gap-4">
            <div id="home-poll-sec" class="panel-box p-4 sm:p-5 space-y-3 flex flex-col justify-between"></div>
          </div>
        </section>

        <section class="space-y-3.5">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2.5">
              <span class="sec-bar"></span>
              <h2 class="text-base sm:text-lg font-bold text-white">Rilis &amp; Episode Terbaru</h2>
            </div>
            <button type="button" data-go="film" class="text-xs font-medium text-[#A78BFA] hover:text-white">Lihat Semua →</button>
          </div>
          <div id="home-latest-eps" class="space-y-2.5 sm:grid sm:grid-cols-2 sm:gap-3 sm:space-y-0">
            ${Array.from({ length: 4 }).map(() => '<div class="h-16 rounded-xl skeleton"></div>').join('')}
          </div>
        </section>
      </div>
    `;
    icons();

    root.querySelectorAll('[data-go]').forEach((b) => b.addEventListener('click', () => navigate(b.dataset.go)));
    document.getElementById('btn-gacha-watch')?.addEventListener('click', async () => {
      let pool = CATALOG_INDEX;
      if (!pool.length) pool = await hydrateCatalogIndexFromSupabase();
      const pick = pool[Math.floor(Math.random() * pool.length)];
      if (!pick) { showToast('Katalog masih dimuat...'); return; }
      showToast(`Acak: ${pick.title}`);
      openDetail(pick.kind || 'movie', String(pick.key || pick.id), pick.title);
    });

    let homeAnimePool = [];
    function drawHomeAnime() {
      const box = document.getElementById('home-anime-grid');
      if (!box) return;
      if (!homeAnimePool.length) {
        box.innerHTML = `<div class="col-span-full panel-box p-4 text-xs text-[#A6A0B8]">Belum ada data Anime / Animasi di katalog.</div>`;
        return;
      }
      const sorted = [...homeAnimePool].sort((a, b) => (state.animeSort === 'rating' ? (Number(b.rating) || 0) - (Number(a.rating) || 0) : (Number(b.pop) || 0) - (Number(a.pop) || 0)));
      box.innerHTML = sorted.slice(0, 8).map((it) => renderMobilePortraitCard({
        kind: it.kind === 'anime' && !it.sourceKey ? 'anime-query' : (it.kind || 'movie'),
        key: String(it.query || it.key || it.id),
        title: it.title,
        poster: it.poster || '',
        year: it.year || 'HD',
        genre: (Array.isArray(it.genres) && it.genres[0]) || 'Anime',
        rating: it.rating && Number(it.rating) > 0 ? Number(it.rating).toFixed(1) : '',
      }, 'w-[126px] sm:w-auto')).join('');
      wireCards(box);
    }

    document.getElementById('home-anime-sort')?.addEventListener('change', (e) => { state.animeSort = e.target.value; drawHomeAnime(); });
    root.querySelectorAll('[data-mood-q]').forEach((b) => b.addEventListener('click', () => navigate('search', { query: b.dataset.moodQ })));
    root.querySelectorAll('[data-mood-g]').forEach((b) => b.addEventListener('click', () => { state.selectedGenre = b.dataset.moodG; navigate('genre'); }));
    document.getElementById('btn-see-indo-war')?.addEventListener('click', () => { state.selectedGenre = 'War'; navigate('genre'); });
    document.getElementById('btn-open-queue-home')?.addEventListener('click', openQueueSheet);

    renderHomeTopExpCard();
    renderHomePollWidget();
    renderHomeContinueWatching();

    // Render Anime Populer + Rekomendasi langsung dari Kurasi Anime/Donghua + Supabase
    homeAnimePool = CURATED_ANIME_DONGHUA.filter((x) => x.kind === 'anime');
    drawHomeAnime();

    const recBoxInit = document.getElementById('home-rec-grid');
    if (recBoxInit) {
      recBoxInit.innerHTML = CURATED_ANIME_DONGHUA.slice(0, 6).map((it) => renderMobilePortraitCard({
        kind: it.kind === 'anime' ? 'anime-query' : 'donghua',
        key: it.query,
        title: it.title,
        poster: '',
        year: it.year,
        genre: it.genres[0],
        rating: it.rating,
      })).join('');
      wireCards(recBoxInit);
      hydratePosters(CURATED_ANIME_DONGHUA.map((c) => c.title));
    }
    hydrateCatalogIndexFromSupabase().catch(() => {});

    loadLiveHomeData();
    loadHomeMovies();
    loadHomeIndoWarMovies();
  }

  let livePollCounts = loadJSON('7h_v3_poll_counts', { swallowed: 44, renegade: 39, btth: 31 });

  function renderHomePollWidget(skipCloudFetch = false) {
    const box = document.getElementById('home-poll-sec');
    if (!box) return;
    const voted = loadJSON(KEYS.pollVote, '');
    const options = [
      { id: 'swallowed', label: 'Swallowed Star (Luo Feng)' },
      { id: 'renegade', label: 'Renegade Immortal (Wang Lin)' },
      { id: 'btth', label: 'Battle Through the Heavens (Xiao Yan)' },
    ];
    const counts = {
      swallowed: Math.max(0, Number(livePollCounts.swallowed) || 44),
      renegade: Math.max(0, Number(livePollCounts.renegade) || 39),
      btth: Math.max(0, Number(livePollCounts.btth) || 31),
    };
    const total = options.reduce((acc, o) => acc + counts[o.id], 0);

    box.innerHTML = `
      <div class="flex items-center justify-between gap-2">
        <div class="flex items-center gap-2 min-w-0">
          <span class="px-2 py-0.5 rounded bg-[#6D28D9]/30 border border-purple-400/35 font-mono-code text-[10px] text-purple-200 uppercase shrink-0">Live Poll</span>
          <span class="text-xs sm:text-sm font-bold text-white truncate">Kultivator Donghua Terkuat?</span>
        </div>
        <span class="font-mono-code text-[11px] text-[#A6A0B8] shrink-0">${total} suara</span>
      </div>
      <div class="space-y-2">
        ${options.map((o) => {
          const votes = counts[o.id];
          const pct = Math.round((votes / Math.max(1, total)) * 100);
          const active = voted === o.id;
          return `
            <button type="button" data-poll-opt="${o.id}" class="w-full text-left p-2.5 rounded-lg border ${active ? 'border-purple-400 bg-[#6D28D9]/20' : 'border-white/10 bg-[#09080D] hover:border-white/25'} relative overflow-hidden transition-colors">
              <div class="absolute inset-y-0 left-0 bg-[#7C3AED]/25 transition-all duration-500" style="width:${voted ? pct : 0}%"></div>
              <div class="relative z-10 flex items-center justify-between gap-2 text-xs">
                <span class="font-semibold text-white truncate">${esc(o.label)} ${active ? '✓' : ''}</span>
                ${voted ? `<span class="font-mono-code text-purple-200 font-bold shrink-0">${pct}%</span>` : `<span class="text-[11px] text-[#A6A0B8] shrink-0">Pilih</span>`}
              </div>
            </button>
          `;
        }).join('')}
      </div>
    `;

    box.querySelectorAll('[data-poll-opt]').forEach((b) => b.addEventListener('click', () => {
      const nextOpt = b.dataset.pollOpt;
      const prevOpt = loadJSON(KEYS.pollVote, '');
      if (prevOpt === nextOpt) return;
      haptic(10);
      if (prevOpt && livePollCounts[prevOpt] > 0) livePollCounts[prevOpt] -= 1;
      livePollCounts[nextOpt] = (Number(livePollCounts[nextOpt]) || 0) + 1;
      saveJSON('7h_v3_poll_counts', livePollCounts);
      saveJSON(KEYS.pollVote, nextOpt);
      if (!prevOpt) awardXP(10, 'weekly_battle_v1');
      showToast(prevOpt ? 'Pilihan poll diperbarui!' : 'Suara live tercatat! +10 XP');
      renderHomePollWidget(true);
      if (fbDb) {
        const FV = window.firebase?.firestore?.FieldValue;
        if (FV && typeof FV.increment === 'function') {
          const patch = { updatedAt: Date.now() };
          if (prevOpt) patch[prevOpt] = FV.increment(-1);
          patch[nextOpt] = FV.increment(1);
          fbDb.collection('community_polls').doc('weekly_battle_v1').set(patch, { merge: true }).catch(() => {});
        }
      }
    }));

    if (!skipCloudFetch && fbDb) {
      withTimeout(fbDb.collection('community_polls').doc('weekly_battle_v1').get(), 3000)
        .then((snap) => {
          if (!snap || !snap.exists || state.route !== 'home') return;
          const d = snap.data() || {};
          livePollCounts = {
            swallowed: 44 + (Number(d.swallowed) || 0),
            renegade: 39 + (Number(d.renegade) || 0),
            btth: 31 + (Number(d.btth) || 0),
          };
          saveJSON('7h_v3_poll_counts', livePollCounts);
          renderHomePollWidget(true);
        })
        .catch(() => {});
    }
  }

  async function loadHomeIndoWarMovies() {
    const box = document.getElementById('home-indowar-grid');
    if (!box) return;
    try {
      const [warRes, histRes] = await Promise.allSettled([
        supabaseSelect({ genre: 'War', orderBy: 'rating.desc.nullslast,id.desc', limit: 6, cacheKey: 'home_war' }),
        supabaseSelect({ genre: 'History', orderBy: 'rating.desc.nullslast,id.desc', limit: 6, cacheKey: 'home_history' }),
      ]);
      const items = [];
      const seen = new Set();
      [warRes, histRes].forEach((r) => {
        if (r.status !== 'fulfilled' || !Array.isArray(r.value)) return;
        r.value.forEach((m) => {
          const sig = String(m.key || m.id);
          if (!seen.has(sig)) { seen.add(sig); items.push(m); }
        });
      });
      if (!items.length) throw new Error('Kosong');
      box.innerHTML = items.slice(0, 6).map((m) => renderMobilePortraitCard({
        kind: m.kind || 'movie',
        key: String(m.key || m.id),
        title: m.title,
        poster: m.poster,
        year: m.year || 'HD',
        genre: (Array.isArray(m.genres) && m.genres[0]) || 'War',
        rating: m.rating && Number(m.rating) > 0 ? Number(m.rating).toFixed(1) : '',
      })).join('');
      wireCards(box);
    } catch {
      box.innerHTML = `<div class="col-span-full panel-box p-4 text-xs text-[#A6A0B8]">Belum ada film genre War/History di katalog.</div>`;
    }
  }

  const WEEK_MS = 7 * 86400000;
  const EPISODE_XP = 25;
  const EXP_PERIODS = [
    { id: 'today', label: 'Today', title: 'Top EXP Hari Ini', kicker: 'Peringkat Harian', resetNote: 'Reset 00:00 WIB', emptyLabel: 'hari ini' },
    { id: 'week', label: 'Mingguan', title: 'Top EXP Minggu Ini', kicker: 'Peringkat Mingguan', resetNote: 'Reset Senin 00:00 WIB', emptyLabel: 'minggu ini' },
    { id: 'month', label: 'Bulanan', title: 'Top EXP Bulan Ini', kicker: 'Peringkat Bulanan', resetNote: 'Reset Tgl 1 · 00:00 WIB', emptyLabel: 'bulan ini' },
  ];

  function wibDate(at = Date.now()) {
    return new Date(at + 7 * 3600000);
  }
  function xpDay(at = Date.now()) {
    return wibDate(at).toISOString().slice(0, 10);
  }
  function xpWeek(at = Date.now()) {
    const date = wibDate(at);
    date.setUTCDate(date.getUTCDate() - (date.getUTCDay() + 6) % 7);
    return date.toISOString().slice(0, 10);
  }
  function xpMonth(at = Date.now()) {
    return wibDate(at).toISOString().slice(0, 7);
  }
  function weeklyScores(week) {
    return fbDb.collection('xpWeeks').doc(week).collection('scores');
  }
  function periodScores(period = 'today', at = Date.now()) {
    if (period === 'today') return fbDb.collection('xpDays').doc(xpDay(at)).collection('scores');
    if (period === 'month') return fbDb.collection('xpMonths').doc(xpMonth(at)).collection('scores');
    return weeklyScores(xpWeek(at));
  }

  async function recordWeeklyEpisode(key, user) {
    if (!fbDb || !user?.uid || fbAuth?.currentUser?.uid !== user.uid) return;
    const encodedKey = Array.from(new TextEncoder().encode(key), (byte) => byte.toString(16).padStart(2, '0')).join('');
    if (encodedKey.length > 1400) throw new Error('ID episode terlalu panjang');

    const now = Date.now();
    const weekId = xpWeek(now);
    const weekScoreRef = weeklyScores(weekId).doc(user.uid);
    const completionRef = fbDb.collection('xpCompletions').doc(user.uid).collection('episodes').doc(encodedKey);
    const baseMeta = {
      username: String(user.username || 'Penonton').slice(0, 80),
      frame: wardrobeChoice('avatarFrame', user.avatarFrame),
      avatar: String(user.avatar || '').startsWith('http') ? String(user.avatar).slice(0, 500) : '',
      nameStyle: String(user.nameStyle || 'default'),
    };

    let awarded = false;
    await fbDb.runTransaction(async (tx) => {
      if ((await tx.get(completionRef)).exists) return;
      const previous = await tx.get(weekScoreRef);
      tx.set(completionRef, { week: weekId, day: xpDay(now), month: xpMonth(now), at: now });
      tx.set(weekScoreRef, { ...baseMeta, xp: (previous.data()?.xp || 0) + EPISODE_XP });
      awarded = true;
    });

    if (awarded) {
      const FV = window.firebase?.firestore?.FieldValue;
      const incPayload = FV && typeof FV.increment === 'function'
        ? { ...baseMeta, xp: FV.increment(EPISODE_XP), updatedAt: now }
        : null;
      if (incPayload) {
        Promise.allSettled([
          periodScores('today', now).doc(user.uid).set(incPayload, { merge: true }),
          periodScores('month', now).doc(user.uid).set(incPayload, { merge: true }),
        ]).catch(() => {});
      }
    }
  }

  async function weeklyReward(uid, week = xpWeek()) {
    if (!fbDb || !uid) return false;
    const previous = await withTimeout(weeklyScores(xpWeek(Date.parse(week + 'T00:00:00Z') - WEEK_MS)).orderBy('xp', 'desc').limit(1).get(), 3500);
    return previous?.docs[0]?.id === uid;
  }

  function renderTopExpPodium(docs) {
    const labels = { 1: 'JUARA 1', 2: 'JUARA 2', 3: 'JUARA 3' };
    return `<ol class="podium-stage" aria-label="Podium tiga peringkat teratas">${[1, 2, 3].map((rank) => {
      const doc = docs[rank - 1];
      const row = doc ? doc.data() : null;
      const name = row ? String(row.username || 'Penonton') : 'Belum terisi';
      const initials = row ? esc(name.slice(0, 2).toUpperCase()) : '—';
      const hasPhoto = Boolean(row && row.avatar && /^https?:\/\//i.test(row.avatar));
      const nameCls = row ? getNameStyleClass(row.nameStyle || 'default') : 'is-empty';
      return `<li class="podium-col" data-rank="${rank}">
        <div class="podium-actor">
          ${rank === 1 ? '<span class="podium-crown" aria-hidden="true">👑</span>' : ''}
          <div class="podium-av-ring" aria-hidden="true">
            <div class="podium-av-core">${hasPhoto ? `<img src="${esc(row.avatar)}" alt="" referrerpolicy="no-referrer" />` : initials}</div>
            <span class="podium-rank-dot">${rank}</span>
          </div>
          <span class="podium-name ${nameCls}" title="${esc(name)}">${esc(name)}</span>
          <span class="podium-xp-pill">${row ? `${Number(row.xp) || 0} XP` : '0 XP'}</span>
        </div>
        <div class="podium-pedestal">
          <span class="podium-num">${rank}</span>
          <span class="podium-sub-tag">${labels[rank]}</span>
        </div>
      </li>`;
    }).join('')}</ol>`;
  }

  async function paintPeriodRanking(box, period = 'today', limit = 3, full = false) {
    const meta = EXP_PERIODS.find((p) => p.id === period) || EXP_PERIODS[0];
    const uid = getSession()?.uid;
    const reqTag = `${period}:${Date.now()}`;
    box.dataset.rankReq = reqTag;
    box.innerHTML = `<div class="podium-stage opacity-60" aria-busy="true">${[2, 1, 3].map((r) => `<div class="podium-col" data-rank="${r}"><div class="w-11 h-11 rounded-full skeleton mb-2"></div><div class="podium-pedestal skeleton"></div></div>`).join('')}</div>`;
    if (!fbDb) {
      box.innerHTML = `<div class="p-4 text-xs text-[#A6A0B8] text-center">Ranking komunitas perlu Firebase yang aktif.</div>`;
      return;
    }

    try {
      const scores = periodScores(period);
      const [top, self, won] = await withTimeout(Promise.all([
        scores.orderBy('xp', 'desc').limit(limit).get(),
        uid ? scores.doc(uid).get() : null,
        (full && period === 'week') ? weeklyReward(uid, xpWeek()) : false,
      ]), 5000);

      if (!box.isConnected || box.dataset.rankReq !== reqTag) return;

      const xp = self?.data()?.xp || 0;
      const ownIndex = top.docs.findIndex((doc) => doc.id === uid);
      let position = ownIndex + 1;
      if (xp && !position) {
        const field = firebase.firestore.FieldPath.documentId();
        const higher = await withTimeout(scores.orderBy('xp', 'desc').orderBy(field, 'desc').endBefore(xp, uid).get(), 5000);
        position = higher.size + 1;
      }
      if (!box.isConnected || box.dataset.rankReq !== reqTag) return;

      const restDocs = full ? top.docs.slice(3) : [];
      const restHtml = restDocs.length ? `
        <ol start="4" class="mt-4 divide-y divide-white/10 border-t border-white/10 pt-2">
          ${restDocs.map((doc, idx) => {
            const rankNum = idx + 4;
            const row = doc.data();
            const uname = String(row.username || 'Penonton');
            const isSelf = uid && doc.id === uid;
            const hasAv = Boolean(row.avatar && /^https?:\/\//i.test(row.avatar));
            return `
              <li class="flex items-center gap-3 py-2.5 px-2 rounded-lg ${isSelf ? 'bg-[#6D28D9]/20 border border-purple-400/30' : ''}">
                <span class="font-mono-code text-xs font-bold text-[#A6A0B8] w-7 shrink-0">#${rankNum}</span>
                <span class="${getFrameClass(row.frame)} shrink-0">
                  <span class="av-frame-inner rounded-full bg-purple-950 w-8 h-8 flex items-center justify-center text-[11px] font-bold text-white" aria-hidden="true">
                    ${hasAv ? `<img src="${esc(row.avatar)}" alt="" referrerpolicy="no-referrer" class="w-full h-full object-cover" />` : esc(uname.slice(0, 2).toUpperCase())}
                  </span>
                </span>
                <span class="flex-1 min-w-0 truncate text-xs sm:text-sm font-semibold ${getNameStyleClass(row.nameStyle || 'default')}">${esc(uname)}</span>
                <strong class="font-mono-code text-xs text-purple-200 shrink-0">${Number(row.xp) || 0} XP</strong>
              </li>
            `;
          }).join('')}
        </ol>
      ` : '';

      const posText = uid
        ? (position ? `Posisi lo ${meta.emptyLabel}: <strong class="text-white">#${position}</strong> · <strong class="text-purple-200">${xp} XP</strong>` : `Lo belum punya XP ${meta.emptyLabel} — tonton episode untuk naik podium!`)
        : 'Masuk akun untuk tampil di podium Top EXP.';

      box.innerHTML = `
        ${renderTopExpPodium(top.docs)}
        ${restHtml}
        <div class="top-exp-foot">
          <span>${posText}</span>
          <span class="font-mono-code text-[10px] text-[#726C85]">${esc(meta.resetNote)}</span>
        </div>
        ${won ? '<button type="button" class="btn-primary mt-3 !text-xs" data-weekly-profile>👑 Pakai Gelar Bintang Pekan Ini</button>' : ''}
      `;
      box.querySelector('[data-weekly-profile]')?.addEventListener('click', () => navigate('profile'));
    } catch {
      if (!box.isConnected || box.dataset.rankReq !== reqTag) return;
      box.innerHTML = `
        ${renderTopExpPodium([])}
        <div class="top-exp-foot">
          <span>Belum ada data ${esc(meta.emptyLabel)} (atau izin Firestore belum dibuka untuk koleksi ini).</span>
          <span class="font-mono-code text-[10px] text-[#726C85]">${esc(meta.resetNote)}</span>
        </div>
      `;
    }
  }

  function paintWeeklyRanking(box, limit, full) {
    return paintPeriodRanking(box, 'week', limit, full);
  }

  function renderHomeTopExpCard() {
    const box = document.getElementById('home-top-exp-card');
    if (!box) return;
    if (!['today', 'week', 'month'].includes(state.expPeriod)) state.expPeriod = 'today';

    const drawCard = () => {
      const curMeta = EXP_PERIODS.find((p) => p.id === state.expPeriod) || EXP_PERIODS[0];
      box.innerHTML = `
        <div class="top-exp-head">
          <div>
            <p class="hero-kicker">${esc(curMeta.kicker)}</p>
            <h2 id="top-exp-heading" class="text-lg sm:text-2xl font-extrabold text-white mt-0.5">Top EXP</h2>
          </div>
          <div class="flex items-center gap-2 flex-wrap">
            <div class="top-exp-tabs" role="tablist" aria-label="Periode Top EXP">
              ${EXP_PERIODS.map((p) => `<button type="button" role="tab" aria-selected="${p.id === state.expPeriod}" data-exp-period="${p.id}" class="top-exp-tab">${esc(p.label)}</button>`).join('')}
            </div>
            <button type="button" id="btn-see-all-exp" class="text-xs font-semibold text-[#A78BFA] hover:text-white px-1">Top 10 →</button>
          </div>
        </div>
        <div id="home-exp-stage"></div>
      `;
      box.querySelector('#btn-see-all-exp').onclick = () => navigate('leaderboard');
      box.querySelectorAll('[data-exp-period]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (state.expPeriod === btn.dataset.expPeriod) return;
          haptic(8);
          state.expPeriod = btn.dataset.expPeriod;
          drawCard();
        });
      });
      paintPeriodRanking(box.querySelector('#home-exp-stage'), state.expPeriod, 3, false);
    };
    drawCard();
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
      const list = await supabaseSelect({ mediaType: 'movie', orderBy: 'rating.desc.nullslast,id.desc', limit: 8, cacheKey: 'home_movies_top' });
      if (!list.length) throw new Error('Kosong');
      box.innerHTML = list.slice(0, 6).map((m) => renderMobilePortraitCard({
        kind: m.kind || 'movie',
        key: String(m.key || m.id),
        title: m.title,
        poster: m.poster,
        year: m.year || 'HD',
        genre: (Array.isArray(m.genres) && m.genres[0]) || 'Film',
        rating: m.rating && Number(m.rating) > 0 ? Number(m.rating).toFixed(1) : '',
      })).join('');
      wireCards(box);
    } catch (err) {
      box.innerHTML = `<div class="col-span-full panel-box p-4 text-xs text-[#A6A0B8]">Gagal memuat katalog Film (${esc(err.message)}).</div>`;
    }
  }

  // ===== TAHAP 5: governor performa, aura kursor, magnetic button =====
  const fxLite = () => document.body.classList.contains('low-data-mode') || document.body.classList.contains('fx-lite');

  (() => {
    // Governor: kalau perangkat lemah / FPS rendah, efek berat dimatikan otomatis (tersimpan 7 hari)
    try {
      if (/[?&]fx=full\b/.test(window.location.search)) localStorage.removeItem('7h_fx');
      const saved = Number(localStorage.getItem('7h_fx') || 0);
      if (saved && Date.now() - saved < 7 * 864e5) { document.body.classList.add('fx-lite'); return; }
      const weak = (navigator.deviceMemory && navigator.deviceMemory <= 2) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2);
      if (weak) { document.body.classList.add('fx-lite'); return; }
      setTimeout(() => {
        let n = 0, t0 = 0, aborted = false;
        const onVis = () => { if (document.hidden) aborted = true; };
        document.addEventListener('visibilitychange', onVis);
        const tick = (t) => {
          if (aborted) return;
          if (!t0) t0 = t;
          n++;
          if (t - t0 < 2500) { requestAnimationFrame(tick); return; }
          document.removeEventListener('visibilitychange', onVis);
          const fps = n / ((t - t0) / 1000);
          if (fps < 38) { document.body.classList.add('fx-lite'); try { localStorage.setItem('7h_fx', String(Date.now())); } catch {} }
        };
        requestAnimationFrame(tick);
      }, 2400);
    } catch {}
  })();

  (() => {
    if (!window.matchMedia || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    // Aura cahaya mengikuti kursor (desktop)
    const aura = document.createElement('div');
    aura.id = 'cursor-aura';
    aura.setAttribute('aria-hidden', 'true');
    document.body.appendChild(aura);
    let tx = 0, ty = 0, x = 0, y = 0, running = false;
    const loop = () => {
      x += (tx - x) * 0.14; y += (ty - y) * 0.14;
      aura.style.transform = `translate3d(${x - 160}px, ${y - 160}px, 0)`;
      if (Math.abs(tx - x) + Math.abs(ty - y) > 0.5 && aura.isConnected) requestAnimationFrame(loop); else running = false;
    };
    document.addEventListener('pointermove', (e) => {
      if (fxLite()) return;
      tx = e.clientX; ty = e.clientY; aura.classList.add('on');
      if (!running) { running = true; requestAnimationFrame(loop); }
      // Magnetic: tombol utama hero tertarik halus ke kursor
      const b = e.target && e.target.closest ? e.target.closest('#hero-watch') : null;
      const hw = document.getElementById('hero-watch');
      if (b) {
        const r = b.getBoundingClientRect();
        b.style.translate = `${((e.clientX - r.left - r.width / 2) * 0.12).toFixed(1)}px ${((e.clientY - r.top - r.height / 2) * 0.18).toFixed(1)}px`;
      } else if (hw && hw.style.translate) hw.style.translate = '';
    }, { passive: true });
    document.documentElement.addEventListener('pointerleave', () => aura.classList.remove('on'));
  })();

  // ===== TAHAP 3: partikel hero (canvas ringan) + tilt kartu =====
  function mountHeroParticles(box) {
    if (!box || reducedMotion || fxLite()) return;
    box.querySelectorAll('canvas.hero-particles').forEach((c) => c.remove());
    const cv = document.createElement('canvas');
    cv.className = 'hero-particles';
    cv.setAttribute('aria-hidden', 'true');
    box.appendChild(cv);
    const ctx = cv.getContext('2d');
    if (!ctx) { cv.remove(); return; }
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let w = 0, h = 0, visible = true, last = 0;
    const resize = () => {
      w = box.clientWidth; h = box.clientHeight;
      cv.width = Math.max(1, Math.floor(w * dpr)); cv.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const count = w < 640 ? 26 : 46;
    const cols = ['196,181,253', '167,139,250', '255,207,138', '255,255,255'];
    const mk = (init) => ({
      x: Math.random() * w, y: init ? Math.random() * h : h + 8,
      r: 0.6 + Math.random() * 1.9, vy: 6 + Math.random() * 16, vx: (Math.random() - 0.5) * 8,
      ph: Math.random() * 6.28, c: cols[(Math.random() * cols.length) | 0], a: 0.25 + Math.random() * 0.6,
    });
    const ps = Array.from({ length: count }, () => mk(true));
    let io = null;
    if ('IntersectionObserver' in window) { io = new IntersectionObserver((en) => { visible = en[0].isIntersecting; }); io.observe(box); }
    const ro = ('ResizeObserver' in window) ? new ResizeObserver(resize) : null;
    if (ro) ro.observe(box);
    const stop = () => { if (io) io.disconnect(); if (ro) ro.disconnect(); };
    const frame = (t) => {
      if (!cv.isConnected || fxLite()) { stop(); return; }
      requestAnimationFrame(frame);
      if (!visible || document.hidden) { last = t; return; }
      const dt = Math.min(0.05, (t - (last || t)) / 1000); last = t;
      ctx.clearRect(0, 0, w, h);
      for (const p of ps) {
        p.y -= p.vy * dt; p.x += (p.vx + Math.sin(t / 1400 + p.ph) * 6) * dt;
        if (p.y < -8 || p.x < -8 || p.x > w + 8) Object.assign(p, mk(false));
        const tw = 0.55 + 0.45 * Math.sin(t / 500 + p.ph);
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
        g.addColorStop(0, `rgba(${p.c},${(p.a * tw).toFixed(3)})`); g.addColorStop(1, `rgba(${p.c},0)`);
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 4, 0, 6.2832); ctx.fill();
      }
    };
    requestAnimationFrame(frame);
  }

  (() => {
    if (!window.matchMedia || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    let cur = null;
    const reset = () => { if (cur) { cur.style.removeProperty('--rx'); cur.style.removeProperty('--ry'); cur = null; } };
    document.addEventListener('pointermove', (e) => {
      if (reducedMotion || fxLite()) return;
      const card = e.target && e.target.closest ? e.target.closest('.poster-card') : null;
      if (!card) { reset(); return; }
      if (cur && cur !== card) reset();
      cur = card;
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
      card.style.setProperty('--ry', `${(px * 9).toFixed(2)}deg`);
      card.style.setProperty('--rx', `${(-py * 9).toFixed(2)}deg`);
    }, { passive: true });
    document.addEventListener('pointerleave', reset, true);
  })();

  // ===== TAHAP 4: intro, reveal elegan, spotlight kartu, parallax hero, ripple =====
  (() => {
    const lite = () => reducedMotion || fxLite();

    // 1) Intro logo (sekali per sesi, bisa di-tap buat skip)
    try {
      if (!lite() && !sessionStorage.getItem('7h_intro_seen') && !/^#room-/.test(window.location.hash || '')) {
        sessionStorage.setItem('7h_intro_seen', '1');
        const sp = document.createElement('div');
        sp.id = 'intro-splash';
        sp.setAttribute('aria-hidden', 'true');
        sp.innerHTML = '<div class="is-orb"></div><div class="is-logo"><span class="is-7">7</span><span class="is-word">HEAVENLY</span></div><div class="is-tag">Enter The World Beyond Imagination.</div><div class="is-line"></div>';
        document.body.appendChild(sp);
        const kill = () => { if (!sp.isConnected) return; sp.classList.add('is-out'); setTimeout(() => sp.remove(), 650); };
        sp.addEventListener('click', kill);
        setTimeout(kill, 1900);
      }
    } catch {}

    // 2) Reveal per section saat di-scroll
    if ('IntersectionObserver' in window && 'MutationObserver' in window) {
      const io = new IntersectionObserver((ents) => {
        ents.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('rv-in'); io.unobserve(en.target); } });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
      const scan = () => {
        if (lite()) return;
        const root = document.getElementById('app-content');
        if (!root) return;
        let i = 0;
        root.querySelectorAll('section:not(#hero-banner):not([data-rv])').forEach((sec) => {
          sec.dataset.rv = '1';
          sec.classList.add('rv');
          sec.style.setProperty('--rvd', `${Math.min(i++, 4) * 70}ms`);
          io.observe(sec);
        });
      };
      const root = document.getElementById('app-content');
      if (root) { new MutationObserver(scan).observe(root, { childList: true }); scan(); }
    }

    // 3) Spotlight ring kartu mengikuti pointer
    document.addEventListener('pointermove', (e) => {
      if (lite()) return;
      const card = e.target && e.target.closest ? e.target.closest('.poster-card') : null;
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${(e.clientX - r.left).toFixed(0)}px`);
      card.style.setProperty('--my', `${(e.clientY - r.top).toFixed(0)}px`);
    }, { passive: true });

    // 4) Parallax hero (pakai properti `translate`, tidak bentrok dengan Ken Burns)
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (ticking || lite()) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const hb = document.getElementById('hero-banner');
        if (hb) hb.style.setProperty('--hs', `${Math.min(window.scrollY, 600) * 0.22}px`);
      });
    }, { passive: true });

    // 5) Ripple lembut di tombol
    document.addEventListener('pointerdown', (e) => {
      if (lite()) return;
      const b = e.target && e.target.closest ? e.target.closest('.btn-primary, .btn-secondary') : null;
      if (!b) return;
      const r = b.getBoundingClientRect();
      const sz = Math.max(r.width, r.height) * 1.6;
      const rp = document.createElement('span');
      rp.className = 'rip';
      rp.style.cssText = `width:${sz}px;height:${sz}px;left:${e.clientX - r.left - sz / 2}px;top:${e.clientY - r.top - sz / 2}px`;
      b.appendChild(rp);
      setTimeout(() => rp.remove(), 650);
    }, { passive: true });
  })();

  function drawHeroBanner() {
    const box = document.getElementById('hero-banner');
    if (!box || !state.heroSlides.length) return;
    const s = state.heroSlides[state.heroIdx];
    const kind = s.kind || 'movie';
    const itemKey = String(s.key || s.id || s.title);
    const title = kind === 'donghua' ? cleanDonghuaTitle(s.title) : String(s.title || '7HEAVENLY');
    const epParam = kind === 'movie' ? '1:1' : (extractEpNum(s.title, s.episode) || '1');
    const posterSrc = getPosterSrc(s.poster, title);
    const kindLabel = kind === 'donghua' ? 'Donghua' : kind === 'anime' ? 'Anime' : kind === 'tv' ? 'Series' : 'Film';
    const statusLabel = s.year || (kind === 'movie' ? 'HD' : 'Ongoing');
    const ratingVal = s.rating && Number(s.rating) > 0 ? Number(s.rating).toFixed(1) : 'HD';
    const genreLabel = (Array.isArray(s.genres) && s.genres.slice(0, 2).join(' · ')) || s.genre || kindLabel;
    const desc = s.synopsis || `${title} — Tonton langsung di 7HEAVENLY dengan pilihan server cepat.`;

    box.innerHTML = `
      <img src="${esc(posterSrc)}" data-poster-key="${esc(title.toLowerCase())}" alt="" aria-hidden="true" referrerpolicy="no-referrer" class="absolute inset-0 w-full h-full object-cover object-top opacity-60 hero-ken-burns" onerror="window.rescuePoster(this,'${escAttr(title)}')" />
      <div class="hero-overlay absolute inset-0"></div>

      <div class="slide-in relative z-10 w-full p-5 sm:p-8 flex flex-col justify-end gap-3">
        <span class="hero-kicker">Sorotan pilihan</span>
        <div class="flex items-center gap-2 hero-stagger-1">
          <span class="px-2.5 py-0.5 rounded-full bg-[#7C3AED] text-[11px] font-semibold text-white">${esc(kindLabel)}</span>
          <span class="px-2.5 py-0.5 rounded-full bg-black/60 border border-white/15 text-[11px] font-medium text-[#EEEEEE]">${esc(statusLabel)}</span>
        </div>

        <h1 class="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight max-w-xl line-clamp-2 hero-stagger-2">${esc(title)}</h1>
        <p class="text-xs sm:text-sm text-[#D6D1E5] max-w-md line-clamp-2 leading-relaxed hero-stagger-3">${esc(desc)}</p>

        <div class="flex items-center gap-2.5 text-xs text-[#D6D1E5] font-mono-code">
          <span class="inline-flex items-center gap-1"><span class="text-[#E5C07B]">★</span> ${esc(ratingVal)}</span>
          <span class="text-white/25">|</span>
          <span>${esc(s.year || 'Sub Indo')}</span>
          <span class="text-white/25">|</span>
          <span class="truncate max-w-[180px]">${esc(genreLabel)}</span>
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
            ${state.heroSlides.map((_, i) => `<button type="button" data-hdot="${i}" ${i === state.heroIdx ? 'aria-current="true"' : ''} aria-label="Slide ${i + 1}" class="h-1.5 rounded-full transition-all ${i === state.heroIdx ? 'w-5 bg-[#8B5CF6]' : 'w-1.5 bg-white/35'}"></button>`).join('')}
          </div>
        </div>
      </div>
    `;
    icons();

    mountHeroParticles(box);
    document.getElementById('hero-watch').addEventListener('click', () => openWatch({ kind, seriesKey: itemKey, seriesTitle: title, poster: posterSrc, epParam }));
    document.getElementById('hero-detail').addEventListener('click', () => openDetail(kind, itemKey, title));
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

  async function loadLiveHomeData(force = false) {
    const dhGrid = document.getElementById('home-donghua-grid');
    const epBox = document.getElementById('home-latest-eps');
    const heroBox = document.getElementById('hero-banner');
    const notifBox = document.getElementById('notif-list');

    try {
      const [liveDhRes, topSbRes] = await Promise.allSettled([
        apiGet(API_CONFIG.endpoints.donghuaLatest(1), { swr: true, force }),
        supabaseSelect({ orderBy: 'rating.desc.nullslast,id.desc', limit: 10, cacheKey: 'home_hero_top', force }),
      ]);

      const rawDh = liveDhRes.status === 'fulfilled' && Array.isArray(liveDhRes.value?.results) ? liveDhRes.value.results : [];
      const topSb = topSbRes.status === 'fulfilled' && Array.isArray(topSbRes.value) ? topSbRes.value : [];

      const dhList = rawDh.map((it) => {
        const cleanT = cleanDonghuaTitle(it.title);
        return {
          ...it,
          kind: 'donghua',
          key: cleanT,
          title: it.title,
          cleanTitle: cleanT,
          poster: it.poster || '',
          episode: it.episode || 'Sub Indo',
          type: it.type || 'Donghua',
        };
      });

      const heroPool = dhList.length ? dhList : topSb;
      const latestShow = dhList.length ? dhList : topSb;
      state.latestDonghua = latestShow;

      if (notifBox && latestShow.length) {
        const favTitles = new Set(getFavorites().map((f) => String(f.title || '').toLowerCase().trim()));
        const enriched = latestShow.slice(0, 8).map((it) => {
          const t = it.cleanTitle || (it.kind === 'donghua' ? cleanDonghuaTitle(it.title) : it.title);
          const isFavMatch = favTitles.has(t.toLowerCase());
          return { ...it, cleanTitle: t, isFavMatch };
        }).sort((a, b) => Number(b.isFavMatch) - Number(a.isFavMatch));

        const notifBtn = document.getElementById('btn-notif');
        if (notifBtn && !notifBtn.querySelector('.notif-unread-dot')) {
          notifBtn.style.position = 'relative';
          const dot = document.createElement('span');
          dot.className = 'notif-unread-dot';
          notifBtn.appendChild(dot);
        }

        notifBox.innerHTML = enriched.slice(0, 5).map((it) => `
          <button type="button" data-notif-k="${esc(it.kind || 'donghua')}" data-notif-id="${esc(String(it.key || it.id || it.cleanTitle))}" data-notif-t="${esc(it.cleanTitle)}" class="w-full text-left p-2 rounded-lg hover:bg-white/5 flex items-center justify-between gap-2 ${it.isFavMatch ? 'bg-[#6D28D9]/20 border border-purple-400/30' : ''}">
            <div class="min-w-0">
              ${it.isFavMatch ? `<div class="text-[9px] font-mono-code font-bold text-amber-300 uppercase">★ FAVORITMU UPDATE!</div>` : ''}
              <span class="text-[#EEEEEE] text-xs truncate block">${esc(it.cleanTitle)}</span>
            </div>
            <span class="font-mono-code text-[10px] text-purple-300 shrink-0">${esc(it.episode || it.year || 'Baru')}</span>
          </button>
        `).join('');
        notifBox.querySelectorAll('[data-notif-id]').forEach((b) => b.addEventListener('click', () => {
          document.getElementById('notif-popover').classList.add('hidden');
          openDetail(b.dataset.notifK || 'donghua', b.dataset.notifId, b.dataset.notifT);
        }));
      }

      if (heroPool.length) {
        state.heroSlides = heroPool.slice(0, 5);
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
      } else {
        throw new Error('Belum ada data sorotan');
      }

      if (dhGrid) {
        const showDh = dhList.length ? dhList : CURATED_ANIME_DONGHUA.filter((x) => x.kind === 'donghua');
        dhGrid.innerHTML = showDh.slice(0, 8).map((it) => {
          const t = it.cleanTitle || cleanDonghuaTitle(it.title);
          const src = getPosterSrc(it.poster || '', t);
          const badge = it.episode || (it.rating ? `★ ${it.rating}` : 'Sub Indo');
          return `
            <button type="button" data-card-kind="donghua" data-card-key="${esc(t)}" data-card-title="${esc(t)}" class="landscape-card reveal-item shrink-0 w-[176px] sm:w-auto aspect-[16/10]">
              <img src="${esc(src)}" data-poster-key="${esc(t.toLowerCase())}" alt="${esc(t)}" loading="lazy" referrerpolicy="no-referrer" class="poster-img" onerror="window.rescuePoster(this,'${escAttr(t)}')" />
              <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent"></div>
              <span class="absolute bottom-2 right-2 px-1.5 py-0.5 rounded bg-black/75 border border-white/10 font-mono-code text-[10px] text-purple-200">${esc(badge)}</span>
              <div class="absolute bottom-2 left-2.5 right-16">
                <div class="text-xs sm:text-sm font-semibold text-white truncate">${esc(t)}</div>
              </div>
            </button>
          `;
        }).join('');
        wireCards(dhGrid);
        hydratePosters(showDh.slice(0, 12).map((x) => x.cleanTitle || cleanDonghuaTitle(x.title)));
      }

      if (epBox) {
        if (latestShow.length) {
          epBox.innerHTML = latestShow.slice(0, 6).map((it) => {
            const isDh = (it.kind || 'donghua') === 'donghua';
            const t = it.cleanTitle || (isDh ? cleanDonghuaTitle(it.title) : it.title);
            const epNum = isDh ? (extractEpNum(it.title, it.episode) || '') : '1:1';
            const src = getPosterSrc(it.poster || '', t);
            const subLabel = isDh ? (it.episode || 'Episode Baru · Odysee/Rumble') : `${it.year || 'HD'} · Film`;
            return `
              <button type="button" data-quick-k="${esc(it.kind || 'donghua')}" data-quick-id="${esc(String(it.key || t))}" data-quick-t="${esc(t)}" data-quick-ep="${esc(epNum)}" data-quick-p="${esc(src)}" class="w-full panel-box p-2.5 flex items-center justify-between gap-3 hover:border-purple-400/50 transition-colors text-left">
                <div class="flex items-center gap-3 min-w-0">
                  <img src="${esc(src)}" data-poster-key="${esc(t.toLowerCase())}" alt="${esc(t)}" loading="lazy" referrerpolicy="no-referrer" class="w-20 h-12 object-cover rounded-lg bg-[#1B1728] shrink-0" onerror="window.rescuePoster(this,'${escAttr(t)}')" />
                  <div class="min-w-0">
                    <div class="text-xs sm:text-sm font-semibold text-white truncate">${esc(t)}</div>
                    <div class="text-[11px] text-[#A6A0B8] mt-0.5 truncate">${esc(subLabel)}</div>
                  </div>
                </div>
                <span class="inline-flex items-center gap-1 font-mono-code text-[10px] text-purple-300 shrink-0">
                  <i data-lucide="play" class="w-3 h-3 fill-current" aria-hidden="true"></i>
                  <span>Tonton</span>
                </span>
              </button>
            `;
          }).join('');
          icons();
          epBox.querySelectorAll('[data-quick-id]').forEach((b) => b.addEventListener('click', () => {
            openWatch({
              kind: b.dataset.quickK || 'donghua',
              seriesKey: b.dataset.quickId,
              seriesTitle: b.dataset.quickT,
              poster: b.dataset.quickP || '',
              epParam: b.dataset.quickEp || '',
            });
          }));
        } else {
          epBox.innerHTML = `<div class="col-span-full panel-box p-4 text-xs text-[#A6A0B8]">Belum ada rilis terbaru.</div>`;
        }
      }

      animateReveal();
    } catch (err) {
      if (heroBox) {
        heroBox.innerHTML = `
          <div class="w-full p-6 sm:p-10 bg-gradient-to-br from-[#231442] via-[#130E22] to-[#0B0A0F]">
            <div class="flex items-center gap-2 mb-2.5">
              <span class="px-2.5 py-0.5 rounded-full bg-[#7C3AED] text-[11px] font-semibold text-white">7HEAVENLY</span>
              <span class="px-2.5 py-0.5 rounded-full bg-black/50 border border-white/15 text-[11px] text-[#EEEEEE]">Anime · Donghua · Film</span>
            </div>
            <h1 class="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">Enter The World Beyond Imagination.</h1>
            <p class="mt-2 text-xs sm:text-sm text-[#C9C3D8] max-w-lg">Gagal memuat sorotan (${esc(err.message)}). Tekan Muat Ulang untuk mencoba lagi.</p>
            <div class="mt-4 flex flex-wrap gap-2.5">
              <button type="button" id="hero-retry" class="btn-primary !rounded-full !px-5"><i data-lucide="play" class="w-4 h-4 fill-current" aria-hidden="true"></i><span>Muat Ulang</span></button>
              <button type="button" id="hero-to-genre" class="btn-secondary !rounded-full !px-4"><i data-lucide="info" class="w-4 h-4" aria-hidden="true"></i><span>Jelajah Genre</span></button>
            </div>
          </div>
        `;
        icons();
        document.getElementById('hero-retry').addEventListener('click', () => loadLiveHomeData(true));
        document.getElementById('hero-to-genre').addEventListener('click', () => navigate('genre'));
      }
    }
  }

  // ==================== 7. CATALOG PAGES ====================
  async function renderAnimeCatalogPage() {
    const root = document.getElementById('app-content');
    const animeList = CURATED_ANIME_DONGHUA.filter((x) => x.kind === 'anime');
    root.innerHTML = `
      <div class="space-y-6">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div class="font-mono-code text-xs text-purple-300 uppercase tracking-wider">Anime Jepang · Sub Indo</div>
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
      if (!grid) return;
      const sorted = [...animeList].sort((a, b) => (state.animeSort === 'rating' ? b.rating - a.rating : b.pop - a.pop));
      grid.innerHTML = sorted.map((it) => renderPosterCard({
        kind: 'anime-query',
        key: it.query,
        title: it.title,
        poster: '',
        badgeLeft: it.status,
        badgeRight: 'Anime',
        meta: `${it.year} • ${it.genres[0]}`,
        rating: it.rating,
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
          kind: 'anime',
          key: String(it.id || it.key || it.title),
          title: it.title,
          poster: it.poster,
          badgeLeft: it.info || it.year || 'TV',
          badgeRight: 'Anime',
          meta: 'Sub Indo',
          rating: String(it.rating || '').replace('★', '').trim(),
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
    const page = Math.max(1, state.donghuaPage || 1);

    root.innerHTML = `
      <div class="space-y-6">
        <div class="flex flex-wrap items-end justify-between gap-3">
          <div>
            <div class="font-mono-code text-xs text-purple-300 uppercase tracking-wider">Donghua China · Odysee &amp; Rumble</div>
            <h1 class="text-2xl sm:text-3xl font-bold text-white mt-1">Katalog Donghua</h1>
          </div>
          <div class="flex items-center gap-2">
            <button type="button" id="dh-prev" ${page <= 1 ? 'disabled' : ''} class="btn-secondary !min-h-[36px] !py-1 !px-3 !text-xs">← Prev</button>
            <span class="font-mono-code text-xs text-purple-300 px-2">Hal ${page}</span>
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
      const data = await apiGet(API_CONFIG.endpoints.donghuaLatest(page));
      const list = Array.isArray(data.results) ? data.results : [];
      if (!list.length) { grid.innerHTML = `<div class="col-span-full panel-box p-6 text-sm text-[#A6A0B8]">Tidak ada data di halaman ini.</div>`; return; }
      grid.innerHTML = list.map((it) => {
        const t = cleanDonghuaTitle(it.title);
        return renderPosterCard({
          kind: 'donghua',
          key: t,
          title: t,
          poster: it.poster,
          badgeLeft: it.episode || 'Sub Indo',
          badgeRight: it.type || 'Donghua',
          meta: 'Donghua • Odysee/Rumble',
        });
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

        <div class="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
          ${[
            { id: 'all', label: 'Semua Tahun' },
            { id: '2025-2026', label: '2025–2026' },
            { id: '2020-2024', label: '2020–2024' },
            { id: 'classic', label: 'Klasik (<2020)' },
            { id: 'top75', label: '★ Rating 7.5+' },
          ].map((f) => `<button type="button" data-fadv="${f.id}" class="filter-pill !text-[11px] !py-1 !px-2.5 shrink-0 ${(state.filmAdvFilter || 'all') === f.id ? 'bg-[#6D28D9]/30 border-purple-400 text-white' : ''}">${f.label}</button>`).join('')}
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
    root.querySelectorAll('[data-fadv]').forEach((b) => b.addEventListener('click', () => {
      state.filmAdvFilter = b.dataset.fadv;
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
          key: String(m.key || m.id),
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
      const adv = state.filmAdvFilter || 'all';
      if (adv === '2025-2026') list = list.filter((m) => Number(m.year || (m.release_date || '').slice(0, 4)) >= 2025);
      else if (adv === '2020-2024') list = list.filter((m) => { const y = Number(m.year || (m.release_date || '').slice(0, 4)); return y >= 2020 && y <= 2024; });
      else if (adv === 'classic') list = list.filter((m) => { const y = Number(m.year || (m.release_date || '').slice(0, 4)); return y > 0 && y < 2020; });
      else if (adv === 'top75') list = list.filter((m) => Number(m.rating) >= 7.5);
      if (!list.length) { grid.innerHTML = `<div class="col-span-full panel-box p-6 text-sm text-[#A6A0B8]">Tidak ada film yang cocok dengan filter ini di halaman ${page}. Coba klik Next → atau pilih Semua Tahun.</div>`; return; }
      grid.innerHTML = list.map((m) => renderPosterCard({
        kind: 'movie',
        key: String(m.key || m.id),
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
        key: String(m.key || m.id),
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

  async function renderStatusPage(statusName) {
    const root = document.getElementById('app-content');
    root.innerHTML = `
      <div class="space-y-6">
        <div>
          <div class="font-mono-code text-xs text-purple-300 uppercase tracking-wider">Filter Status</div>
          <h1 class="text-2xl sm:text-3xl font-bold text-white mt-1">${esc(statusName)} Katalog</h1>
        </div>
        <div id="status-grid" class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5">${skeletons(10)}</div>
      </div>
    `;
    const grid = document.getElementById('status-grid');
    try {
      const pool = CATALOG_INDEX.length ? CATALOG_INDEX : await hydrateCatalogIndexFromSupabase();
      const items = statusName === 'Completed'
        ? pool.filter((x) => x.status === 'Completed' || x.kind === 'movie')
        : pool;
      if (!items.length) {
        grid.innerHTML = `<div class="col-span-full panel-box p-6 text-sm text-[#A6A0B8]">Belum ada katalog untuk status ${esc(statusName)}.</div>`;
        return;
      }
      grid.innerHTML = items.map((it) => renderPosterCard({
        kind: it.kind || 'movie',
        key: String(it.key || it.id),
        title: it.title,
        poster: it.poster || '',
        badgeLeft: it.year || it.status || 'HD',
        badgeRight: it.kind === 'donghua' ? 'Donghua' : it.kind === 'anime' ? 'Anime' : 'Film',
        meta: `${it.year || 'HD'} • ${(it.genres && it.genres[0]) || 'Katalog'}`,
        rating: it.rating && Number(it.rating) > 0 ? Number(it.rating).toFixed(1) : '',
      })).join('');
      wireCards(grid);
    } catch (err) {
      grid.innerHTML = `<div class="col-span-full panel-box p-6 text-sm text-[#A6A0B8]">Gagal memuat katalog (${esc(err.message)}).</div>`;
    }
  }

  async function renderGenrePage() {
    const root = document.getElementById('app-content');
    root.innerHTML = `
      <div class="space-y-6">
        <div>
          <div class="font-mono-code text-xs text-purple-300 uppercase tracking-wider">Kategori</div>
          <h1 class="text-2xl sm:text-3xl font-bold text-white mt-1">Jelajah Genre</h1>
        </div>
        <div class="flex gap-2 overflow-x-auto no-scrollbar pb-1" role="tablist">
          ${ALL_GENRES.map((g) => `<button type="button" role="tab" aria-selected="${g === state.selectedGenre}" data-g="${esc(g)}" class="filter-pill">${esc(g)}</button>`).join('')}
        </div>
        <div id="genre-grid" class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5">${skeletons(10)}</div>
      </div>
    `;
    root.querySelectorAll('[data-g]').forEach((b) => b.addEventListener('click', () => { state.selectedGenre = b.dataset.g; renderGenrePage(); }));

    const grid = document.getElementById('genre-grid');
    try {
      const filtered = await supabaseSelect({ genre: state.selectedGenre, orderBy: 'rating.desc.nullslast,id.desc', limit: 30 });
      if (!filtered.length) {
        grid.innerHTML = `<div class="col-span-full panel-box p-6 text-sm text-[#A6A0B8]">Belum ada judul bergenre "${esc(state.selectedGenre)}" di katalog Supabase.</div>`;
        return;
      }
      grid.innerHTML = filtered.map((it) => renderPosterCard({
        kind: it.kind || 'movie',
        key: String(it.key || it.id),
        title: it.title,
        poster: it.poster || '',
        badgeLeft: it.year || 'HD',
        badgeRight: it.kind === 'donghua' ? 'Donghua' : it.kind === 'anime' ? 'Anime' : it.kind === 'tv' ? 'Series' : 'Film',
        meta: `${it.year || 'HD'} • ${(it.genres && it.genres.slice(0, 2).join(', ')) || state.selectedGenre}`,
        rating: it.rating && Number(it.rating) > 0 ? Number(it.rating).toFixed(1) : '',
      })).join('');
      wireCards(grid);
    } catch (err) {
      grid.innerHTML = `<div class="col-span-full panel-box p-6 text-sm text-[#A6A0B8]">Gagal memuat genre (${esc(err.message)}).</div>`;
    }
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
            const rItem = await fetchCatalogItemByKey(m.kind, m.seriesKey).catch(() => null);
            const rSrvs = buildCatalogServers(rItem || { id: m.seriesKey, sourceKey: m.seriesKey, kind: m.kind }, { kind: m.kind, season: s, episode: e });
            const url = (rSrvs[0] && rSrvs[0].url) || MOVIE_API_CONFIG.endpoints.playerUrl(m.seriesKey, m.kind, s, e, 1);
            stage.innerHTML = `<iframe src="${esc(url)}" class="w-full h-full border-0" allow="autoplay; fullscreen; picture-in-picture; encrypted-media" allowfullscreen referrerpolicy="origin"></iframe>`;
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


  function renderLeaderboardPage() {
    const root = document.getElementById('app-content');
    if (!['today', 'week', 'month'].includes(state.expPeriod)) state.expPeriod = 'today';

    const drawLb = () => {
      const curMeta = EXP_PERIODS.find((p) => p.id === state.expPeriod) || EXP_PERIODS[0];
      root.innerHTML = `
        <div class="max-w-3xl mx-auto space-y-5">
          <div class="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p class="hero-kicker">${esc(curMeta.kicker)}</p>
              <h1 class="text-2xl sm:text-3xl font-bold text-white mt-0.5">${esc(curMeta.title)}</h1>
            </div>
            <div class="top-exp-tabs" role="tablist" aria-label="Pilih periode leaderboard">
              ${EXP_PERIODS.map((p) => `<button type="button" role="tab" aria-selected="${p.id === state.expPeriod}" data-lb-period="${p.id}" class="top-exp-tab">${esc(p.label)}</button>`).join('')}
            </div>
          </div>

          <div class="panel-box top-exp-panel" id="period-ranking-stage"></div>

          <section class="panel-box p-4 sm:p-5 space-y-2 text-xs sm:text-sm text-[#C9C3D8]">
            <h2 class="font-bold text-white text-sm sm:text-base">Aturan XP &amp; Hadiah</h2>
            <p>+25 XP otomatis tercatat saat menonton minimal 2 menit atau menyelesaikan episode pertama kali (unik per episode, tidak bisa di-spam).</p>
            <p>Peringkat <strong class="text-white">Today</strong> reset setiap pukul 00:00 WIB, <strong class="text-white">Mingguan</strong> setiap Senin 00:00 WIB, dan <strong class="text-white">Bulanan</strong> setiap tanggal 1. Total XP level profil tidak pernah direset.</p>
            <p>Juara 1 Mingguan pekan lalu membuka gelar khusus <strong class="text-[#FDE68A]">Bintang Pekan Ini</strong> di Lemari Profil sampai Senin berikutnya.</p>
          </section>
        </div>
      `;
      root.querySelectorAll('[data-lb-period]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (state.expPeriod === btn.dataset.lbPeriod) return;
          haptic(8);
          state.expPeriod = btn.dataset.lbPeriod;
          drawLb();
        });
      });
      paintPeriodRanking(root.querySelector('#period-ranking-stage'), state.expPeriod, 10, true);
    };
    drawLb();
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
          <div class="space-y-3">
            ${getSearchHistory().length ? `
              <div class="space-y-1.5">
                <div class="flex items-center justify-between">
                  <span class="font-mono-code text-[11px] text-[#A6A0B8]">RIWAYAT PENCARIAN</span>
                  <button type="button" id="btn-clr-shist" class="text-[11px] text-rose-400 hover:text-rose-300">Hapus</button>
                </div>
                <div class="flex flex-wrap gap-1.5">
                  ${getSearchHistory().map((h) => `<button type="button" data-quick-q="${esc(h)}" class="filter-pill !rounded-full !text-xs bg-white/5">🕒 ${esc(h)}</button>`).join('')}
                </div>
              </div>
            ` : ''}
            <div class="space-y-1.5">
              <div class="font-mono-code text-[11px] text-purple-300">TRENDING HARI INI</div>
              <div class="flex flex-wrap gap-2">
                ${['Merah Putih', 'Kadet 1947', 'Avengers', 'Spider-Man', 'Swallowed Star', 'Renegade Immortal', 'One Piece', 'Solo Leveling'].map((tag) => `
                  <button type="button" data-quick-q="${esc(tag)}" class="filter-pill !rounded-full !text-xs">🔥 ${esc(tag)}</button>
                `).join('')}
              </div>
            </div>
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
    document.getElementById('btn-clr-shist')?.addEventListener('click', () => {
      saveJSON(KEYS.searchHist, []);
      renderSearchPage('');
    });

    pageForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = pageInp.value.trim();
      if (!val) return;
      pushSearchHistory(val);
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

    const [sbRes, anRes, dhRes] = await Promise.allSettled([
      supabaseSelect({ search: q, orderBy: 'rating.desc.nullslast,id.desc', limit: 25 }),
      apiGet(API_CONFIG.endpoints.animeSearch(q)),
      apiGet(API_CONFIG.endpoints.donghuaSearch(q)),
    ]);

    const mvItems = sbRes.status === 'fulfilled' && Array.isArray(sbRes.value)
      ? sbRes.value.map((x) => ({
          kind: x.kind || 'movie',
          key: String(x.key || x.id),
          title: x.title,
          poster: x.poster,
          badgeLeft: x.year || 'HD',
          badgeRight: x.kind === 'tv' ? 'Series' : 'Film',
          meta: (x.genres && x.genres[0]) || 'Sub Indo',
          rating: x.rating && Number(x.rating) > 0 ? Number(x.rating).toFixed(1) : '',
        }))
      : [];
    const anItems = anRes.status === 'fulfilled' && Array.isArray(anRes.value?.results)
      ? anRes.value.results.map((x) => ({
          kind: 'anime',
          key: String(x.id || x.key || x.title),
          title: x.title,
          poster: x.poster,
          badgeLeft: x.info || 'TV',
          badgeRight: 'Anime',
          meta: 'Jepang • Sub Indo',
          rating: String(x.rating || '').replace('★', '').trim(),
        }))
      : [];
    const dhItems = dhRes.status === 'fulfilled' && Array.isArray(dhRes.value?.results)
      ? dhRes.value.results.map((x) => ({
          kind: 'donghua',
          key: cleanDonghuaTitle(x.title),
          title: cleanDonghuaTitle(x.title),
          poster: x.poster,
          badgeLeft: x.type || 'ONA',
          badgeRight: 'Donghua',
          meta: 'China • Odysee/Rumble',
          rating: '',
        }))
      : [];

    const all = [...mvItems, ...anItems, ...dhItems];

    function draw() {
      const grid = document.getElementById('search-res-grid');
      if (!grid) return;
      let list = all;
      if (state.searchFilter === 'movie') list = all.filter((i) => i.kind === 'movie' || i.kind === 'tv');
      else if (state.searchFilter !== 'all') list = all.filter((i) => i.kind === state.searchFilter);

      if (!list.length) {
        grid.innerHTML = `
          <div class="col-span-full panel-box p-6 space-y-3">
            <div class="text-sm text-[#A6A0B8]">Tidak ditemukan hasil untuk "${esc(q)}".</div>
            <button type="button" id="btn-req-title" class="btn-secondary !min-h-[36px] !py-1 !px-3.5 !text-xs">📩 Request Judul "${esc(q)}"</button>
          </div>
        `;
        document.getElementById('btn-req-title')?.addEventListener('click', async () => {
          if (fbDb) {
            try { await withTimeout(fbDb.collection('title_requests').add({ title: q, user: getSession()?.username || 'Guest', createdAt: Date.now() }), 3000); } catch {}
          }
          showToast(`Request "${q}" terkirim ke admin!`);
        });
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
      const synopsis = (data.synopsis || data.overview)
        ? (d.kind === 'donghua' ? extractIndoSynopsis(data.synopsis || data.overview) : (data.synopsis || data.overview))
        : 'Sinopsis belum tersedia.';
      const genres = Array.isArray(data.genres)
        ? data.genres.map((g) => (typeof g === 'string' ? g : (g && g.name) || '')).filter(Boolean)
        : String(data.genre || '').split(',').map((s) => s.trim()).filter(Boolean);
      const episodes = isXyurei
        ? (d.kind === 'tv' ? (Array.isArray(data.seasons) && data.seasons.length ? buildXyureiTvEpisodes(data.seasons) : buildDefaultEpisodesForItem(data)) : [{ key: '1:1', season: 1, number: 1, episode: 'Full Movie' }])
        : (Array.isArray(data.episodes) && data.episodes.length ? data.episodes : buildDefaultEpisodesForItem(data));
      const seriesKey = String(data.key || data.sourceKey || data.id || d.key);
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

          <section class="panel-box det-ambient-hero relative overflow-hidden">
            <img src="${esc(backdrop)}" data-poster-key="${esc(title.toLowerCase())}" alt="" aria-hidden="true" referrerpolicy="no-referrer" class="absolute inset-0 w-full h-full object-cover opacity-25 scale-105" onerror="window.rescuePoster(this,'${escAttr(title)}')" />
            <div class="hero-overlay absolute inset-0"></div>
            <div class="relative z-10 p-6 sm:p-8 flex flex-col md:flex-row gap-6">
              <img src="${esc(poster)}" data-poster-key="${esc(title.toLowerCase())}" alt="${esc(title)}" style="view-transition-name: active-poster-hero" referrerpolicy="no-referrer" class="w-36 sm:w-44 aspect-[2/3] object-cover rounded-lg border border-white/15 shadow-2xl shrink-0 self-start" onerror="window.rescuePoster(this,'${escAttr(title)}')" />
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
              <div class="flex flex-wrap items-center gap-2">
                <input id="ep-filter" type="search" placeholder="Cari nomor ep…" class="w-32 sm:w-40 min-h-[36px] px-3 py-1 rounded-md bg-[#14111D] border border-white/12 text-xs text-white placeholder:text-[#726C85]" />
                <button type="button" id="ep-mark-all" class="btn-secondary !min-h-[36px] !py-1 !px-3 !text-xs">✓ Tandai Semua</button>
                <button type="button" id="ep-sort" class="btn-secondary !min-h-[36px] !py-1 !px-3 !text-xs">Terbaru ↓</button>
              </div>` : ''}
            </div>
            <div id="det-ep-chunks" class="hidden flex gap-1.5 overflow-x-auto no-scrollbar pb-1"></div>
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

      applyAmbientColorFromPoster(poster, title);

      document.getElementById('btn-add-playlist')?.addEventListener('click', () => {
        const renderSheet = () => {
          let pls = getPlaylists();
          if (!pls.length) {
            const def = createPlaylist('Tontonan Nanti');
            if (def) pls = [def];
          }
          openBottomSheet({
            title: 'Simpan ke Playlist',
            subtitle: title,
            html: `
              <div class="space-y-2 max-h-60 overflow-y-auto">
                ${pls.map((p) => {
                  const has = (p.items || []).some((x) => String(x.kind) === String(d.kind) && String(x.key) === String(seriesKey));
                  return `
                    <button type="button" data-bs-pl="${esc(p.id)}" class="w-full p-3 rounded-xl border ${has ? 'border-purple-400 bg-[#6D28D9]/20' : 'border-white/10 bg-[#09080D] hover:border-white/25'} flex items-center justify-between text-left transition-colors">
                      <div>
                        <div class="text-xs font-bold text-white">${esc(p.name)}</div>
                        <div class="text-[10px] font-mono-code text-[#A6A0B8]">${(p.items || []).length} judul</div>
                      </div>
                      <span class="text-xs font-bold ${has ? 'text-purple-300' : 'text-[#A6A0B8]'}">${has ? '✓ Tersimpan' : '+ Tambah'}</span>
                    </button>
                  `;
                }).join('')}
              </div>
              <form id="bs-new-pl-form" class="flex gap-2 pt-3 mt-3 border-t border-white/10">
                <input id="bs-new-pl-inp" type="text" maxlength="40" placeholder="Buat playlist baru..." class="flex-1 min-h-[40px] px-3 py-1.5 rounded-xl bg-[#09080D] border border-white/12 text-xs text-white placeholder:text-[#726C85]" />
                <button type="submit" class="btn-primary !min-h-[40px] !px-4 !text-xs">Buat</button>
              </form>
            `,
            onMount: (body) => {
              body.querySelectorAll('[data-bs-pl]').forEach((b) => {
                b.addEventListener('click', () => {
                  const plId = b.dataset.bsPl;
                  const curPl = getPlaylists().find((x) => x.id === plId);
                  if (!curPl) return;
                  const exists = (curPl.items || []).some((x) => String(x.kind) === String(d.kind) && String(x.key) === String(seriesKey));
                  if (exists) {
                    removeItemFromPlaylist(plId, d.kind, seriesKey);
                    showToast(`Dihapus dari "${curPl.name}"`);
                  } else {
                    addItemToPlaylist(plId, { kind: d.kind, key: seriesKey, title, poster });
                    showToast(`Masuk ke "${curPl.name}"`);
                  }
                  renderSheet();
                });
              });
              body.querySelector('#bs-new-pl-form')?.addEventListener('submit', (ev) => {
                ev.preventDefault();
                const nm = body.querySelector('#bs-new-pl-inp')?.value.trim();
                if (!nm) return;
                const created = createPlaylist(nm);
                if (created) {
                  addItemToPlaylist(created.id, { kind: d.kind, key: seriesKey, title, poster });
                  showToast(`Masuk ke playlist "${created.name}"`);
                  renderSheet();
                }
              });
            },
          });
        };
        renderSheet();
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

      const EP_CHUNK_SIZE = 100;
      if (typeof d.epChunk !== 'number') d.epChunk = 0;

      function drawEps() {
        const grid = document.getElementById('det-ep-grid');
        const chunkBar = document.getElementById('det-ep-chunks');
        let baseList = [...episodes];
        if (tvSeasons.length > 1 && d.selectedSeason) {
          baseList = baseList.filter((e) => Number(e.season) === Number(d.selectedSeason));
        }
        let list = d.epSort === 'desc' && d.kind !== 'movie' ? [...baseList].reverse() : [...baseList];
        if (d.epFilter) { const qf = d.epFilter.toLowerCase(); list = list.filter((e) => String(e.number ?? e.episode ?? '').toLowerCase().includes(qf)); }
        if (!list.length) {
          if (chunkBar) chunkBar.classList.add('hidden');
          grid.innerHTML = `<div class="col-span-full text-xs text-[#A6A0B8] py-3">Episode tidak ditemukan.</div>`;
          return;
        }

        let visibleList = list;
        if (!d.epFilter && list.length > EP_CHUNK_SIZE && chunkBar) {
          const totalChunks = Math.ceil(list.length / EP_CHUNK_SIZE);
          if (d.epChunk >= totalChunks) d.epChunk = 0;
          chunkBar.classList.remove('hidden');
          chunkBar.innerHTML = Array.from({ length: totalChunks }).map((_, ci) => {
            const sIdx = ci * EP_CHUNK_SIZE;
            const eIdx = Math.min(list.length - 1, sIdx + EP_CHUNK_SIZE - 1);
            const firstLabel = isXyurei ? list[sIdx].number : (d.kind === 'donghua' ? list[sIdx].number : (sIdx + 1));
            const lastLabel = isXyurei ? list[eIdx].number : (d.kind === 'donghua' ? list[eIdx].number : (eIdx + 1));
            return `<button type="button" data-ep-chunk="${ci}" class="filter-pill !text-[11px] !py-1 !px-2.5 shrink-0 ${ci === d.epChunk ? 'bg-[#6D28D9]/35 border-purple-400 text-white' : ''}">${esc(firstLabel)}–${esc(lastLabel)}</button>`;
          }).join('');
          chunkBar.querySelectorAll('[data-ep-chunk]').forEach((cb) => cb.addEventListener('click', () => {
            d.epChunk = parseInt(cb.dataset.epChunk, 10) || 0;
            drawEps();
          }));
          visibleList = list.slice(d.epChunk * EP_CHUNK_SIZE, (d.epChunk + 1) * EP_CHUNK_SIZE);
        } else if (chunkBar) {
          chunkBar.classList.add('hidden');
        }

        grid.innerHTML = visibleList.map((ep, i) => {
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
      document.getElementById('ep-mark-all')?.addEventListener('click', () => {
        episodes.forEach((ep) => {
          const kv = isXyurei ? ep.key : (d.kind === 'donghua' ? ep.number : ep.id);
          markEpisodeWatched(d.kind, seriesKey, kv);
        });
        drawEps();
        showToast('Semua episode ditandai sudah ditonton ✓');
      });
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
      if (/xyurei\.biz\.id|vidsrc|vidfast\.|vidlink\.|xxiku\.|multiembed\.|autoembed\.|2embed\.|embed\./i.test(u.hostname)) return url;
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
      let detectedImdb = '';
      let fetchedSubTracks = [];

      if (isXyurei) {
        if (w.kind === 'tv') {
          const parts = String(w.epParam || '1:1').split(':');
          parsedSeason = Math.max(1, parseInt(parts[0], 10) || 1);
          parsedEp = Math.max(1, parseInt(parts[1], 10) || 1);
        }
        const catItem = await fetchCatalogItemByKey(w.kind, w.seriesKey).catch(() => null);
        const rawImdbSrc = catItem
          ? `${catItem.externalId || ''} ${catItem.sourceKey || ''} ${catItem.streamUrl || ''}`
          : String(w.seriesKey || '');
        detectedImdb = rawImdbSrc.match(/tt\d+/i)?.[0] || '';
        const firstIndoSub = '';

        if (catItem) {
          if (!w.poster && catItem.poster) w.poster = catItem.poster;
          if (!w.seriesTitle || w.seriesTitle === w.seriesKey) w.seriesTitle = catItem.title;
          if (!w.episodes && w.kind !== 'movie') w.episodes = buildDefaultEpisodesForItem(catItem);
          data = { ...catItem, anime: catItem.title, episode: parsedEp, subtitle_url: firstIndoSub || catItem.subtitle_url || '' };
          servers = buildCatalogServers(catItem, { kind: w.kind, season: parsedSeason, episode: parsedEp, subIndoUrl: firstIndoSub });
        } else {
          data = { title: w.seriesTitle, poster: w.poster, episode: parsedEp, subtitle_url: firstIndoSub };
          servers = buildCatalogServers({ id: w.seriesKey, sourceKey: w.seriesKey, externalId: w.seriesKey, kind: w.kind }, { kind: w.kind, season: parsedSeason, episode: parsedEp, subIndoUrl: firstIndoSub });
        }
      } else {
        // Donghua (Odysee, Rumble, Dailymotion) & Anime (AnimeIndo) langsung dari live API
        const path = w.kind === 'donghua'
          ? API_CONFIG.endpoints.donghuaStream(w.seriesKey, w.epParam)
          : API_CONFIG.endpoints.animeStream(w.epParam);
        data = await apiGet(path);
        const rawSrvs = w.kind === 'donghua'
          ? (Array.isArray(data.servers) ? data.servers : [])
          : (Array.isArray(data.streams) ? data.streams : (Array.isArray(data.servers) ? data.servers : []));
        servers = rawSrvs.map((s, idx) => ({
          name: s.name || s.server || `Server ${idx + 1}`,
          url: s.url || s.link || '',
          kind: /\.m3u8(\?|$)/i.test(s.url || '') ? 'hls' : (/\.(mp4|webm)(\?|$)/i.test(s.url || '') ? 'mp4' : 'iframe'),
          subtitle: s.subtitle || data.subtitle_url || '',
        })).filter((s) => s.url);

        if (data.m3u8_url && !servers.some((s) => s.url === data.m3u8_url)) {
          servers.unshift({ name: 'Direct HLS (Sub Indo)', url: data.m3u8_url, kind: 'hls', subtitle: data.subtitle_url || '' });
        }
      }
      w.streamData = data;

      const savedPrefSrv = w.preferredServer || getServerPref(w.kind, w.seriesKey);
      if (savedPrefSrv && servers.length) {
        const pref = savedPrefSrv.toLowerCase();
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
      let outroTriggered = false;
      let xpClaimedThisView = false;
      const smartOutroSec = w.kind === 'donghua' ? 900 : w.kind === 'tv' ? 2520 : 1320;
      watchTimer = setInterval(() => {
        if (state.route !== 'watch' || document.hidden) return;
        elapsedSec += 1;
        if (elapsedSec % 5 === 0) saveWatchProgress();
        if (!xpClaimedThisView && elapsedSec >= 120) {
          xpClaimedThisView = true;
          awardXP(EPISODE_XP, epKey);
          markEpisodeWatched(w.kind, w.seriesKey, w.epParam || epNumStr);
          const activeUser = getSession();
          if (activeUser) recordWeeklyEpisode(epKey, activeUser).catch(() => {});
        }
        if (!outroTriggered && state.autoNext && w.kind !== 'movie' && elapsedSec === smartOutroSec) {
          outroTriggered = true;
          triggerAutoNextCountdown();
        }
      }, 1000);


      const curSrv = servers[w.serverIdx] || null;
      if (w.resumeSec >= 3) showToast(`Lanjut ${epNumStr} dari ${formatDuration(w.resumeSec)}`);
      const downloads = Array.isArray(data.downloads) ? data.downloads : [];
      const curUser = getSession();
      const curRk = getRank(getStats().xp);

      root.innerHTML = `
        <div class="max-w-4xl mx-auto space-y-5">
          <div id="lights-off-backdrop" class="hidden fixed inset-0 bg-black/90 z-30 pointer-events-none transition-opacity"></div>
          <div id="watch-player-wrap" class="relative z-40 -mx-4 sm:mx-0 sm:rounded-xl overflow-hidden bg-black border-b sm:border border-white/10 ambient-cinema-glow">
            <div id="watch-aspect-box" class="watch-aspect aspect-video w-full bg-[#07060B] overflow-hidden"></div>
            <div id="custom-sub-overlay" class="sub-pos-mid" aria-live="off"></div>
            <button type="button" id="player-cc-btn" aria-label="Pilih Subtitle" title="Subtitle (CC)">
              <span class="cc-dot"></span>
              <span id="player-cc-lbl">CC</span>
            </button>
            <div id="player-cc-pop" class="hidden" role="dialog" aria-label="Menu Subtitle">
              <div class="px-3 py-2 border-b border-white/10 flex items-center justify-between gap-2">
                <div class="flex items-center gap-1.5 min-w-0">
                  <span class="text-xs font-bold text-white">Subtitle</span>
                  <span id="cc-pop-status" class="font-mono-code text-[9px] text-purple-300 truncate">Mencari...</span>
                </div>
                <button type="button" id="cc-pop-close" aria-label="Tutup" class="text-xs text-[#A6A0B8] hover:text-white px-1">✕</button>
              </div>
              <div id="player-cc-list"></div>
              <div class="px-2.5 py-2 border-t border-white/10 space-y-1.5 bg-black/30">
                <div class="flex items-center justify-between gap-1">
                  <button type="button" id="cc-play-btn" class="cc-mini-btn">▶ Sub</button>
                  <span id="cc-clock-txt" class="font-mono-code text-[10px] text-purple-200">00:00</span>
                  <div class="flex items-center gap-1">
                    <button type="button" id="cc-m05" title="Mundur 0.5 detik" class="cc-mini-btn">-0.5</button>
                    <button type="button" id="cc-p05" title="Maju 0.5 detik" class="cc-mini-btn">+0.5</button>
                    <button type="button" id="cc-sz" title="Ukuran" class="cc-mini-btn">Aa</button>
                    <button type="button" id="cc-col" title="Warna" class="cc-mini-btn">🎨</button>
                    <button type="button" id="cc-more-sync" title="Pas-kan timing" class="cc-mini-btn">🎯</button>
                  </div>
                </div>
                <div id="cc-sync-extra" class="hidden space-y-1.5 pt-1.5 border-t border-white/10">
                  <div class="flex items-center justify-between gap-1 text-[10px] text-[#A6A0B8]">
                    <span>Offset: <strong id="cc-offset-txt" class="font-mono-code text-purple-200">0.0d</strong></span>
                    <div class="flex items-center gap-1">
                      <button type="button" id="cc-m2" class="cc-mini-btn">-2d</button>
                      <button type="button" id="cc-off-rst" class="cc-mini-btn">0</button>
                      <button type="button" id="cc-p2" class="cc-mini-btn">+2d</button>
                      <button type="button" id="cc-pos" title="Posisi" class="cc-mini-btn">↕</button>
                    </div>
                  </div>
                  <div class="flex items-center gap-1">
                    <input id="cc-time-slider" type="range" min="0" max="7200" value="0" step="1" aria-label="Waktu subtitle" class="flex-1 accent-purple-500 h-1 cursor-pointer" />
                    <input id="cc-jump-inp" type="text" placeholder="mm:ss" inputmode="numeric" class="w-11 h-6 px-1 rounded bg-[#14111D] border border-white/15 font-mono-code text-[10px] text-white text-center" />
                    <button type="button" id="cc-jump-go" class="cc-mini-btn">Set</button>
                  </div>
                  <div class="space-y-1">
                    <div class="text-[9px] font-mono-code text-purple-300 uppercase">Tap dialog yang sedang diucap (Pas-kan):</div>
                    <div id="cc-cue-snap-list" class="space-y-1 max-h-24 overflow-y-auto"></div>
                  </div>
                </div>
              </div>
              <input id="inp-sub-upload" type="file" accept=".srt,.vtt,text/vtt,text/plain" class="hidden" />
            </div>
            <div id="danmaku-layer" class="absolute inset-x-0 top-2 h-24 overflow-hidden pointer-events-none z-10"></div>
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

          <div class="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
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
            <button type="button" id="btn-like-ep" class="action-pill">
              <i data-lucide="heart" class="w-4 h-4" aria-hidden="true"></i>
              <span>Suka</span>
            </button>
            <button type="button" id="btn-save-ep" class="action-pill ${fav ? 'is-on' : ''}">
              <i data-lucide="bookmark" class="w-4 h-4 ${fav ? 'fill-purple-300 text-purple-300' : ''}" aria-hidden="true"></i>
              <span>${fav ? 'Tersimpan' : 'Simpan'}</span>
            </button>
            <button type="button" id="btn-srv-pill" class="action-pill">
              <i data-lucide="server" class="w-4 h-4" aria-hidden="true"></i>
              <span>Server (${servers.length})</span>
            </button>
            <button type="button" id="btn-player-settings" class="action-pill">
              <i data-lucide="sliders-horizontal" class="w-4 h-4 text-purple-300" aria-hidden="true"></i>
              <span>Kontrol</span>
            </button>
          </div>

          ${servers.length ? `
          <section id="srv-drawer" class="panel-box p-3.5 space-y-2.5">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="font-mono-code text-[11px] uppercase text-[#A6A0B8]">Pilih Server (${servers.length})</span>
              <a id="srv-external-open" href="${esc(curSrv ? curSrv.url : '#')}" target="_blank" rel="noopener noreferrer" class="text-[11px] text-purple-300 hover:text-white underline">Tab Baru ↗</a>
            </div>
            <div id="srv-bar" class="flex gap-2 overflow-x-auto no-scrollbar pb-1">
              ${servers.map((s, i) => `<button type="button" data-si="${i}" class="srv-btn ${i === w.serverIdx ? 'is-active' : ''}">${esc(s.name || `Server ${i + 1}`)}</button>`).join('')}
            </div>
            <p class="text-[11px] text-[#726C85] leading-snug">Subtitle otomatis ada di tombol <strong class="text-purple-300">CC</strong> pojok kanan atas layar video. Untuk streaming tanpa iklan, aktifkan Backend Proxy di Pengaturan.</p>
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

          <section id="ep-reaction-bar" class="panel-box p-3.5 space-y-2">
            <div class="text-[11px] font-mono-code uppercase text-[#A6A0B8]">Reaksi Penonton</div>
            <div id="ep-reaction-pills" class="flex flex-wrap gap-2"></div>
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
            <form id="comment-form" class="space-y-2 pt-2">
              <div class="flex items-center gap-2">
                <input id="comment-inp" type="text" placeholder="${curUser ? 'Tulis komentar...' : 'Masuk akun untuk tulis komentar...'}" class="flex-1 min-h-[44px] px-4 py-2 rounded-full bg-[#14111D] border border-white/12 focus:border-purple-500 text-sm text-white placeholder:text-[#726C85]" />
                <button type="submit" aria-label="Kirim komentar" class="w-11 h-11 rounded-full bg-[#1B1728] hover:bg-[#6D28D9] border border-white/12 flex items-center justify-center text-[#EEEEEE] transition-colors shrink-0">
                  <i data-lucide="send" class="w-4 h-4" aria-hidden="true"></i>
                </button>
              </div>
              <label class="inline-flex items-center gap-1.5 text-xs text-[#A6A0B8] cursor-pointer pl-2">
                <input id="comment-spoiler-chk" type="checkbox" class="rounded accent-purple-600" />
                <span>Tandai sebagai Spoiler (otomatis di-blur)</span>
              </label>
            </form>
          </section>
        </div>
      `;
      icons();

      async function mountWatchStage(srv) {
        destroyHls();
        const stage = document.querySelector('#watch-player-wrap .watch-aspect');
        if (!stage) return;
        if (!srv) {
          stage.innerHTML = `<div class="w-full h-full flex items-center justify-center text-sm text-[#A6A0B8] p-6">Server tidak tersedia untuk episode ini.</div>`;
          return;
        }

        if (srv.kind === 'proxy-resolve') {
          stage.innerHTML = `
            <div class="w-full h-full flex flex-col items-center justify-center gap-2.5 text-center p-6 bg-[#07060B]">
              <div class="w-8 h-8 rounded-full border-2 border-purple-400 border-t-transparent animate-spin"></div>
              <div class="text-xs font-semibold text-white">Mengambil stream bebas iklan via Proxy...</div>
              <div class="text-[11px] text-[#A6A0B8]">Otomatis pindah ke server backup jika belum tersedia</div>
            </div>
          `;
          const resolved = await resolveStreamViaProxy({
            imdb: srv.imdb || detectedImdb,
            kind: srv.mediaKind || w.kind,
            season: srv.season || parsedSeason,
            episode: srv.episode || parsedEp,
            embed: srv.embed || '',
          });
          if (state.route !== 'watch' || state.watch !== w) return;
          if (resolved && resolved.proxiedUrl) {
            const resolvedSrv = {
              ...srv,
              kind: resolved.kind === 'mp4' ? 'mp4' : 'hls',
              url: resolved.proxiedUrl,
              name: `⚡ ${resolved.provider || 'Proxy HD'} · Bebas Iklan`,
            };
            const badge = document.getElementById('active-srv-badge');
            if (badge) badge.textContent = resolvedSrv.name.slice(0, 28);
            showToast(`Bebas Iklan aktif (${resolved.provider || 'Proxy HD'})!`);
            return mountWatchStage(resolvedSrv);
          }
          // Seamless fallback ke server berikutnya (VidFast / VidSrc.party / VidSrc.pk)
          const fbIdx = servers.findIndex((s) => s.kind !== 'proxy-resolve');
          if (fbIdx >= 0) {
            w.serverIdx = fbIdx;
            const fbSrv = servers[fbIdx];
            const badge = document.getElementById('active-srv-badge');
            if (badge) badge.textContent = (fbSrv.name || 'HD').slice(0, 26);
            document.querySelectorAll('#srv-bar [data-si]').forEach((b) =>
              b.classList.toggle('is-active', parseInt(b.dataset.si, 10) === fbIdx)
            );
            showToast(`Direct .m3u8 kosong, beralih ke ${fbSrv.name}`);
            return mountWatchStage(fbSrv);
          }
          stage.innerHTML = `<div class="w-full h-full flex items-center justify-center text-sm text-[#A6A0B8] p-6">Stream belum tersedia untuk judul ini.</div>`;
          return;
        }

        if (srv.kind === 'mp4' && srv.url) {
          stage.innerHTML = `<video id="watch-video" src="${esc(srv.url)}" controls playsinline autoplay crossorigin="anonymous" class="w-full h-full bg-black"></video>`;
          const extLink = document.getElementById('srv-external-open');
          if (extLink && srv.url) extLink.href = srv.url;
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
          video.addEventListener('ended', () => {
            if (!video.isConnected || state.watch !== w) return;
            awardXP(EPISODE_XP, epKey);
            markEpisodeWatched(w.kind, w.seriesKey, w.epParam || epNumStr);
            recordWeeklyEpisode(epKey, curUser).catch(() => showToast('XP ranking gagal disimpan.'));

            if (state.autoNext) triggerAutoNextCountdown();
          });
          video.addEventListener('timeupdate', () => {
            if (!outroTriggered && state.autoNext && w.kind !== 'movie' && Number.isFinite(video.duration) && video.duration > 90 && (video.duration - video.currentTime) <= 20) {
              outroTriggered = true;
              triggerAutoNextCountdown();
            }
          });

          let lastTapTs = 0;
          video.addEventListener('touchend', (ev) => {
            const now = Date.now();
            if (now - lastTapTs < 300) {
              const rect = video.getBoundingClientRect();
              const tapX = ev.changedTouches[0]?.clientX || 0;
              const isLeft = (tapX - rect.left) < rect.width * 0.45;
              const delta = isLeft ? -10 : 10;
              video.currentTime = Math.max(0, Math.min(video.duration || 99999, video.currentTime + delta));
              haptic(10);
              const badge = document.createElement('div');
              badge.className = 'seek-ripple-badge';
              badge.style[isLeft ? 'left' : 'right'] = '16%';
              badge.textContent = isLeft ? '⏪ -10d' : '+10d ⏩';
              document.getElementById('watch-player-wrap')?.appendChild(badge);
              setTimeout(() => badge.remove(), 680);
            }
            lastTapTs = now;
          }, { passive: true });

          if (window.Hls && window.Hls.isSupported()) {
            activeHls = new window.Hls();
            let retriedProxy = false;
            activeHls.on(window.Hls.Events.ERROR, (_ev, errData) => {
              if (!retriedProxy && errData && errData.fatal && getProxyBaseUrl() && !String(srv.url).startsWith(getProxyBaseUrl())) {
                retriedProxy = true;
                activeHls.loadSource(wrapStreamWithProxy(srv.url));
              }
            });
            activeHls.loadSource(srv.url);
            activeHls.attachMedia(video);
          } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
            video.src = srv.url;
          }
          return;
        }
        stage.innerHTML = `<iframe id="watch-iframe" src="${esc(appendStartTime(srv.url, w.resumeSec))}" title="${esc(seriesTitle)}" class="w-full h-full border-0" allow="autoplay; fullscreen; picture-in-picture; encrypted-media; screen-wake-lock" allowfullscreen webkitallowfullscreen mozallowfullscreen referrerpolicy="origin"></iframe>`;
        const extLink = document.getElementById('srv-external-open');
        if (extLink && srv.url) extLink.href = srv.url;
      }

      applyAmbientColorFromPoster(data.poster || w.poster, seriesTitle);
      mountWatchStage(curSrv);

      // ==================== IN-PLAYER PRECISION AUTO-SYNC CC ENGINE ====================
      (() => {
        stopSubEngine();
        const subPrefs = loadJSON('7h_v3_sub_prefs', { on: true, size: 'md', pos: 'low', col: 'white' });
        const offsetMap = loadJSON('7h_v3_sub_offsets', {});
        const overlayEl = document.getElementById('custom-sub-overlay');
        const ccBtn = document.getElementById('player-cc-btn');
        const ccLbl = document.getElementById('player-cc-lbl');
        const ccPop = document.getElementById('player-cc-pop');
        const ccList = document.getElementById('player-cc-list');
        const ccStatus = document.getElementById('cc-pop-status');
        const ccPlayBtn = document.getElementById('cc-play-btn');
        const ccClock = document.getElementById('cc-clock-txt');
        const ccSlider = document.getElementById('cc-time-slider');
        const ccSyncExtra = document.getElementById('cc-sync-extra');
        const ccOffsetTxt = document.getElementById('cc-offset-txt');
        const ccSnapList = document.getElementById('cc-cue-snap-list');

        let tracks = [];
        let activeTrackId = 'off';
        let subCues = [];
        let syncMode = 'manual'; // 'native' | 'auto' | 'manual'
        let baseVideoTime = Math.max(0, Number(w.resumeSec) || 0);
        let basePerfMs = performance.now();
        let subRunning = false;
        let subOffset = 0; // offset dalam detik (tetap awet saat Auto-Sync update!)
        let lastRenderedText = null;
        let lastSnapAnchor = -1;
        let translateJobId = 0;

        function saveSubPrefs() { saveJSON('7h_v3_sub_prefs', subPrefs); }
        function getOffsetKey(tid) { return `${epKey}:${tid || activeTrackId}`; }
        function saveCurrentOffset() {
          offsetMap[getOffsetKey()] = Number(subOffset.toFixed(2));
          const ks = Object.keys(offsetMap);
          if (ks.length > 80) delete offsetMap[ks[0]];
          saveJSON('7h_v3_sub_offsets', offsetMap);
          updateOffsetUI();
        }
        function updateOffsetUI() {
          if (!ccOffsetTxt) return;
          const sign = subOffset > 0 ? '+' : '';
          ccOffsetTxt.textContent = `${sign}${subOffset.toFixed(1)}d`;
        }

        function getVideoTimeNow() {
          const nativeVid = document.getElementById('watch-video');
          if (nativeVid && Number.isFinite(nativeVid.currentTime)) {
            syncMode = 'native';
            baseVideoTime = nativeVid.currentTime;
            basePerfMs = performance.now();
            subRunning = !nativeVid.paused;
            return baseVideoTime;
          }
          if (!subRunning) return baseVideoTime;
          return Math.max(0, baseVideoTime + (performance.now() - basePerfMs) / 1000);
        }

        function getEffectiveSubTime() {
          return Math.max(0, getVideoTimeNow() + subOffset);
        }

        function setManualVideoTime(sec, autoStart = null) {
          baseVideoTime = Math.max(0, Number(sec) || 0);
          basePerfMs = performance.now();
          if (autoStart !== null) subRunning = Boolean(autoStart);
          updatePlayUI();
          lastSnapAnchor = -1;
          paintSubNow();
        }

        function updateCCBadge() {
          if (!ccBtn || !ccLbl) return;
          const activeTr = tracks.find((t) => t.id === activeTrackId);
          const isOn = Boolean(subPrefs.on && activeTrackId !== 'off' && subCues.length);
          ccBtn.classList.toggle('is-active', isOn);
          const syncIcon = syncMode === 'auto' || syncMode === 'native' ? '⚡' : '';
          ccLbl.textContent = isOn ? `CC·${activeTr?.short || 'ID'}${syncIcon}` : 'CC';
        }

        function updateStatusLabel() {
          if (!ccStatus) return;
          if (!subCues.length) return;
          if (syncMode === 'auto' || syncMode === 'native') {
            ccStatus.textContent = '⚡ Auto-Sync Pas';
            ccStatus.className = 'font-mono-code text-[9px] text-emerald-300 truncate';
          } else {
            ccStatus.textContent = subRunning ? '● Jalan (Manual)' : '⏸ Jeda (Manual)';
            ccStatus.className = 'font-mono-code text-[9px] text-amber-300 truncate';
          }
        }

        function applyOverlayPos() {
          if (!overlayEl) return;
          overlayEl.classList.remove('sub-pos-low', 'sub-pos-mid', 'sub-pos-top');
          overlayEl.classList.add(`sub-pos-${subPrefs.pos || 'low'}`);
        }

        function updatePlayUI() {
          if (!ccPlayBtn) return;
          if (syncMode === 'auto' || syncMode === 'native') {
            ccPlayBtn.textContent = subRunning ? '⚡ Sync' : '⏸ Sync';
            ccPlayBtn.classList.toggle('is-on', subRunning);
          } else {
            ccPlayBtn.textContent = subRunning ? '⏸ Sub' : '▶ Sub';
            ccPlayBtn.classList.toggle('is-on', subRunning);
          }
          updateStatusLabel();
        }

        function findCueIndex(sec) {
          if (!subCues.length) return -1;
          let lo = 0, hi = subCues.length - 1;
          while (lo <= hi) {
            const mid = (lo + hi) >> 1;
            const c = subCues[mid];
            if (sec < c.start) hi = mid - 1;
            else if (sec > c.end) lo = mid + 1;
            else return mid;
          }
          return -1;
        }

        function findNearestCueIndex(sec) {
          if (!subCues.length) return 0;
          let lo = 0, hi = subCues.length - 1;
          while (lo < hi) {
            const mid = (lo + hi) >> 1;
            if (subCues[mid].end < sec) lo = mid + 1;
            else hi = mid;
          }
          return lo;
        }

        function renderDialogSnapList(sec) {
          if (!ccSnapList || !ccSyncExtra || ccSyncExtra.classList.contains('hidden')) return;
          if (!subCues.length) {
            ccSnapList.innerHTML = `<div class="text-[10px] text-[#726C85]">Belum ada track subtitle.</div>`;
            return;
          }
          const nearIdx = findNearestCueIndex(sec);
          if (nearIdx === lastSnapAnchor) return;
          lastSnapAnchor = nearIdx;
          const start = Math.max(0, nearIdx - 1);
          const end = Math.min(subCues.length, nearIdx + 3);
          const slice = subCues.slice(start, end);
          ccSnapList.innerHTML = slice.map((c, idx) => {
            const realIdx = start + idx;
            const isNow = sec >= c.start && sec <= c.end;
            return `
              <button type="button" data-snap-idx="${realIdx}" class="cc-cue-snap ${isNow ? 'is-now' : ''}">
                <span class="font-mono-code text-[9px] text-purple-300 shrink-0">${formatDuration(c.start)}</span>
                <span class="truncate">${esc(c.text.replace(/\n/g, ' '))}</span>
              </button>
            `;
          }).join('');
          ccSnapList.querySelectorAll('[data-snap-idx]').forEach((b) => {
            b.addEventListener('click', () => {
              const targetCue = subCues[parseInt(b.dataset.snapIdx, 10)];
              if (!targetCue) return;
              if (syncMode === 'auto' || syncMode === 'native') {
                // Di mode Auto-Sync, hitung offset presisi terhadap jam video asli!
                subOffset = targetCue.start - getVideoTimeNow();
                saveCurrentOffset();
              } else {
                // Di mode Manual, langsung pas-kan jam subtitle ke awal dialog ini & jalankan!
                subOffset = 0;
                saveCurrentOffset();
                setManualVideoTime(targetCue.start, true);
              }
              lastRenderedText = null;
              lastSnapAnchor = -1;
              paintSubNow();
              showToast(`Subtitle pas di ${formatDuration(targetCue.start)}!`);
            });
          });
        }

        function paintSubNow() {
          const effSec = getEffectiveSubTime();
          if (ccClock) ccClock.textContent = formatDuration(effSec);
          if (ccSlider && document.activeElement !== ccSlider) {
            ccSlider.value = String(Math.min(Number(ccSlider.max) || 7200, Math.floor(effSec)));
          }
          const activeIdx = findCueIndex(effSec);
          const cue = activeIdx >= 0 ? subCues[activeIdx] : null;
          const nextTxt = (subPrefs.on && activeTrackId !== 'off' && cue) ? cue.text : '';
          if (overlayEl && nextTxt !== lastRenderedText) {
            lastRenderedText = nextTxt;
            overlayEl.innerHTML = nextTxt
              ? `<span class="custom-sub-cue sub-sz-${subPrefs.size || 'md'} sub-col-${subPrefs.col || 'white'}">${esc(nextTxt)}</span>`
              : '';
          }
          renderDialogSnapList(effSec);
        }

        function renderTrackMenu() {
          if (!ccList) return;
          const offRow = `
            <button type="button" data-cc-pick="off" class="cc-opt-btn ${(!subPrefs.on || activeTrackId === 'off') ? 'is-picked' : ''}">
              <span>Mati (Off)</span>
              ${(!subPrefs.on || activeTrackId === 'off') ? '<span>✓</span>' : ''}
            </button>
          `;
          const trackRows = tracks.map((tr) => {
            const picked = subPrefs.on && activeTrackId === tr.id;
            return `
              <button type="button" data-cc-pick="${esc(tr.id)}" class="cc-opt-btn ${picked ? 'is-picked' : ''}">
                <span class="truncate">${esc(tr.label)}</span>
                ${picked ? '<span>✓</span>' : ''}
              </button>
            `;
          }).join('');
          const uploadRow = `
            <label for="inp-sub-upload" class="cc-opt-btn border-t border-white/10 mt-1 pt-1.5 text-purple-200">
              <span>📂 Upload .SRT / .VTT</span>
              <span>+</span>
            </label>
          `;
          ccList.innerHTML = offRow + trackRows + uploadRow;
          ccList.querySelectorAll('[data-cc-pick]').forEach((btn) => {
            btn.addEventListener('click', () => {
              const id = btn.dataset.ccPick;
              if (id === 'off') {
                subPrefs.on = false;
                activeTrackId = 'off';
                saveSubPrefs();
                lastRenderedText = null;
                paintSubNow();
                updateCCBadge();
                renderTrackMenu();
                ccPop?.classList.add('hidden');
                ccBtn?.classList.remove('is-open');
                return;
              }
              const tr = tracks.find((t) => t.id === id);
              if (tr) {
                selectAndLoadTrack(tr, true);
                ccPop?.classList.add('hidden');
                ccBtn?.classList.remove('is-open');
              }
            });
          });
        }

        async function runBackgroundIndoTranslate(cuesRef, jobId) {
          if (!cuesRef.length) return;
          const BATCH = 20;
          const nowSec = getEffectiveSubTime();
          const startIdx = Math.max(0, cuesRef.findIndex((c) => c.end >= nowSec) - 2);
          const order = [];
          for (let i = startIdx; i < cuesRef.length; i += BATCH) order.push(i);
          for (let i = 0; i < startIdx; i += BATCH) order.push(i);

          for (const idx of order) {
            if (translateJobId !== jobId || state.route !== 'watch') return;
            const slice = cuesRef.slice(idx, idx + BATCH).filter((c) => !c._translated);
            if (!slice.length) continue;
            await translateCueBatchToIndo(slice);
            if (translateJobId !== jobId || state.route !== 'watch') return;
            lastRenderedText = null;
            lastSnapAnchor = -1;
            paintSubNow();
          }
          if (translateJobId === jobId) updateStatusLabel();
        }

        async function selectAndLoadTrack(tr, fromUser = false) {
          translateJobId += 1;
          const myJob = translateJobId;
          subPrefs.on = true;
          activeTrackId = tr.id;
          subOffset = Number(offsetMap[getOffsetKey(tr.id)]) || 0;
          updateOffsetUI();
          saveSubPrefs();
          renderTrackMenu();
          if (ccStatus) ccStatus.textContent = 'Memuat...';

          const rawCues = tr.localCues ? tr.localCues : await downloadAndParseSubtitle(tr.url);
          if (translateJobId !== myJob || state.route !== 'watch') return;

          const cues = rawCues.map((c) => ({ start: c.start, end: c.end, text: c.text, origText: c.text, _translated: !tr.autoTranslate }));
          subCues = cues;
          lastRenderedText = null;
          lastSnapAnchor = -1;

          if (cues.length) {
            const maxEnd = Math.ceil(cues[cues.length - 1].end || 7200);
            if (ccSlider) ccSlider.max = String(Math.max(300, maxEnd));
            updateCCBadge();
            updateStatusLabel();
            paintSubNow();
            if (tr.autoTranslate) {
              if (ccStatus) ccStatus.textContent = 'Menerjemahkan ID...';
              runBackgroundIndoTranslate(cues, myJob);
            }
            if (fromUser) showToast(`Subtitle: ${tr.label}`);
          } else {
            if (ccStatus) ccStatus.textContent = 'Gagal muat track';
            updateCCBadge();
            if (!fromUser) {
              const nextIdx = tracks.findIndex((x) => x.id === tr.id) + 1;
              if (nextIdx > 0 && nextIdx < tracks.length) {
                selectAndLoadTrack(tracks[nextIdx], false);
              }
            }
          }
        }

        // High-precision 50ms loop (20Hz) with drift-free performance.now()
        subTickTimer = setInterval(() => {
          if (state.route !== 'watch') { stopSubEngine(); return; }
          paintSubNow();
        }, 50);

        // Full postMessage Auto-Sync listener: VidFast, VidSrc.party, VidLink, Braflix, JWPlayer, Plyr
        subMsgHandler = (ev) => {
          if (state.route !== 'watch') return;
          try {
            const raw = typeof ev.data === 'string' ? JSON.parse(ev.data) : ev.data;
            if (!raw || typeof raw !== 'object') return;

            // 1. Standard PLAYER_EVENT (VidFast, VidSrc.party, VidLink, Braflix)
            if (raw.type === 'PLAYER_EVENT' && raw.data) {
              const evName = String(raw.data.event || '').toLowerCase();
              const ct = Number(raw.data.currentTime);
              const dur = Number(raw.data.duration);
              if (Number.isFinite(dur) && dur > 60 && ccSlider) ccSlider.max = String(Math.ceil(dur));
              if (Number.isFinite(ct) && ct >= 0) {
                syncMode = 'auto';
                baseVideoTime = ct;
                basePerfMs = performance.now();
                if (evName === 'pause' || evName === 'ended' || evName === 'waiting' || evName === 'buffering') {
                  subRunning = false;
                } else if (evName === 'play' || evName === 'playing' || evName === 'timeupdate') {
                  subRunning = true;
                }
                updateCCBadge();
                updatePlayUI();
                paintSubNow();
              }
              return;
            }

            // 2. VidSrc.party PLAYER_PHASE (detect playing/paused/failed)
            if (raw.type === 'PLAYER_PHASE' && raw.data) {
              const ph = String(raw.data.phase || '').toLowerCase();
              if (ph === 'playing') {
                syncMode = 'auto';
                basePerfMs = performance.now();
                subRunning = true;
                updateCCBadge();
                updatePlayUI();
              }
              return;
            }

            // 3. MEDIA_DATA progress payload
            if (raw.type === 'MEDIA_DATA' && raw.data && typeof raw.data === 'object') {
              const entries = Object.values(raw.data);
              const first = entries.find((x) => x && x.progress && Number.isFinite(Number(x.progress.watched)));
              if (first) {
                const ct = Number(first.progress.watched);
                syncMode = 'auto';
                baseVideoTime = ct;
                basePerfMs = performance.now();
                subRunning = true;
                updateCCBadge();
                updatePlayUI();
                paintSubNow();
              }
              return;
            }

            // 4. Generic player currentTime / time messages
            const genericCt = Number(raw.currentTime ?? raw.time ?? raw.data?.progress?.watched);
            if (Number.isFinite(genericCt) && genericCt >= 0) {
              syncMode = 'auto';
              baseVideoTime = genericCt;
              basePerfMs = performance.now();
              if (raw.paused === true || raw.event === 'pause') subRunning = false;
              else if (raw.paused === false || raw.event === 'play' || raw.event === 'timeupdate') subRunning = true;
              updateCCBadge();
              updatePlayUI();
              paintSubNow();
            }
          } catch {}
        };
        window.addEventListener('message', subMsgHandler);

        // Fallback untuk server tanpa postMessage (VidSrc.pk): mulai halus saat iframe diklik pertama kali
        subBlurHandler = () => {
          if (state.route !== 'watch' || syncMode !== 'manual' || subRunning || !subCues.length) return;
          const ifr = document.getElementById('watch-iframe');
          if (ifr && document.activeElement === ifr) {
            basePerfMs = performance.now();
            subRunning = true;
            updatePlayUI();
          }
        };
        window.addEventListener('blur', subBlurHandler);

        // Reset syncMode cleanly when switching server
        const origMountTrigger = document.getElementById('srv-bar');
        origMountTrigger?.addEventListener('click', (e) => {
          if (!e.target.closest('[data-si]')) return;
          syncMode = 'manual';
          baseVideoTime = 0;
          basePerfMs = performance.now();
          subRunning = false;
          updateCCBadge();
          updatePlayUI();
          paintSubNow();
        });

        ccBtn?.addEventListener('click', (e) => {
          e.stopPropagation();
          const opening = ccPop?.classList.contains('hidden');
          ccPop?.classList.toggle('hidden', !opening);
          ccBtn.classList.toggle('is-open', opening);
          if (opening) {
            lastSnapAnchor = -1;
            paintSubNow();
          }
        });
        document.getElementById('cc-pop-close')?.addEventListener('click', () => {
          ccPop?.classList.add('hidden');
          ccBtn?.classList.remove('is-open');
        });
        subDocClickHandler = (e) => {
          if (!ccPop || ccPop.classList.contains('hidden')) return;
          if (!ccPop.contains(e.target) && e.target !== ccBtn && !ccBtn?.contains(e.target)) {
            ccPop.classList.add('hidden');
            ccBtn?.classList.remove('is-open');
          }
        };
        document.addEventListener('click', subDocClickHandler);

        ccPlayBtn?.addEventListener('click', () => {
          if (syncMode === 'auto' || syncMode === 'native') {
            showToast('Mode Auto-Sync aktif — otomatis ikut video!');
            return;
          }
          if (subRunning) {
            baseVideoTime = getVideoTimeNow();
            subRunning = false;
          } else {
            basePerfMs = performance.now();
            subRunning = true;
          }
          updatePlayUI();
        });

        const shiftOffset = (delta) => {
          subOffset = Number((subOffset + delta).toFixed(2));
          saveCurrentOffset();
          lastRenderedText = null;
          lastSnapAnchor = -1;
          paintSubNow();
          showToast(`Timing subtitle ${subOffset >= 0 ? '+' : ''}${subOffset.toFixed(1)}d`);
        };
        document.getElementById('cc-m05')?.addEventListener('click', () => shiftOffset(-0.5));
        document.getElementById('cc-p05')?.addEventListener('click', () => shiftOffset(0.5));
        document.getElementById('cc-m2')?.addEventListener('click', () => shiftOffset(-2));
        document.getElementById('cc-p2')?.addEventListener('click', () => shiftOffset(2));
        document.getElementById('cc-off-rst')?.addEventListener('click', () => {
          subOffset = 0;
          saveCurrentOffset();
          lastRenderedText = null;
          lastSnapAnchor = -1;
          paintSubNow();
          showToast('Offset subtitle direset ke 0.0d');
        });

        document.getElementById('cc-more-sync')?.addEventListener('click', () => {
          ccSyncExtra?.classList.toggle('hidden');
          lastSnapAnchor = -1;
          paintSubNow();
        });

        ccSlider?.addEventListener('input', (e) => {
          const v = parseFloat(e.target.value) || 0;
          if (syncMode === 'auto' || syncMode === 'native') {
            subOffset = v - getVideoTimeNow();
            saveCurrentOffset();
          } else {
            setManualVideoTime(v);
          }
          lastSnapAnchor = -1;
          paintSubNow();
        });

        document.getElementById('cc-jump-go')?.addEventListener('click', () => {
          const raw = String(document.getElementById('cc-jump-inp')?.value || '').trim();
          if (!raw) return;
          const p = raw.split(':').map((x) => parseInt(x, 10));
          let s = NaN;
          if (p.length === 3 && p.every(Number.isFinite)) s = p[0] * 3600 + p[1] * 60 + p[2];
          else if (p.length === 2 && p.every(Number.isFinite)) s = p[0] * 60 + p[1];
          else if (p.length === 1 && Number.isFinite(p[0])) s = p[0] * 60;
          if (!Number.isFinite(s)) return;
          if (syncMode === 'auto' || syncMode === 'native') {
            subOffset = s - getVideoTimeNow();
            saveCurrentOffset();
            paintSubNow();
          } else {
            subOffset = 0;
            saveCurrentOffset();
            setManualVideoTime(s, true);
          }
          showToast(`Subtitle pas di ${formatDuration(s)}`);
        });

        document.getElementById('cc-sz')?.addEventListener('click', () => {
          const o = ['sm', 'md', 'lg'];
          subPrefs.size = o[(o.indexOf(subPrefs.size) + 1) % o.length];
          saveSubPrefs(); lastRenderedText = null; paintSubNow();
        });
        document.getElementById('cc-pos')?.addEventListener('click', () => {
          const o = ['low', 'mid', 'top'];
          subPrefs.pos = o[(o.indexOf(subPrefs.pos) + 1) % o.length];
          saveSubPrefs(); applyOverlayPos();
        });
        document.getElementById('cc-col')?.addEventListener('click', () => {
          subPrefs.col = subPrefs.col === 'yellow' ? 'white' : 'yellow';
          saveSubPrefs(); lastRenderedText = null; paintSubNow();
        });
        document.getElementById('inp-sub-upload')?.addEventListener('change', (e) => {
          const file = e.target.files?.[0];
          if (!file) return;
          const reader = new FileReader();
          reader.onload = () => {
            const parsed = parseSubtitleText(String(reader.result || ''));
            if (!parsed.length) { showToast('File .SRT/.VTT tidak terbaca.'); return; }
            const customTr = { id: `local_${Date.now()}`, label: `📄 ${file.name.slice(0, 22)}`, short: 'FILE', lang: 'ind', localCues: parsed, autoTranslate: false };
            tracks.unshift(customTr);
            selectAndLoadTrack(customTr, true);
            ccPop?.classList.add('hidden');
            ccBtn?.classList.remove('is-open');
          };
          reader.readAsText(file);
        });

        applyOverlayPos();
        updateOffsetUI();
        updatePlayUI();
        renderTrackMenu();

        // Background auto-discovery subtitle Indonesia
        (async () => {
          let imdb = detectedImdb;
          if (!imdb && (isXyurei || w.kind === 'anime')) {
            imdb = await resolveImdbIdByTitle(seriesTitle, w.kind === 'movie' ? 'movie' : 'tv');
          }
          if (state.route !== 'watch') return;

          const found = imdb
            ? await fetchSubtitleTracks(imdb, w.kind === 'movie' ? 'movie' : 'tv', parsedSeason, parsedEp)
            : [];
          if (state.route !== 'watch') return;

          if (data.subtitle_url && !found.some((t) => t.url === data.subtitle_url)) {
            found.unshift({ id: 'ep_sub', label: '🇮🇩 Sub Indo (Bawaan)', short: 'ID', lang: 'ind', url: data.subtitle_url, autoTranslate: false });
          }

          tracks = found;
          renderTrackMenu();

          if (tracks.length) {
            const bestIndo = tracks.find((t) => t.lang === 'ind') || tracks[0];
            if (subPrefs.on) {
              await selectAndLoadTrack(bestIndo, false);
            } else {
              if (ccStatus) ccStatus.textContent = `${tracks.length} tersedia`;
            }
          } else {
            if (ccStatus) ccStatus.textContent = 'Upload .SRT';
          }
        })();
      })();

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

      const toggleCinemaMode = () => {
        state.lightsOff = !state.lightsOff;
        document.getElementById('lights-off-backdrop')?.classList.toggle('hidden', !state.lightsOff);
        showToast(state.lightsOff ? 'Mode Sinema aktif' : 'Mode Sinema mati');
      };
      w._toggleCinema = toggleCinemaMode;
      document.getElementById('btn-srv-pill').addEventListener('click', () => {
        if (!servers.length) { showToast('Tidak ada server alternatif.'); return; }
        openBottomSheet({
          title: `Pilih Server (${servers.length})`,
          subtitle: `${seriesTitle} · ${epNumStr}`,
          html: `
            <div class="space-y-2 max-h-64 overflow-y-auto">
              ${servers.map((s, idx) => `
                <button type="button" data-bs-srv="${idx}" class="w-full p-3 rounded-xl border ${idx === w.serverIdx ? 'border-purple-400 bg-[#6D28D9]/25 text-white' : 'border-white/10 bg-[#09080D] text-[#D6D1E5] hover:border-white/25'} flex items-center justify-between text-xs font-semibold">
                  <span class="truncate">${esc(s.name || `Server ${idx + 1}`)}</span>
                  ${idx === w.serverIdx ? '<span class="text-purple-300 font-mono-code text-[10px]">AKTIF</span>' : '<span class="text-[#726C85] text-[10px]">Pilih</span>'}
                </button>
              `).join('')}
            </div>
          `,
          onMount: (body) => {
            body.querySelectorAll('[data-bs-srv]').forEach((b) => {
              b.addEventListener('click', () => {
                const idx = parseInt(b.dataset.bsSrv, 10);
                const picked = servers[idx];
                if (!picked) return;
                w.serverIdx = idx;
                if (picked.name) setServerPref(w.kind, w.seriesKey, picked.name);
                saveWatchProgress();
                mountWatchStage(picked);
                const badge = document.getElementById('active-srv-badge');
                if (badge) badge.textContent = (picked.name || 'HD').slice(0, 26);
                document.querySelectorAll('#srv-bar [data-si]').forEach((sb) => sb.classList.toggle('is-active', parseInt(sb.dataset.si, 10) === idx));
                closeBottomSheet();
                showToast(`Server: ${picked.name || `Server ${idx + 1}`}`);
              });
            });
          },
        });
      });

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

      const shareCurrentEp = () => {
        const shareTxt = `Nonton ${seriesTitle} (${epNumStr}) di 7HEAVENLY`;
        if (navigator.share) navigator.share({ title: seriesTitle, text: shareTxt, url: window.location.href }).catch(() => {});
        else if (navigator.clipboard) navigator.clipboard.writeText(shareTxt).then(() => showToast('Info episode disalin!')).catch(() => showToast(shareTxt));
        else showToast('Link siap dibagikan!');
      };

      const sbar = document.getElementById('srv-bar');
      if (sbar) {
        sbar.addEventListener('click', (e) => {
          const btn = e.target.closest('[data-si]');
          if (!btn) return;
          const idx = parseInt(btn.dataset.si, 10);
          const picked = servers[idx];
          if (!picked) return;
          w.serverIdx = idx;
          if (picked.name) setServerPref(w.kind, w.seriesKey, picked.name);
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
                <div class="${getFrameClass(c.avatarFrame || 'vortex', false) || `${ringCls} w-10 h-10`}">
                  <div class="av-frame-inner w-9 h-9 rounded-full bg-[#1B1728] flex items-center justify-center font-mono-code text-xs font-bold text-white" style="background-color:${esc(c.accent || '#6D28D9')}">
                    ${c.avatar ? `<img src="${esc(c.avatar)}" alt="" class="w-full h-full object-cover" />` : esc((c.user || '7H').slice(0, 2).toUpperCase())}
                  </div>
                </div>
                <span class="w-4 h-4 rounded-full bg-[#0B0A0F] border border-amber-400/70 flex items-center justify-center absolute -bottom-0.5 -right-0.5 text-[8px] text-[#E5C07B] z-10">◆</span>
              </div>
              <div class="min-w-0 flex-1 space-y-1">
                <div class="flex items-center gap-1.5 flex-wrap">
                  <span class="text-sm font-bold ${getNameStyleClass(c.nameStyle)}">${esc(c.user)}</span>
                  ${c.titleBadge ? `<span class="role-pill-gloss px-1.5 py-0.2 rounded bg-purple-500/25 border border-purple-400/40 font-mono-code text-[9px] text-purple-200">${esc(c.titleBadge)}</span>` : ''}
                  <span class="text-xs text-[#E5C07B]">◆</span>
                </div>
                <div class="flex items-center gap-2">
                  <span class="px-1.5 py-0.5 rounded border font-mono-code text-[10px] font-semibold ${badgeCls}">Lv.${c.level || 1} · ${esc(c.grade || 'F')}</span>
                  <span class="text-[11px] text-[#726C85]">· ${esc(formatRelativeTime(c.createdAt, c.at))}</span>
                  ${c.spoiler ? `<span class="px-1.5 py-0.2 rounded bg-rose-500/20 text-rose-300 font-mono-code text-[9px]">SPOILER (Klik buka)</span>` : ''}
                </div>
                <p onclick="this.classList.add('is-revealed')" class="text-sm text-[#EEEEEE] leading-relaxed pt-0.5 ${c.spoiler ? 'spoiler-blur' : ''}">${esc(c.text)}</p>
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

      let danmakuOn = loadJSON('7h_v3_danmaku_on', true);
      if (!danmakuOn) document.getElementById('danmaku-layer')?.classList.add('hidden');

      function spawnDanmaku(txt) {
        const layer = document.getElementById('danmaku-layer');
        if (!layer || !danmakuOn || layer.classList.contains('hidden') || document.body.classList.contains('low-data-mode')) return;
        if (layer.children.length >= 2) return;
        const el = document.createElement('div');
        el.className = 'danmaku-item';
        el.style.top = `${Math.floor(Math.random() * 64) + 6}px`;
        el.textContent = String(txt || '').slice(0, 72);
        layer.appendChild(el);
        setTimeout(() => el.remove(), 9200);
      }

      let danmakuCursor = 0;
      const fireNextCommunityDanmaku = () => {
        if (state.route !== 'watch' || document.hidden || !danmakuOn) return;
        const pool = getComments(epKey).filter((c) => !c.spoiler && c.text).map((c) => `${c.user}: ${c.text}`);
        if (!pool.length) return;
        spawnDanmaku(pool[danmakuCursor % pool.length]);
        danmakuCursor += 1;
      };
      stopDanmakuBoot();
      danmakuBootTimer = setTimeout(fireNextCommunityDanmaku, 2200);
      danmakuLoopTimer = setInterval(fireNextCommunityDanmaku, 7500);

      function triggerAutoNextCountdown() {
        const nextBtn = document.getElementById('btn-next-ep');
        if (!nextBtn || nextBtn.disabled || typeof nextBtn.onclick !== 'function') return;
        const ov = document.getElementById('autonext-overlay');
        const cdEl = document.getElementById('autonext-countdown');
        if (!ov || !cdEl) return;
        stopAutoNextTimer();
        let left = 5;
        cdEl.textContent = `Otomatis dalam ${left}d...`;
        ov.classList.remove('hidden');
        document.getElementById('btn-autonext-now').onclick = () => {
          stopAutoNextTimer();
          ov.classList.add('hidden');
          nextBtn.onclick();
        };
        document.getElementById('btn-autonext-cancel').onclick = () => {
          stopAutoNextTimer();
          ov.classList.add('hidden');
          showToast('Auto-Next dibatalkan.');
        };
        autoNextTimer = setInterval(() => {
          left -= 1;
          if (left <= 0) {
            stopAutoNextTimer();
            ov.classList.add('hidden');
            if (state.route === 'watch') nextBtn.onclick();
          } else {
            cdEl.textContent = `Otomatis dalam ${left}d...`;
          }
        }, 1000);
      }

      function drawReactions() {
        const box = document.getElementById('ep-reaction-pills');
        if (!box) return;
        const rx = getEpReactions(epKey);
        const defs = [
          { key: 'fire', emoji: '🔥', label: 'Pecah' },
          { key: 'cry', emoji: '😭', label: 'Baper' },
          { key: 'mind', emoji: '🤯', label: 'Plot Twist' },
          { key: 'laugh', emoji: '😂', label: 'Ngakak' },
        ];
        box.innerHTML = defs.map((d) => `
          <button type="button" data-rx-type="${d.key}" class="action-pill !min-h-[34px] !py-1 !px-3 !text-xs ${rx.userPick === d.key ? 'is-on' : ''}">
            <span>${d.emoji} ${d.label}</span>
            <span class="font-mono-code font-bold text-purple-200">${rx[d.key] || 0}</span>
          </button>
        `).join('');
        box.querySelectorAll('[data-rx-type]').forEach((b) => b.addEventListener('click', () => {
          const rect = b.getBoundingClientRect();
          const emojiMap = { fire: ['🔥', '⚡'], cry: ['😭', '💧'], mind: ['🤯', '✨'], laugh: ['😂', '🤣'] };
          spawnFloatingBurst(rect.left + rect.width / 2, rect.top, emojiMap[b.dataset.rxType] || ['🔥']);
          haptic(10);
          toggleEpReaction(epKey, b.dataset.rxType);
          drawReactions();
        }));
      }
      drawReactions();

      const COLOR_GRADES = [
        { id: 'normal', label: 'Normal', cls: '' },
        { id: 'vivid', label: 'Anime+', cls: 'cg-vivid' },
        { id: 'hdr', label: 'HDR', cls: 'cg-hdr' },
        { id: 'warm', label: 'Malam', cls: 'cg-warm' },
        { id: 'bright', label: 'Terang', cls: 'cg-bright' },
      ];
      let cgIdx = Math.max(0, COLOR_GRADES.findIndex((c) => c.id === loadJSON(KEYS.colorGrade, 'normal')));
      const applyColorGrade = (silent = false) => {
        const box = document.getElementById('watch-aspect-box');
        if (!box) return;
        COLOR_GRADES.forEach((c) => { if (c.cls) box.classList.remove(c.cls); });
        const cur = COLOR_GRADES[cgIdx] || COLOR_GRADES[0];
        if (cur.cls) box.classList.add(cur.cls);
        saveJSON(KEYS.colorGrade, cur.id);
        if (!silent) showToast(`Filter Video: ${cur.label}`);
      };
      applyColorGrade(true);

      const openPlayerSettingsSheet = () => {
        const vid = document.getElementById('watch-video');
        const aspectBox = document.getElementById('watch-aspect-box');
        const zoomOn = Boolean(aspectBox?.classList.contains('zoom-fill'));
        const curCg = COLOR_GRADES[cgIdx] || COLOR_GRADES[0];
        openBottomSheet({
          title: 'Kontrol Pemutar',
          subtitle: `${seriesTitle} · ${epNumStr}`,
          html: `
            <div class="space-y-4">
              <div class="space-y-2">
                <div class="font-mono-code text-[10px] uppercase text-[#A6A0B8]">Tampilan &amp; Mode</div>
                <div class="grid grid-cols-2 gap-2">
                  <button type="button" id="ps-mini" class="p-2.5 rounded-xl bg-[#09080D] border border-white/10 hover:border-purple-400/50 text-left text-xs text-white font-semibold">🪟 Mini-Player (PiP)</button>
                  <button type="button" id="ps-cinema" class="p-2.5 rounded-xl border text-left text-xs font-semibold ${state.lightsOff ? 'bg-[#6D28D9]/25 border-purple-400 text-white' : 'bg-[#09080D] border-white/10 text-[#EEEEEE]'}">🌙 Mode Sinema: ${state.lightsOff ? 'ON' : 'OFF'}</button>
                  <button type="button" id="ps-zoom" class="p-2.5 rounded-xl border text-left text-xs font-semibold ${zoomOn ? 'bg-[#6D28D9]/25 border-purple-400 text-white' : 'bg-[#09080D] border-white/10 text-[#EEEEEE]'}">⛶ Zoom Layar: ${zoomOn ? 'Fill' : 'Fit'}</button>
                  <button type="button" id="ps-lock" class="p-2.5 rounded-xl bg-[#09080D] border border-white/10 hover:border-purple-400/50 text-left text-xs text-white font-semibold">🔒 Kunci Layar Sentuh</button>
                </div>
              </div>

              <div class="space-y-2">
                <div class="font-mono-code text-[10px] uppercase text-[#A6A0B8]">Filter Warna Sinematik</div>
                <div class="flex flex-wrap gap-1.5">
                  ${COLOR_GRADES.map((c, i) => `<button type="button" data-ps-cg="${i}" class="px-3 py-1.5 rounded-lg border text-xs font-semibold ${i === cgIdx ? 'bg-[#6D28D9]/30 border-purple-400 text-white' : 'bg-[#09080D] border-white/10 text-[#A6A0B8]'}">${c.label}</button>`).join('')}
                </div>
              </div>

              <div class="space-y-2">
                <div class="font-mono-code text-[10px] uppercase text-[#A6A0B8]">Putar &amp; Komunitas</div>
                <div class="grid grid-cols-2 gap-2">
                  ${w.kind !== 'movie' ? `<button type="button" id="ps-autonext" class="p-2.5 rounded-xl border text-left text-xs font-semibold ${state.autoNext ? 'bg-[#6D28D9]/25 border-purple-400 text-white' : 'bg-[#09080D] border-white/10 text-[#EEEEEE]'}">⏭ Auto-Next: ${state.autoNext ? 'ON' : 'OFF'}</button>` : ''}
                  <button type="button" id="ps-danmaku" class="p-2.5 rounded-xl border text-left text-xs font-semibold ${danmakuOn ? 'bg-[#6D28D9]/25 border-purple-400 text-white' : 'bg-[#09080D] border-white/10 text-[#EEEEEE]'}">💬 Danmaku: ${danmakuOn ? 'ON' : 'OFF'}</button>
                  <button type="button" id="ps-sleep" class="p-2.5 rounded-xl border text-left text-xs font-semibold ${sleepMins > 0 ? 'bg-[#6D28D9]/25 border-purple-400 text-white' : 'bg-[#09080D] border-white/10 text-[#EEEEEE]'}">⏱ Sleep Timer: ${sleepMins ? `${sleepMins}m` : 'OFF'}</button>
                  <button type="button" id="ps-queue" class="p-2.5 rounded-xl bg-[#09080D] border border-white/10 hover:border-purple-400/50 text-left text-xs text-white font-semibold">📋 Antrean (${getWatchQueue().length})</button>
                  ${vid ? `<button type="button" id="ps-skip-intro" class="p-2.5 rounded-xl bg-[#09080D] border border-amber-400/40 text-left text-xs text-amber-200 font-semibold">⏩ Skip Intro (+85d)</button>` : ''}
                  ${vid ? `<button type="button" id="ps-speed" class="p-2.5 rounded-xl bg-[#09080D] border border-white/10 text-left text-xs text-white font-semibold">⚡ Kecepatan: ${vid.playbackRate || 1}x</button>` : ''}
                </div>
              </div>

              <div class="pt-3 border-t border-white/10 flex flex-wrap gap-2">
                <button type="button" id="ps-dl" class="btn-secondary !min-h-[34px] !py-1 !px-3 !text-xs">⬇ Unduh</button>
                <button type="button" id="ps-share" class="btn-secondary !min-h-[34px] !py-1 !px-3 !text-xs">🔗 Bagikan</button>
                <button type="button" id="ps-report" class="btn-secondary !min-h-[34px] !py-1 !px-3 !text-xs text-rose-300">🚩 Lapor Rusak</button>
              </div>
            </div>
          `,
          onMount: (body) => {
            body.querySelector('#ps-mini')?.addEventListener('click', () => {
              closeBottomSheet();
              const activeSrv = servers[w.serverIdx] || curSrv;
              launchMiniPlayer({
                kind: w.kind, seriesKey: w.seriesKey, seriesTitle,
                poster: data.poster || w.poster, epParam: w.epParam, epLabel: epNumStr,
                episodes: w.episodes, resumeSec: elapsedSec, preferredServer: activeSrv?.name || '',
              }, activeSrv);
            });
            body.querySelector('#ps-cinema')?.addEventListener('click', () => {
              haptic(8); toggleCinemaMode(); openPlayerSettingsSheet();
            });
            body.querySelector('#ps-zoom')?.addEventListener('click', () => {
              haptic(8);
              const on = document.getElementById('watch-aspect-box')?.classList.toggle('zoom-fill');
              showToast(on ? 'Zoom layar penuh aktif' : 'Rasio layar normal');
              openPlayerSettingsSheet();
            });
            body.querySelector('#ps-lock')?.addEventListener('click', () => {
              closeBottomSheet();
              document.getElementById('touch-lock-banner')?.classList.remove('hidden');
              showToast('Layar sentuh dikunci');
            });
            body.querySelectorAll('[data-ps-cg]').forEach((b) => b.addEventListener('click', () => {
              haptic(8);
              cgIdx = parseInt(b.dataset.psCg, 10) || 0;
              applyColorGrade(false);
              openPlayerSettingsSheet();
            }));
            body.querySelector('#ps-autonext')?.addEventListener('click', () => {
              state.autoNext = !state.autoNext;
              saveJSON('7h_v3_autonext', state.autoNext);
              showToast(state.autoNext ? 'Auto-Next aktif' : 'Auto-Next dimatikan');
              openPlayerSettingsSheet();
            });
            body.querySelector('#ps-danmaku')?.addEventListener('click', () => {
              danmakuOn = !danmakuOn;
              saveJSON('7h_v3_danmaku_on', danmakuOn);
              document.getElementById('danmaku-layer')?.classList.toggle('hidden', !danmakuOn);
              showToast(danmakuOn ? 'Danmaku aktif' : 'Danmaku dimatikan');
              openPlayerSettingsSheet();
            });
            body.querySelector('#ps-sleep')?.addEventListener('click', () => {
              const steps = [0, 15, 30, 60];
              sleepMins = steps[(steps.indexOf(sleepMins) + 1) % steps.length];
              if (sleepTimeout) { clearTimeout(sleepTimeout); sleepTimeout = null; }
              if (sleepMins > 0) {
                showToast(`Sleep timer: ${sleepMins} menit`);
                sleepTimeout = setTimeout(() => { showToast('Sleep timer habis. Selamat istirahat!'); navigate('home'); }, sleepMins * 60000);
              } else {
                showToast('Sleep timer dimatikan');
              }
              openPlayerSettingsSheet();
            });
            body.querySelector('#ps-queue')?.addEventListener('click', openQueueSheet);
            body.querySelector('#ps-skip-intro')?.addEventListener('click', () => {
              if (vid) {
                haptic(10);
                vid.currentTime = Math.min(vid.duration || vid.currentTime + 85, vid.currentTime + 85);
                closeBottomSheet();
                showToast('Melompati Intro +85 detik');
              }
            });
            body.querySelector('#ps-speed')?.addEventListener('click', () => {
              if (!vid) return;
              const speeds = [1, 1.25, 1.5, 2, 0.75];
              const nextSpd = speeds[(speeds.indexOf(vid.playbackRate || 1) + 1) % speeds.length];
              vid.playbackRate = nextSpd;
              showToast(`Kecepatan putar: ${nextSpd}x`);
              openPlayerSettingsSheet();
            });
            body.querySelector('#ps-dl')?.addEventListener('click', () => {
              closeBottomSheet();
              const dlEl = document.getElementById('dl-drawer');
              if (dlEl) { dlEl.classList.remove('hidden'); dlEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }
            });
            body.querySelector('#ps-share')?.addEventListener('click', () => { closeBottomSheet(); shareCurrentEp(); });
            body.querySelector('#ps-report')?.addEventListener('click', async () => {
              closeBottomSheet();
              if (fbDb) {
                try { await withTimeout(fbDb.collection('broken_reports').add({ kind: w.kind, seriesKey: w.seriesKey, title: seriesTitle, ep: epNumStr, createdAt: Date.now() }), 3000); } catch {}
              }
              showToast('Laporan link terkirim! Coba pindah Server 2 sementara.');
            });
          },
        });
      };

      document.getElementById('btn-player-settings')?.addEventListener('click', openPlayerSettingsSheet);

      document.getElementById('comment-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const inp = document.getElementById('comment-inp');
        const spChk = document.getElementById('comment-spoiler-chk');
        const txt = inp.value.trim();
        if (!txt) return;
        const isSp = Boolean(spChk?.checked);
        const created = addComment(epKey, txt, isSp);
        if (created) {
          inp.value = '';
          if (spChk) spChk.checked = false;
          haptic(10);
          if (!isSp) spawnDanmaku(`${created.user}: ${txt}`);
          drawComments();
          showToast('Komentar terkirim.');
        }
      });

      const lightsBackdrop = document.getElementById('lights-off-backdrop');
      if (lightsBackdrop && state.lightsOff) lightsBackdrop.classList.remove('hidden');
      document.getElementById('btn-unlock-touch')?.addEventListener('click', () => {
        document.getElementById('touch-lock-banner')?.classList.add('hidden');
        showToast('Layar sentuh dibuka');
      });

      drawComments();
      updateWatchEpisodeNav();
      pullEpisodeSocialFromCloud(epKey, () => {
        if (state.route === 'watch') {
          drawComments();
          drawReactions();
        }
      });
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

  function renderThemeSettings() {
    return `            <div class="mt-6 pt-5 border-t border-white/10 space-y-3">
              <div class="flex items-center justify-between">
                <span class="font-mono-code text-xs uppercase text-purple-300 font-semibold">Tema Tampilan Web</span>
                <span class="text-[11px] text-[#A6A0B8]">Langsung berubah</span>
              </div>
              <div class="flex flex-wrap gap-2">
                ${[
                  { id: 'purple', name: 'Royal Purple', dot: '#7C3AED' },
                  { id: 'crimson', name: 'Crimson Blood', dot: '#E11D48' },
                  { id: 'emerald', name: 'Cyber Emerald', dot: '#10B981' },
                  { id: 'gold', name: 'Midnight Gold', dot: '#D97706' },
                  { id: 'amoled', name: 'AMOLED Black', dot: '#18181B' },
                ].map((th) => {
                  const activeTh = loadJSON(KEYS.theme, 'purple') === th.id;
                  return `<button type="button" data-set-theme="${th.id}" class="px-3 py-1.5 rounded-lg border text-xs font-medium flex items-center gap-2 ${activeTh ? 'border-white text-white bg-white/10' : 'border-white/10 text-[#A6A0B8] bg-[#0B0A0F]'}"><span class="w-3 h-3 rounded-full border border-white/25" style="background-color:${th.dot}"></span><span>${th.name}</span></button>`;
                }).join('')}
              </div>
            </div>`;
  }

  function bindThemeSettings(root, render) {
    root.querySelectorAll('[data-set-theme]').forEach((button) => {
      button.onclick = () => {
        const theme = button.dataset.setTheme;
        applySavedTheme(theme);
        showToast(`Tema ${button.textContent.trim()} aktif!`);
        render();
        root.querySelector(`[data-set-theme="${theme}"]`)?.focus();
      };
    });
  }

  function renderSettingsPage() {
    const root = document.getElementById('app-content');
    const curProxy = getProxyBaseUrl();
    root.innerHTML = `<section class="panel-box p-5 sm:p-6 max-w-3xl mx-auto space-y-6">
      <h1 class="text-2xl font-bold text-white">Pengaturan</h1>
      ${renderThemeSettings()}

      <div class="pt-5 border-t border-white/10 space-y-3">
        <div class="flex items-center justify-between gap-2 flex-wrap">
          <div>
            <div class="font-mono-code text-xs uppercase text-purple-300 font-semibold">Backend Proxy (Bebas Iklan)</div>
            <p class="text-xs text-[#A6A0B8] mt-0.5">Tempel URL Cloudflare Worker (<code class="text-purple-200">worker.js</code>) untuk aktifkan Direct .m3u8 Proxy &amp; Subtitle cepat.</p>
          </div>
          <span id="proxy-status-badge" class="px-2 py-0.5 rounded font-mono-code text-[10px] font-bold ${curProxy ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/40' : 'bg-white/5 text-[#A6A0B8] border border-white/10'}">${curProxy ? 'AKTIF' : 'BELUM DIISI'}</span>
        </div>
        <form id="settings-proxy-form" class="flex flex-col sm:flex-row gap-2">
          <input id="settings-proxy-inp" type="url" value="${esc(curProxy)}" placeholder="https://7heavenly-proxy.namalu.workers.dev" class="flex-1 min-h-[40px] px-3.5 py-2 rounded-lg bg-[#0B0A0F] border border-white/15 focus:border-purple-400 text-xs sm:text-sm text-white placeholder:text-[#726C85]" />
          <div class="flex gap-2">
            <button type="submit" class="btn-primary !min-h-[40px] !py-1 !px-4 !text-xs">Simpan &amp; Tes</button>
            ${curProxy ? `<button type="button" id="settings-proxy-clr" class="btn-secondary !min-h-[40px] !py-1 !px-3 !text-xs text-rose-300">Hapus</button>` : ''}
          </div>
        </form>
      </div>

      <div class="pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
        <label class="flex items-center gap-2 text-sm text-[#EEEEEE] cursor-pointer"><input id="settings-low-data" type="checkbox" class="accent-purple-600" ${loadJSON(KEYS.lowData, false) ? 'checked' : ''}> Mode Hemat Data</label>
        <button type="button" id="settings-profile" class="btn-secondary !text-xs">Profil &amp; Akun →</button>
      </div>
    </section>`;
    bindThemeSettings(root, renderSettingsPage);
    root.querySelector('#settings-low-data').onchange = (event) => applyLowDataMode(event.target.checked);
    root.querySelector('#settings-profile').onclick = () => navigate('profile');

    root.querySelector('#settings-proxy-clr')?.addEventListener('click', () => {
      saveJSON('7h_v3_proxy_url', '');
      showToast('URL Backend Proxy dihapus.');
      renderSettingsPage();
    });

    root.querySelector('#settings-proxy-form')?.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const raw = String(root.querySelector('#settings-proxy-inp')?.value || '').trim().replace(/\/+$/, '');
      if (!raw) {
        saveJSON('7h_v3_proxy_url', '');
        renderSettingsPage();
        return;
      }
      const badge = root.querySelector('#proxy-status-badge');
      if (badge) badge.textContent = 'MENGUJI...';
      try {
        const res = await fetch(`${raw}/health`, { headers: { Accept: 'application/json' } });
        const j = await res.json();
        if (res.ok && j && j.ok) {
          saveJSON('7h_v3_proxy_url', raw);
          showToast('Backend Proxy tersambung! Direct HD Bebas Iklan aktif.');
          renderSettingsPage();
          return;
        }
        throw new Error(`HTTP ${res.status}`);
      } catch (err) {
        if (badge) {
          badge.textContent = 'GAGAL';
          badge.className = 'px-2 py-0.5 rounded font-mono-code text-[10px] font-bold bg-rose-500/20 text-rose-300 border border-rose-400/40';
        }
        showToast(`Gagal terhubung ke Proxy (${err.message || 'cek URL worker'}).`);
      }
    });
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
    const wardrobeFields = { avatarFrame: 'Bingkai avatar', profileTitle: 'Gelar', bannerStyle: 'Banner' };
    const rewardWeek = xpWeek();
    let canWearWeeklyTitle = false;
    const titleLabel = (id) => id === 'weekly-star' ? 'Bintang Pekan Ini' : WARDROBE.profileTitle[id];
    const savedWardrobe = Object.fromEntries(Object.keys(wardrobeFields).map((key) => [key, wardrobeChoice(key, user[key])]));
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
          <div id="wardrobe-banner" data-banner="${savedWardrobe.bannerStyle}" class="relative h-36 sm:h-48 w-full overflow-hidden" style="background: ${user.banner ? '#0B0A0F' : `linear-gradient(135deg, ${accent}55 0%, #14111D 60%, #0B0A0F 100%)`}">
            ${user.banner ? `<img src="${esc(user.banner)}" alt="" class="wardrobe-gallery w-full h-full object-cover" />` : ''}
            <div class="absolute inset-0 bg-gradient-to-t from-[#14111D] via-transparent to-black/25"></div>
            <label for="inp-banner-file" class="absolute top-3 right-3 btn-secondary !min-h-[34px] !py-1 !px-3 !text-xs bg-black/70 backdrop-blur-sm cursor-pointer z-10">
              <i data-lucide="image" class="w-3.5 h-3.5 text-purple-300" aria-hidden="true"></i>
              <span>Ganti Banner</span>
            </label>
            <input id="inp-banner-file" type="file" accept="image/*" class="hidden" />
          </div>

          <div class="px-5 sm:px-7 pb-6">
            <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 -mt-10 sm:-mt-12 relative z-10">
              <div class="flex items-end gap-4">
                <div class="relative group shrink-0">
                  <div id="wardrobe-avatar" class="${getFrameClass(savedWardrobe.avatarFrame)}">
                    <div class="av-frame-inner w-20 h-20 sm:w-24 sm:h-24 rounded-2xl border-2 border-[#14111D] shadow-xl flex items-center justify-center font-mono-code text-2xl font-bold text-white" style="background-color:${accent}">
                      ${user.avatar ? `<img src="${esc(user.avatar)}" alt="${esc(user.username)}" class="w-full h-full object-cover" />` : esc(user.username.slice(0, 2).toUpperCase())}
                    </div>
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
                    <h1 class="text-xl sm:text-2xl font-bold truncate ${getNameStyleClass(user.nameStyle)}">${esc(user.username)}</h1>
                    <span class="role-pill-gloss px-2 py-0.5 rounded font-mono-code text-[11px] font-semibold text-white" style="background-color:${accent}44; border:1px solid ${accent}">Lv.${rk.level} • ${rk.tier}</span>
                    ${user.provider === 'google' ? `<span class="px-2 py-0.5 rounded bg-white/10 font-mono-code text-[10px] text-[#EEEEEE]">Google</span>` : ''}
                  </div>
                  <p id="wardrobe-title" class="wardrobe-title" ${savedWardrobe.profileTitle === 'none' ? 'hidden' : ''}>${savedWardrobe.profileTitle === 'none' ? '' : titleLabel(savedWardrobe.profileTitle)}</p>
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
            <form id="profile-wardrobe" class="profile-wardrobe" aria-labelledby="wardrobe-heading">
              <p class="hero-kicker">Aksesori profil</p>
              <h2 id="wardrobe-heading">Lemari Profil</h2>
              <p>Padukan bingkai, gelar, dan banner sebelum menyimpan.</p>
              <div id="wardrobe-preview" class="wardrobe-preview" data-banner="${savedWardrobe.bannerStyle}">
                ${user.banner ? `<img class="wardrobe-gallery wardrobe-preview-art" src="${esc(user.banner)}" alt="" />` : ''}
                <span class="wardrobe-preview-label">Pratinjau</span>
                <div class="wardrobe-preview-identity">
                  <span id="wardrobe-preview-frame" class="${getFrameClass(savedWardrobe.avatarFrame)}">
                    <span class="av-frame-inner wardrobe-preview-avatar">${user.avatar ? `<img src="${esc(user.avatar)}" alt="" />` : esc(user.username.slice(0, 2).toUpperCase())}</span>
                  </span>
                  <div><strong>${esc(user.username)}</strong><span id="wardrobe-preview-title" class="wardrobe-title">${savedWardrobe.profileTitle === 'none' ? '' : titleLabel(savedWardrobe.profileTitle)}</span></div>
                </div>
              </div>
              <div class="wardrobe-controls">
                ${Object.entries(wardrobeFields).map(([key, label]) => `<label>${label}<select name="${key}">${Object.entries(WARDROBE[key]).map(([id, name]) => `<option value="${id}" ${savedWardrobe[key] === id ? 'selected' : ''}>${name}</option>`).join('')}</select></label>`).join('')}
              </div>
              <div class="flex flex-wrap gap-2">
                <button type="submit" class="btn-primary" disabled>Simpan Aksesori</button>
                <button type="reset" class="btn-secondary" disabled>Batalkan Pratinjau</button>
              </div>
              <p id="wardrobe-status" role="status"></p>
            </form>

            <div class="mt-5 pt-5 border-t border-white/10 space-y-2">
              <div class="flex items-center justify-between font-mono-code text-xs text-[#A6A0B8]">
                <span>Total XP: <strong class="text-white">${st.xp}</strong> • Episode Ditonton: <strong class="text-white">${st.epsWatched}</strong></span>
                <span style="color:${accent}">${rk.progress}/100 XP ke Lv.${rk.level + 1}</span>
              </div>
              <div class="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                <div class="h-full transition-all duration-500 rounded-full xp-liquid-bar" style="width:${rk.progress}%; background-color:${accent}"></div>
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

            ${renderThemeSettings()}

            <div class="mt-6 pt-5 border-t border-white/10 space-y-3">
              <div class="flex items-center justify-between">
                <span class="font-mono-code text-xs uppercase text-purple-300 font-semibold">Lencana &amp; Gelar Komentar</span>
                <span class="text-[11px] text-[#A6A0B8]">Klik untuk pasang gelar</span>
              </div>
              <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                ${getUnlockedBadges().map((b) => {
                  const equipped = user.titleBadge === b.title;
                  return `
                    <button type="button" ${b.unlocked ? `data-equip-badge="${esc(b.title)}"` : 'disabled'} class="p-2.5 rounded-lg border text-left transition-colors ${equipped ? 'border-amber-400 bg-amber-500/15' : b.unlocked ? 'border-white/12 bg-[#0B0A0F] hover:border-purple-400/50' : 'border-white/5 bg-[#0B0A0F]/40 opacity-45'}">
                      <div class="flex items-center justify-between gap-1">
                        <span class="text-base">${b.icon}</span>
                        ${equipped ? `<span class="font-mono-code text-[9px] text-amber-300 font-bold">DIPAKAI</span>` : ''}
                      </div>
                      <div class="text-xs font-bold text-white mt-1 truncate">${esc(b.title)}</div>
                      <div class="text-[10px] text-[#A6A0B8] line-clamp-1">${esc(b.desc)}</div>
                    </button>
                  `;
                }).join('')}
              </div>
            </div>

            <div class="mt-6 pt-5 border-t border-white/10 space-y-3.5">
              <div class="flex items-center justify-between gap-2 flex-wrap">
                <span class="font-mono-code text-xs uppercase text-purple-300 font-semibold">7Heavenly Wrapped · Analitik</span>
                <button type="button" id="btn-share-id-card" class="btn-primary !min-h-[30px] !py-0.5 !px-3 !text-[11px]">🪪 Kartu VIP (PNG)</button>
              </div>
              ${(() => {
                const hList = getHistory();
                const totalMin = Math.max(1, Math.round(hList.reduce((acc, x) => acc + (Number(x.watchedSeconds) || 0), 0) / 60));
                const counts = { anime: 0, donghua: 0, movie: 0, tv: 0 };
                hList.forEach((x) => { if (counts[x.kind] !== undefined) counts[x.kind]++; });
                const sumC = Math.max(1, counts.anime + counts.donghua + counts.movie + counts.tv);
                const bars = [
                  { name: 'Donghua', pct: Math.round((counts.donghua / sumC) * 100), col: '#A855F7' },
                  { name: 'Anime', pct: Math.round((counts.anime / sumC) * 100), col: '#38BDF8' },
                  { name: 'Film', pct: Math.round((counts.movie / sumC) * 100), col: '#F59E0B' },
                  { name: 'Series', pct: Math.round((counts.tv / sumC) * 100), col: '#10B981' },
                ];
                return `
                  <div class="grid grid-cols-4 gap-2 text-center">
                    <div class="p-2.5 rounded-lg bg-[#09080D] border border-white/10">
                      <div class="font-mono-code text-sm sm:text-base font-bold text-white">${st.epsWatched || 0}</div>
                      <div class="text-[10px] text-[#A6A0B8]">Episode</div>
                    </div>
                    <div class="p-2.5 rounded-lg bg-[#09080D] border border-white/10">
                      <div class="font-mono-code text-sm sm:text-base font-bold text-cyan-300">${totalMin}m</div>
                      <div class="text-[10px] text-[#A6A0B8]">Durasi</div>
                    </div>
                    <div class="p-2.5 rounded-lg bg-[#09080D] border border-white/10">
                      <div class="font-mono-code text-sm sm:text-base font-bold text-purple-300">🔥 ${getDailyStreak().count}d</div>
                      <div class="text-[10px] text-[#A6A0B8]">Streak</div>
                    </div>
                    <div class="p-2.5 rounded-lg bg-[#09080D] border border-white/10">
                      <div class="font-mono-code text-sm sm:text-base font-bold text-[#E5C07B]">${getFavorites().length}</div>
                      <div class="text-[10px] text-[#A6A0B8]">Favorit</div>
                    </div>
                  </div>
                  <div class="space-y-1.5 pt-1">
                    ${bars.map((b) => `
                      <div class="flex items-center gap-2 text-[11px]">
                        <span class="w-16 text-[#A6A0B8] shrink-0">${b.name}</span>
                        <div class="flex-1 h-1.5 rounded-full bg-white/10 overflow-hidden">
                          <div class="h-full rounded-full" style="width:${Math.max(b.pct, hList.length ? 3 : 0)}%; background-color:${b.col}"></div>
                        </div>
                        <span class="w-9 text-right font-mono-code text-white">${b.pct}%</span>
                      </div>
                    `).join('')}
                  </div>
                `;
              })()}
            </div>

            <div class="mt-6 pt-5 border-t border-white/10 space-y-3">
              <div class="font-mono-code text-xs uppercase text-purple-300 font-semibold">Cadangan Data</div>
              <div class="flex flex-wrap items-center gap-2 pt-1">
                <button type="button" id="btn-toggle-lowdata" class="btn-secondary !min-h-[36px] !py-1 !px-3.5 !text-xs ${loadJSON(KEYS.lowData, false) ? 'border-emerald-400 text-emerald-300' : ''}">
                  <span>⚡ Mode Hemat Kuota: ${loadJSON(KEYS.lowData, false) ? 'ON' : 'OFF'}</span>
                </button>
                <button type="button" id="btn-export-backup" class="btn-secondary !min-h-[36px] !py-1 !px-3.5 !text-xs">⬇ Backup JSON</button>
                <label for="inp-import-backup" class="btn-secondary !min-h-[36px] !py-1 !px-3.5 !text-xs cursor-pointer">⬆ Restore JSON</label>
                <input id="inp-import-backup" type="file" accept="application/json,.json" class="hidden" />
              </div>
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

    const wardrobe = root.querySelector('#profile-wardrobe');
    weeklyReward(user.uid, rewardWeek).then((won) => {
      if (!won || !wardrobe.isConnected || xpWeek() !== rewardWeek) return;
      canWearWeeklyTitle = true;
      const select = wardrobe.elements.namedItem('profileTitle');
      const restore = select.value === savedWardrobe.profileTitle && user.profileTitle === 'weekly-star';
      select.add(new Option('Bintang Pekan Ini', 'weekly-star'));
      if (restore) {
        savedWardrobe.profileTitle = 'weekly-star';
        select.value = 'weekly-star';
        previewWardrobe();
      }
    }).catch(() => {});

    function previewWardrobe(message) {
      const picks = Object.fromEntries(Object.keys(wardrobeFields).map((key) => [key, (key === 'profileTitle' && canWearWeeklyTitle && xpWeek() === rewardWeek && wardrobe.elements.namedItem(key).value === 'weekly-star') ? 'weekly-star' : wardrobeChoice(key, wardrobe.elements.namedItem(key).value)]));
      root.querySelector('#wardrobe-avatar').className = getFrameClass(picks.avatarFrame);
      root.querySelector('#wardrobe-banner').dataset.banner = picks.bannerStyle;
      const title = root.querySelector('#wardrobe-title');
      title.hidden = picks.profileTitle === 'none';
      title.textContent = title.hidden ? '' : titleLabel(picks.profileTitle);
      root.querySelector('#wardrobe-preview-frame').className = getFrameClass(picks.avatarFrame);
      root.querySelector('#wardrobe-preview').dataset.banner = picks.bannerStyle;
      root.querySelector('#wardrobe-preview-title').textContent = title.textContent;
      const changed = Object.keys(picks).some((key) => picks[key] !== savedWardrobe[key]);
      wardrobe.querySelectorAll('button').forEach((button) => { button.disabled = !changed; });
      root.querySelector('#wardrobe-status').textContent = message || (changed ? 'Pratinjau belum disimpan.' : '');
      return picks;
    }
    wardrobe.addEventListener('change', () => {
      previewWardrobe();
      if (!reducedMotion) root.querySelector('.wardrobe-preview-identity').animate(
        [{ opacity: .7, transform: 'translateY(3px)' }, { opacity: 1, transform: 'translateY(0)' }],
        { duration: 220, easing: 'ease-out' }
      );
    });
    wardrobe.addEventListener('reset', (event) => {
      event.preventDefault();
      Object.entries(savedWardrobe).forEach(([key, id]) => { wardrobe.elements.namedItem(key).value = id; });
      wardrobe.elements.namedItem('avatarFrame').focus();
      previewWardrobe('Pratinjau dibatalkan.');
    });
    wardrobe.addEventListener('submit', (event) => {
      event.preventDefault();
      const picks = previewWardrobe();
      if (!updateUserProfile(picks)) return;
      Object.assign(savedWardrobe, picks);
      wardrobe.elements.namedItem('avatarFrame').focus();
      previewWardrobe('Aksesori disimpan.');
    });

    document.getElementById('inp-banner-file').addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const dataUrl = await resizeImageFile(file, 960, 320, 0.80);
        updateUserProfile({ banner: dataUrl, bannerStyle: 'original' });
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
      openBottomSheet({
        title: 'Buat Playlist Baru',
        subtitle: 'Kelompokkan anime, donghua, atau film favoritmu',
        html: `
          <form id="bs-prof-pl-form" class="space-y-3">
            <input id="bs-prof-pl-inp" type="text" maxlength="40" placeholder="Misal: Nonton Weekend, Film Perang Indo..." class="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[#09080D] border border-white/15 text-sm text-white placeholder:text-[#726C85]" required />
            <button type="submit" class="btn-primary w-full !justify-center">Simpan Playlist</button>
          </form>
        `,
        onMount: (body) => {
          const inp = body.querySelector('#bs-prof-pl-inp');
          setTimeout(() => inp?.focus(), 100);
          body.querySelector('#bs-prof-pl-form')?.addEventListener('submit', (ev) => {
            ev.preventDefault();
            const nm = inp?.value.trim();
            if (!nm) return;
            createPlaylist(nm);
            closeBottomSheet();
            showToast(`Playlist "${nm}" dibuat!`);
            renderProfilePage();
          });
        },
      });
    });
    root.querySelectorAll('[data-pick-frame]').forEach((b) => {
      b.addEventListener('click', () => {
        updateUserProfile({ avatarFrame: b.dataset.pickFrame });
        spawnFloatingBurst(window.innerWidth / 2, 180, ['✨', '💫']);
        showToast('Bingkai avatar diperbarui!');
        renderProfilePage();
      });
    });

    root.querySelectorAll('[data-pick-namestyle]').forEach((b) => {
      b.addEventListener('click', () => {
        updateUserProfile({ nameStyle: b.dataset.pickNamestyle });
        showToast('Gaya nama menyala diperbarui!');
        renderProfilePage();
      });
    });

    bindThemeSettings(root, renderProfilePage);

    root.querySelectorAll('[data-equip-badge]').forEach((b) => {
      b.addEventListener('click', () => {
        const nextTitle = user.titleBadge === b.dataset.equipBadge ? '' : b.dataset.equipBadge;
        updateUserProfile({ titleBadge: nextTitle });
        showToast(nextTitle ? `Gelar "${nextTitle}" dipasang!` : 'Gelar dilepas.');
        renderProfilePage();
      });
    });

    document.getElementById('btn-share-id-card')?.addEventListener('click', () => {
      haptic(10);
      openMemberIdCardSheet(user, st, rk);
    });

    document.getElementById('btn-toggle-lowdata')?.addEventListener('click', () => {
      haptic(8);
      const next = !loadJSON(KEYS.lowData, false);
      applyLowDataMode(next);
      showToast(next ? 'Mode Hemat Kuota & Baterai aktif' : 'Animasi penuh diaktifkan');
      renderProfilePage();
    });

    document.getElementById('btn-export-backup')?.addEventListener('click', () => {
      haptic(10);
      exportAccountBackupJSON();
    });

    document.getElementById('inp-import-backup')?.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      importAccountBackupFile(file, () => renderProfilePage());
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
      const topFrame = getFrameClass(user.avatarFrame || 'vortex', false);
      const topNameCls = getNameStyleClass(user.nameStyle || 'default');
      const av = `<span class="${topFrame} shrink-0"><span class="av-frame-inner w-6 h-6 rounded-full text-[10px] font-bold text-white flex items-center justify-center" style="background-color:${esc(user.accent || '#6D28D9')}">${user.avatar ? `<img src="${esc(user.avatar)}" alt="" class="w-full h-full object-cover" />` : esc(user.username.slice(0, 2).toUpperCase())}</span></span>`;
      btn.innerHTML = `${av}<span class="hidden sm:inline max-w-[88px] truncate font-semibold ${topNameCls}">${esc(user.username)}</span><span class="hidden sm:inline font-mono-code text-[10px] text-purple-300">Lv.${rk.level}</span>`;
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
      saveJSON(KEYS.session, { username: m.username, email: m.email });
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
    e.currentTarget.querySelector('.notif-unread-dot')?.remove();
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

  // === COMMAND PALETTE (SPOTLIGHT) & FLOATING QUICK FAB ===
  function closeCommandPalette() {
    document.getElementById('7h-cmd-backdrop')?.classList.remove('open');
  }

  function openCommandPalette() {
    haptic(8);
    let bd = document.getElementById('7h-cmd-backdrop');
    if (!bd) {
      bd = document.createElement('div');
      bd.id = '7h-cmd-backdrop';
      bd.innerHTML = `<div id="7h-cmd-box" role="dialog" aria-modal="true"></div>`;
      bd.addEventListener('click', (e) => { if (e.target === bd) closeCommandPalette(); });
      document.body.appendChild(bd);
    }
    const actions = [
      { icon: '🏠', label: 'Beranda', hint: 'Home', run: () => navigate('home') },
      { icon: '🎬', label: 'Katalog Film & Indonesia', hint: 'Film', run: () => navigate('film') },
      { icon: '🐉', label: 'Katalog Donghua 3D', hint: 'Donghua', run: () => navigate('donghua') },
      { icon: '⚡', label: 'Katalog Anime Jepang', hint: 'Anime', run: () => navigate('anime') },
      { icon: '📺', label: 'Katalog TV Series', hint: 'Series', run: () => navigate('series') },
      { icon: '📅', label: 'Jadwal Rilis Mingguan', hint: 'Jadwal', run: () => navigate('schedule') },
      { icon: '👥', label: 'Nonton Bareng (Watch Party)', hint: 'Nobar', run: () => navigate('party') },
      { icon: '📋', label: `Buka Antrean Tontonan (${getWatchQueue().length})`, hint: 'Queue', run: () => openQueueSheet() },
      { icon: '🏆', label: 'Leaderboard Top EXP', hint: 'Rank', run: () => navigate('leaderboard') },
      { icon: '🎲', label: 'Acak / Gacha Tontonan', hint: 'Random', run: () => {
        const pick = CATALOG_INDEX[Math.floor(Math.random() * CATALOG_INDEX.length)];
        if (pick) { showToast(`Gacha: ${pick.title}`); pick.kind === 'donghua' ? openDetail('donghua', pick.query, pick.title) : openAnimeByQuery(pick.query); }
      } },
      { icon: '👤', label: 'Profil, Bingkai & Tema', hint: 'Profil', run: () => navigate('profile') },
    ];
    const box = document.getElementById('7h-cmd-box');
    box.innerHTML = `
      <form id="cmd-search-form" class="flex items-center gap-2.5 px-4 py-3 border-b border-white/10">
        <span class="text-purple-300 text-sm">⌘</span>
        <input id="cmd-inp" type="search" placeholder="Ketik judul film/anime atau pilih menu cepat..." class="flex-1 bg-transparent text-sm text-white placeholder:text-[#726C85] outline-none" />
        <button type="button" id="cmd-close-x" class="text-xs text-[#A6A0B8] hover:text-white px-2 py-0.5 rounded bg-white/5">ESC</button>
      </form>
      <div id="cmd-list" class="max-h-[58vh] overflow-y-auto p-2 space-y-1"></div>
    `;

    const inp = document.getElementById('cmd-inp');
    const listEl = document.getElementById('cmd-list');
    const drawList = (filter = '') => {
      const f = filter.trim().toLowerCase();
      const matched = f ? actions.filter((a) => a.label.toLowerCase().includes(f) || a.hint.toLowerCase().includes(f)) : actions;
      const searchRow = f ? `
        <button type="button" id="cmd-live-q" class="w-full px-3 py-2.5 rounded-xl bg-[#6D28D9]/25 border border-purple-400/40 text-left flex items-center justify-between text-xs text-white font-semibold">
          <span>🔍 Cari live "${esc(filter)}" di semua katalog</span>
          <span class="font-mono-code text-[10px] text-purple-200">ENTER</span>
        </button>
      ` : '';
      listEl.innerHTML = searchRow + matched.map((a, idx) => `
        <button type="button" data-cmd-idx="${idx}" class="w-full px-3 py-2.5 rounded-xl hover:bg-white/5 text-left flex items-center justify-between gap-2 text-xs text-[#EEEEEE] transition-colors">
          <span class="flex items-center gap-2.5 truncate"><span>${a.icon}</span><span class="truncate">${esc(a.label)}</span></span>
          <span class="font-mono-code text-[10px] text-[#726C85] shrink-0">${esc(a.hint)}</span>
        </button>
      `).join('');
      listEl.querySelector('#cmd-live-q')?.addEventListener('click', () => {
        closeCommandPalette();
        pushSearchHistory(filter);
        navigate('search', { query: filter });
      });
      listEl.querySelectorAll('[data-cmd-idx]').forEach((b) => b.addEventListener('click', () => {
        const act = matched[parseInt(b.dataset.cmdIdx, 10)];
        closeCommandPalette();
        if (act) act.run();
      }));
    };

    drawList('');
    inp.addEventListener('input', (e) => drawList(e.target.value));
    document.getElementById('cmd-search-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const val = inp.value.trim();
      if (!val) return;
      closeCommandPalette();
      pushSearchHistory(val);
      navigate('search', { query: val });
    });
    document.getElementById('cmd-close-x').addEventListener('click', closeCommandPalette);
    requestAnimationFrame(() => {
      bd.classList.add('open');
      setTimeout(() => inp.focus(), 80);
    });
  }

  function mountFloatingQuickHub() {
    if (document.getElementById('7h-fab-cluster')) return;
    const fab = document.createElement('div');
    fab.id = '7h-fab-cluster';
    fab.innerHTML = `
      <button type="button" id="7h-scroll-top-btn" aria-label="Kembali ke atas" title="Kembali ke atas" class="fab-pill is-hidden">↑</button>
      <button type="button" id="7h-cmd-fab-btn" aria-label="Menu Cepat" title="Pencarian & Menu Cepat (Ctrl+K)" class="fab-pill text-sm">⌘</button>
    `;
    document.body.appendChild(fab);
    document.getElementById('7h-scroll-top-btn').addEventListener('click', () => {
      haptic(8);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    document.getElementById('7h-cmd-fab-btn').addEventListener('click', openCommandPalette);
  }

  window.addEventListener('scroll', () => {
    const btn = document.getElementById('7h-scroll-top-btn');
    if (btn) btn.classList.toggle('is-hidden', window.scrollY < 380);
  }, { passive: true });

  document.addEventListener('keydown', (e) => {
    const tag = (e.target && e.target.tagName) || '';
    const inField = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
    if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) {
      e.preventDefault();
      openCommandPalette();
      return;
    }
    if (!inField && e.key === '/') {
      e.preventDefault();
      openCommandPalette();
      return;
    }
    if (e.key === 'Escape') { closeCommandPalette(); closeBottomSheet(); return; }
    if (state.route !== 'watch' || inField) return;
    if (e.key === 'f' || e.key === 'F') document.getElementById('btn-fullscreen-player')?.click();
    else if (e.key === 'l' || e.key === 'L') { if (state.watch && typeof state.watch._toggleCinema === 'function') state.watch._toggleCinema(); }
    else if (e.shiftKey && (e.key === 'N' || e.key === 'n')) document.getElementById('btn-next-ep')?.click();
    else if (e.shiftKey && (e.key === 'P' || e.key === 'p')) document.getElementById('btn-prev-ep')?.click();
  });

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
    const sheetOpen = document.getElementById('7h-sheet-backdrop')?.classList.contains('open');
    const authOpen = document.getElementById('auth-modal')?.classList.contains('open');
    const instOpen = document.getElementById('install-modal')?.classList.contains('open');
    const sideOpen = document.getElementById('sidebar')?.classList.contains('open');
    if (sheetOpen || authOpen || instOpen || sideOpen) {
      closeBottomSheet();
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
    applySavedTheme();
    applyLowDataMode();
    mountFloatingQuickHub();
    renderTopProfile();
    icons();
    navigate('party', { roomId: state.roomId });
  } else {
    try {
      if (window.history && typeof window.history.replaceState === 'function') {
        window.history.replaceState({ route: 'home' }, '', '#home');
      }
    } catch {}
    applySavedTheme();
    applyLowDataMode();
    recordDailyStreak();
    mountFloatingQuickHub();
    renderTopProfile();
    icons();
    renderHome();
  }

  window.__7H = Object.freeze({
    version: '7.0-idlix-adfree',
    navigate,
    openCommandPalette,
    openQueueSheet,
    closeMiniPlayer,
    applyAmbientColorFromPoster,
    exportAccountBackupJSON,
    getWatchQueue,
  });
})();
