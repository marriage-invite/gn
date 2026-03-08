/* ================================================================
   SACRED CANDLELIGHT — script.js
   Nagraj & Granthali · 26 April 2026
   ================================================================ */
(function () {
  'use strict';

  /* ── DOM refs ─────────────────────────────────────────────── */
  const overlay      = document.getElementById('intro-overlay');
  const tapBtn       = document.getElementById('tap-btn');
  const audio        = document.getElementById('bg-audio');
  const muteBtn      = document.getElementById('mute-btn');
  const iconSnd      = document.getElementById('icon-sound');
  const iconMut      = document.getElementById('icon-mute');
  const layer        = document.getElementById('particle-layer');
  const progressBar  = document.getElementById('scroll-progress');
  const reveals      = Array.from(document.querySelectorAll('.reveal, .reveal-scale'));

  let opened = false;
  let muted  = false;

  /* ================================================================
     WAX SEAL CRACK FLASH on tap
     ================================================================ */
  function sealFlash() {
    const flash = document.createElement('div');
    Object.assign(flash.style, {
      position: 'fixed', inset: '0', zIndex: '1002',
      background: 'radial-gradient(ellipse 60% 50% at 50% 45%, rgba(240,200,100,0.18) 0%, transparent 70%)',
      pointerEvents: 'none', opacity: '0',
      transition: 'opacity 0.15s ease',
    });
    document.body.appendChild(flash);
    requestAnimationFrame(() => {
      flash.style.opacity = '1';
      setTimeout(() => {
        flash.style.opacity = '0';
        setTimeout(() => flash.remove(), 200);
      }, 120);
    });
  }

  /* ================================================================
     INTRO SPARKS — tiny gold particles floating on intro screen
     ================================================================ */
  const SPARK_COUNT = 28;
  for (let i = 0; i < SPARK_COUNT; i++) {
    const sp = document.createElement('div');
    sp.className = 'spark';
    const size = 1 + Math.random() * 2.5;
    const tx = (Math.random() - 0.5) * 180 + 'px';
    const ty = -(60 + Math.random() * 140) + 'px';
    const delay = Math.random() * 7;
    const dur   = 5 + Math.random() * 8;
    Object.assign(sp.style, {
      left: (10 + Math.random() * 80) + 'vw',
      top:  (20 + Math.random() * 60) + 'vh',
      width: size + 'px', height: size + 'px',
      borderRadius: Math.random() > 0.5 ? '50%' : '0',
      transform: `rotate(${Math.random()*45}deg)`,
      '--tx': tx, '--ty': ty,
      animation: `spark-float ${dur}s ease-out ${delay}s infinite`,
      opacity: '0',
      background: Math.random() > 0.4
        ? `rgba(200,149,42,${0.5 + Math.random() * 0.4})`
        : `rgba(240,200,140,${0.3 + Math.random() * 0.3})`,
    });
    overlay.appendChild(sp);
  }

  /* ================================================================
     BUTTERFLIES — 16 varied, with antennae + gradient wings
     ================================================================ */
  const BF = [
    { l:  4, s: 0.72, op: 0.52, wf: '0.34s', dl:  0.4, du: 11 },
    { l: 12, s: 0.50, op: 0.40, wf: '0.46s', dl:  3.8, du: 15 },
    { l: 24, s: 0.88, op: 0.55, wf: '0.30s', dl:  7.2, du: 10 },
    { l: 37, s: 0.60, op: 0.45, wf: '0.42s', dl:  1.1, du: 13 },
    { l: 49, s: 0.80, op: 0.50, wf: '0.36s', dl:  9.8, du: 11 },
    { l: 61, s: 0.55, op: 0.42, wf: '0.48s', dl:  5.0, du: 16 },
    { l: 73, s: 0.70, op: 0.48, wf: '0.38s', dl:  7.6, du: 12 },
    { l: 84, s: 0.52, op: 0.38, wf: '0.44s', dl: 12.5, du: 17 },
    { l: 93, s: 0.78, op: 0.50, wf: '0.33s', dl:  2.4, du: 10 },
    { l:  8, s: 0.64, op: 0.44, wf: '0.40s', dl:  6.3, du: 14 },
    { l: 32, s: 0.90, op: 0.52, wf: '0.29s', dl: 10.8, du:  9 },
    { l: 56, s: 0.58, op: 0.40, wf: '0.45s', dl:  4.5, du: 15 },
    { l: 78, s: 0.74, op: 0.46, wf: '0.37s', dl: 14.2, du: 12 },
    { l: 44, s: 0.66, op: 0.44, wf: '0.41s', dl: 17.0, du: 18 },
    { l: 18, s: 0.56, op: 0.38, wf: '0.43s', dl:  8.5, du: 13 },
    { l: 68, s: 0.82, op: 0.50, wf: '0.32s', dl: 20.0, du: 14 },
  ];

  /* Wing colour sets — warm gold, copper, rose-gold */
  const BF_SETS = [
    { fw: 'rgba(196,148,60,OP)', hw: 'rgba(180,125,45,OP)' },
    { fw: 'rgba(210,160,80,OP)', hw: 'rgba(195,138,58,OP)' },
    { fw: 'rgba(180,120,55,OP)', hw: 'rgba(160,100,40,OP)' },
    { fw: 'rgba(200,145,85,OP)', hw: 'rgba(185,120,60,OP)' },
    { fw: 'rgba(220,170,90,OP)', hw: 'rgba(200,145,65,OP)' },
  ];

  function bfSVG(set, op, w, h) {
    const fw = set.fw.replace('OP', op);
    const hw = set.hw.replace('OP', op * 0.65);
    return `<svg width="${w}" height="${h}" viewBox="0 0 44 32" xmlns="http://www.w3.org/2000/svg">
      <!-- Left upper wing -->
      <path d="M22 16 C16 6, 1 1, 0 10 C-1 18, 11 24, 22 16Z" fill="${fw}"/>
      <!-- Left lower wing -->
      <path d="M22 16 C15 21, 3 27, 2 22 C1 17, 11 13, 22 16Z" fill="${hw}"/>
      <!-- Right upper wing -->
      <path d="M22 16 C28 6, 43 1, 44 10 C45 18, 33 24, 22 16Z" fill="${fw}"/>
      <!-- Right lower wing -->
      <path d="M22 16 C29 21, 41 27, 42 22 C43 17, 33 13, 22 16Z" fill="${hw}"/>
      <!-- Body -->
      <ellipse cx="22" cy="16" rx="1.8" ry="6.5" fill="${fw}" opacity="0.85"/>
      <!-- Head -->
      <circle cx="22" cy="10" r="1.5" fill="${fw}" opacity="0.75"/>
      <!-- Antennae -->
      <line x1="21" y1="8.5" x2="18" y2="3.5" stroke="${fw}" stroke-width="0.6" opacity="0.6"/>
      <line x1="23" y1="8.5" x2="26" y2="3.5" stroke="${fw}" stroke-width="0.6" opacity="0.6"/>
      <circle cx="18" cy="3" r="0.8" fill="${fw}" opacity="0.5"/>
      <circle cx="26" cy="3" r="0.8" fill="${fw}" opacity="0.5"/>
    </svg>`;
  }

  BF.forEach((cfg, i) => {
    const el     = document.createElement('div');
    el.className = 'bf';
    const set    = BF_SETS[i % BF_SETS.length];
    const w      = Math.round(44 * cfg.s);
    const h      = Math.round(32 * cfg.s);

    const x1 = (Math.random() - 0.5) * 110;
    const y1 = -(10 + Math.random() * 22);
    const x2 = x1 + (Math.random() - 0.5) * 95;
    const y2 = -(38 + Math.random() * 28);
    const x3 = x2 + (Math.random() - 0.5) * 85;
    const r1 = (Math.random() - 0.5) * 25;
    const r2 = (Math.random() - 0.5) * 30;
    const r3 = (Math.random() - 0.5) * 20;

    el.style.cssText = [
      `left:${cfg.l}%`,
      `--op:${cfg.op}`,
      `--wf:${cfg.wf}`,
      `--x1:${x1}px`, `--y1:${y1}vh`,
      `--x2:${x2}px`, `--y2:${y2}vh`,
      `--x3:${x3}px`,
      `--r1:${r1}deg`, `--r2:${r2}deg`, `--r3:${r3}deg`,
      `animation:bf-float ${cfg.du}s linear ${cfg.dl}s infinite`,
      `animation-play-state:paused`,
    ].join(';');

    el.innerHTML = bfSVG(set, cfg.op, w, h);
    layer.appendChild(el);
  });

  /* ================================================================
     PETALS — 14 drifting marigold/rose petals
     ================================================================ */
  const PT = [
    { l:  6, s: 0.95, op: 0.45, dl:  1.5, du: 10 },
    { l: 18, s: 0.70, op: 0.35, dl:  5.8, du: 13 },
    { l: 30, s: 1.05, op: 0.48, dl:  0.6, du:  9 },
    { l: 43, s: 0.80, op: 0.38, dl:  8.5, du: 14 },
    { l: 55, s: 0.65, op: 0.32, dl:  3.3, du: 11 },
    { l: 67, s: 1.00, op: 0.42, dl: 11.5, du: 10 },
    { l: 79, s: 0.75, op: 0.36, dl:  6.6, du: 15 },
    { l: 90, s: 0.88, op: 0.40, dl:  2.0, du: 12 },
    { l: 13, s: 0.85, op: 0.38, dl: 14.5, du: 13 },
    { l: 36, s: 0.72, op: 0.34, dl:  9.0, du: 16 },
    { l: 62, s: 0.78, op: 0.36, dl: 17.5, du: 14 },
    { l: 82, s: 0.60, op: 0.30, dl:  4.2, du: 18 },
    { l: 25, s: 0.92, op: 0.42, dl: 20.0, du: 11 },
    { l: 72, s: 0.68, op: 0.32, dl: 13.0, du: 16 },
  ];

  /* Two petal shapes for variety */
  function petalSVG(color, w, h, type) {
    if (type === 0) {
      // Rounded teardrop
      return `<svg width="${w}" height="${h}" viewBox="0 0 18 26" xmlns="http://www.w3.org/2000/svg">
        <path d="M9 1 C15 7, 17 16, 9 25 C1 16, 3 7, 9 1Z" fill="${color}"/>
        <path d="M9 1 L9 25" stroke="rgba(255,255,255,0.18)" stroke-width="0.6"/>
      </svg>`;
    } else {
      // Slightly asymmetric petal
      return `<svg width="${w}" height="${h}" viewBox="0 0 20 26" xmlns="http://www.w3.org/2000/svg">
        <path d="M10 2 C16 6, 18 17, 11 25 C4 22, 3 10, 10 2Z" fill="${color}"/>
        <path d="M10 2 C10 2, 9 14, 11 25" stroke="rgba(255,255,255,0.15)" stroke-width="0.5"/>
      </svg>`;
    }
  }

  const PT_COLORS = [
    'rgba(210,148,80,OP)',
    'rgba(195,130,65,OP)',
    'rgba(225,168,95,OP)',
    'rgba(180,105,55,OP)',
    'rgba(215,158,88,OP)',
  ];

  PT.forEach((cfg, i) => {
    const el     = document.createElement('div');
    el.className = 'pt';
    const color  = PT_COLORS[i % PT_COLORS.length].replace('OP', cfg.op);
    const w      = Math.round(18 * cfg.s);
    const h      = Math.round(26 * cfg.s);

    const px1 = (Math.random() - 0.5) * 90;
    const px2 = px1 + (Math.random() - 0.5) * 70;
    const px3 = px2 + (Math.random() - 0.5) * 60;
    const pr1 = Math.random() * 360;
    const pr2 = pr1 + (Math.random() - 0.5) * 200;
    const pr3 = pr2 + (Math.random() - 0.5) * 150;

    el.style.cssText = [
      `left:${cfg.l}%`,
      `--pop:${cfg.op}`,
      `--px1:${px1}px`, `--px2:${px2}px`, `--px3:${px3}px`,
      `--pr1:${pr1}deg`, `--pr2:${pr2}deg`, `--pr3:${pr3}deg`,
      `animation:pt-drift ${cfg.du}s ease-in-out ${cfg.dl}s infinite`,
      `animation-play-state:paused`,
    ].join(';');

    el.innerHTML = petalSVG(color, w, h, i % 2);
    layer.appendChild(el);
  });

  /* ================================================================
     OPEN INVITE — only via #tap-btn
     ================================================================ */
  function openInvite() {
    if (opened) return;
    opened = true;

    sealFlash();

    /* Dismiss overlay after a tiny pause for flash to register */
    setTimeout(() => overlay.classList.add('fade-away'), 120);

    /* Audio */
    setTimeout(() => audio.play().catch(() => {}), 300);

    /* Mute btn */
    setTimeout(() => muteBtn.classList.add('shown'), 1400);

    /* Progress bar */
    setTimeout(() => {
      progressBar.classList.add('visible');
      updateProgress();
    }, 2000);

    /* Activate particles */
    layer.querySelectorAll('.bf, .pt').forEach(el => {
      el.style.animationPlayState = 'running';
    });

    /* Stagger section reveals */
    reveals.forEach((el, idx) => {
      const baseDelay = parseFloat(el.dataset.delay || 0) * 1000;
      setTimeout(() => el.classList.add('in'), 900 + baseDelay + idx * 70);
    });
  }

  tapBtn.addEventListener('click',    openInvite);
  tapBtn.addEventListener('touchend', e => { e.preventDefault(); openInvite(); }, { passive: false });
  tapBtn.addEventListener('keydown',  e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openInvite(); }
  });

  /* ================================================================
     MUTE TOGGLE
     ================================================================ */
  muteBtn.addEventListener('click', () => {
    muted       = !muted;
    audio.muted = muted;
    iconSnd.style.display = muted ? 'none'  : 'block';
    iconMut.style.display = muted ? 'block' : 'none';
    muteBtn.setAttribute('aria-label', muted ? 'Unmute' : 'Mute');
  });

  /* ================================================================
     SCROLL REVEAL — IntersectionObserver
     ================================================================ */
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting && opened) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  reveals.forEach(el => io.observe(el));

  /* ================================================================
     SCROLL PROGRESS BAR
     ================================================================ */
  function updateProgress() {
    if (!opened) return;
    const doc  = document.documentElement;
    const scrolled = doc.scrollTop || document.body.scrollTop;
    const total    = doc.scrollHeight - doc.clientHeight;
    const pct      = total > 0 ? (scrolled / total) * 100 : 0;
    progressBar.style.width = pct + '%';
    requestAnimationFrame(updateProgress);
  }

}());
