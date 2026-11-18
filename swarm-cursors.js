/**
 * swarm-cursors.js — Figma Multiplayer Swarm Cursors & Interactive Swarm Rebuild
 * Mode A: Ambient Multiplayer Figma Cursor Swarm (7 A1 classmate cursors + canvas stardust)
 * Mode B: Interactive "Swarm Rebuild" (viewport-prioritized wireframe drawing + Web Audio)
 */
(function initFigmaSwarmCursors() {
  const layer = document.getElementById('figmaSwarmLayer');
  if (!layer) return;

  const canvas = document.getElementById('swarmCursorCanvas');
  const ctx = canvas ? canvas.getContext('2d') : null;

  const rebuildBtn = document.getElementById('swarmRebuildBtn');
  const mobileRebuildBtn = document.getElementById('mobileSwarmRebuildBtn');
  const hud = document.getElementById('swarmRebuildHud');
  const hudStatus = document.getElementById('swarmHudStatus');
  const speedBtn = document.getElementById('swarmSpeedBtn');
  const stopBtn = document.getElementById('swarmStopBtn');

  const SWARM_AGENTS = [
    { name: 'Thúy An',   color: '#00f5d4', rgb: '0, 245, 212' },
    { name: 'Nam Khánh', color: '#8b5cf6', rgb: '139, 92, 246' },
    { name: 'Gia Linh',  color: '#f43f8e', rgb: '244, 63, 142' },
    { name: 'Thùy Chi',  color: '#f59e0b', rgb: '245, 158, 11' },
    { name: 'Cô Linh',   color: '#38bdf8', rgb: '56, 189, 248' },
    { name: 'Phúc Hưng', color: '#4ade80', rgb: '74, 222, 128' },
    { name: 'Bảo Châu',  color: '#fb7185', rgb: '251, 113, 133' }
  ];

  const E_MAJOR_PENTATONIC = [329.63, 369.99, 415.30, 493.88, 554.37, 659.25];
  const SEPARATION_DIST = 64;
  const MOUSE_AVOID_DIST = 38;
  const IDLE_TIMEOUT_MS = 2500;
  const MAX_SPEED = 1100;
  const MAX_REBUILD_TASKS = 70;
  const SPEED_LEVELS = [1, 2, 3];

  const reducedMotionQuery = window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : null;
  const finePointerQuery = window.matchMedia
    ? window.matchMedia('(any-pointer: fine)')
    : null;

  // Separate stages inside #figmaSwarmLayer so cursors always render above wireframes/guides
  layer.textContent = '';
  const wireStage = document.createElement('div');
  wireStage.style.cssText = 'position:fixed;inset:0;pointer-events:none;overflow:hidden;';
  const cursorStage = document.createElement('div');
  cursorStage.style.cssText = 'position:fixed;inset:0;pointer-events:none;overflow:hidden;';
  layer.appendChild(wireStage);
  layer.appendChild(cursorStage);

  function createCursorNode(agent) {
    const root = document.createElement('div');
    root.className = 'figma-cursor';
    root.style.opacity = '0';
    root.style.transform = 'translate3d(-200px, -200px, 0)';

    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('width', '18');
    svg.setAttribute('height', '18');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('aria-hidden', 'true');
    svg.style.display = 'block';
    svg.style.filter = 'drop-shadow(0 2px 5px rgba(0, 0, 0, 0.45))';

    const path = document.createElementNS(svgNS, 'path');
    path.setAttribute('d', 'M2.5 2.5L9.8 20.5L13.1 13.2L20.5 9.8L2.5 2.5Z');
    path.setAttribute('fill', agent.color);
    path.setAttribute('stroke', '#ffffff');
    path.setAttribute('stroke-width', '1.8');
    path.setAttribute('stroke-linejoin', 'round');
    svg.appendChild(path);

    const badge = document.createElement('span');
    badge.className = 'figma-cursor-badge';
    badge.textContent = agent.name;
    badge.style.backgroundColor = agent.color;
    badge.style.boxShadow = '0 3px 10px rgba(' + agent.rgb + ', 0.42)';
    badge.style.textShadow = '0 1px 2px rgba(0, 0, 0, 0.45)';

    root.appendChild(svg);
    root.appendChild(badge);
    cursorStage.appendChild(root);
    return root;
  }

  const cursors = SWARM_AGENTS.map((agent, idx) => {
    const angle = (Math.PI * 2 * idx) / SWARM_AGENTS.length;
    return {
      idx,
      agent,
      el: createCursorNode(agent),
      x: -200,
      y: -200,
      vx: 0,
      vy: 0,
      orbitAngle: angle,
      orbitSpeed: (0.95 + (idx % 3) * 0.35) * (idx % 2 === 0 ? 1 : -1),
      orbitRadius: 50 + (idx % 4) * 18,
      spring: 16 + (idx % 3) * 4,
      trailAccum: 0,
      // Rebuild task state
      task: null
    };
  });

  // ====== CANVAS STARDUST STATE ======
  let displayW = window.innerWidth;
  let displayH = window.innerHeight;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  const trailDots = [];
  const ripples = [];
  let rippleColorIdx = 0;

  // ====== AMBIENT & REBUILD STATE ======
  let animId = null;
  let lastTime = 0;
  let lastMoveTime = 0;
  let lastBurstTime = 0;
  let hasPointer = false;
  let isAmbientActive = false;
  let ambientAlpha = 0;
  let targetAmbientAlpha = 0;
  let mouseX = -1000;
  let mouseY = -1000;

  let isRebuilding = false;
  let speedIndex = 0;
  let speedMultiplier = SPEED_LEVELS[0];
  let rebuildTasks = [];
  let revealedCount = 0;
  let finishTimer = null;
  let noteStep = 0;

  // ====== WEB AUDIO ENGINE (Lazy, Zero-Dependency) ======
  let audioCtx = null;

  function ensureAudioContext() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      if (!audioCtx) {
        audioCtx = new AC();
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => {});
      }
      return audioCtx;
    } catch (err) {
      return null;
    }
  }

  function playGlassNote(freq, delaySec, durationSec, gainPeak) {
    try {
      if (!audioCtx || audioCtx.state === 'closed') return;
      const now = audioCtx.currentTime + (delaySec || 0);
      const dur = durationSec || 0.34;
      const peak = gainPeak || 0.042;

      const master = audioCtx.createGain();
      master.gain.setValueAtTime(0.0001, now);
      master.gain.exponentialRampToValueAtTime(peak, now + 0.014);
      master.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      master.connect(audioCtx.destination);

      const osc1 = audioCtx.createOscillator();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(freq, now);
      osc1.connect(master);
      osc1.start(now);
      osc1.stop(now + dur + 0.02);

      // Gentle glass overtone
      const overtoneGain = audioCtx.createGain();
      overtoneGain.gain.setValueAtTime(0.0001, now);
      overtoneGain.gain.exponentialRampToValueAtTime(peak * 0.28, now + 0.01);
      overtoneGain.gain.exponentialRampToValueAtTime(0.0001, now + dur * 0.55);
      overtoneGain.connect(audioCtx.destination);

      const osc2 = audioCtx.createOscillator();
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(freq * 2, now);
      osc2.connect(overtoneGain);
      osc2.start(now);
      osc2.stop(now + dur * 0.6 + 0.02);
    } catch (err) {}
  }

  function playClickTick() {
    try {
      if (!audioCtx || audioCtx.state === 'closed') return;
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(1150, now);
      osc.frequency.exponentialRampToValueAtTime(380, now + 0.024);
      gain.gain.setValueAtTime(0.028, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.028);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.032);
    } catch (err) {}
  }

  function playCompleteSound() {
    const freq = E_MAJOR_PENTATONIC[noteStep % E_MAJOR_PENTATONIC.length];
    noteStep++;
    playClickTick();
    playGlassNote(freq, 0, 0.34, 0.038);
  }

  function playResolvedChord() {
    // Warm E major add9 resolved chord
    const chord = [329.63, 415.30, 493.88, 659.25, 739.99];
    chord.forEach((freq, i) => {
      playGlassNote(freq, i * 0.055, 0.95, 0.036);
    });
  }

  // ====== ENVIRONMENT & PAUSE GATES ======
  function isTouchOnlyDevice() {
    const hasTouch = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
    if (!hasTouch) return false;
    return !(finePointerQuery && finePointerQuery.matches);
  }

  function isAmbientBlocked() {
    return document.hidden ||
      document.body.classList.contains('lite-mode') ||
      window.innerWidth < 768 ||
      isTouchOnlyDevice() ||
      Boolean(navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4) ||
      Boolean(reducedMotionQuery && reducedMotionQuery.matches);
  }

  // ====== CANVAS HELPERS ======
  function clearCanvas() {
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, displayW, displayH);
  }

  function resizeCanvas() {
    displayW = window.innerWidth;
    displayH = window.innerHeight;
    if (!canvas || !ctx) return;
    if (displayW < 768 && !isRebuilding) {
      clearCanvas();
      trailDots.length = 0;
      ripples.length = 0;
      return;
    }
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(displayW * dpr);
    canvas.height = Math.floor(displayH * dpr);
    canvas.style.width = displayW + 'px';
    canvas.style.height = displayH + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function emitTrailDot(x, y, rgb, size) {
    if (!ctx || isAmbientBlocked()) return;
    if (trailDots.length > 90) trailDots.shift();
    trailDots.push({
      x,
      y,
      rgb,
      r: size || 2.1,
      life: 0,
      dur: 0.42
    });
  }

  function renderCanvasEffects(dt) {
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, displayW, displayH);

    if (isAmbientBlocked() && !isRebuilding) {
      trailDots.length = 0;
      ripples.length = 0;
      return;
    }

    for (let i = trailDots.length - 1; i >= 0; i--) {
      const d = trailDots[i];
      d.life += dt;
      if (d.life >= d.dur) {
        trailDots.splice(i, 1);
        continue;
      }
      const p = 1 - d.life / d.dur;
      const alpha = p * (isRebuilding ? 0.55 : 0.65 * Math.max(ambientAlpha, 0.2));
      if (alpha <= 0.01) continue;
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r * (0.5 + p * 0.5), 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(' + d.rgb + ', ' + alpha.toFixed(3) + ')';
      ctx.fill();
    }

    for (let i = ripples.length - 1; i >= 0; i--) {
      const rp = ripples[i];
      rp.life += dt;
      if (rp.life >= rp.dur) {
        ripples.splice(i, 1);
        continue;
      }
      const p = rp.life / rp.dur;
      const alpha = (1 - p) * 0.55;
      ctx.beginPath();
      ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(' + rp.rgb + ', ' + alpha.toFixed(3) + ')';
      ctx.lineWidth = 1.6 * (1 - p * 0.55);
      ctx.stroke();
      rp.r = 6 + (rp.maxR - 6) * (1 - Math.pow(1 - p, 2));
    }
  }

  // ====== LOOP CONTROL ======
  function stopLoop() {
    if (animId !== null) {
      cancelAnimationFrame(animId);
      animId = null;
    }
  }

  function startLoop() {
    if (animId !== null) return;
    if (!isRebuilding && isAmbientBlocked()) return;
    lastTime = performance.now();
    animId = requestAnimationFrame(animate);
  }

  function snapCursorsTo(cx, cy) {
    for (let i = 0; i < cursors.length; i++) {
      const c = cursors[i];
      c.x = cx + Math.cos(c.orbitAngle) * c.orbitRadius;
      c.y = cy + Math.sin(c.orbitAngle) * c.orbitRadius;
      c.vx = 0;
      c.vy = 0;
    }
  }

  function hideCursorsAndClear() {
    isAmbientActive = false;
    targetAmbientAlpha = 0;
    ambientAlpha = 0;
    trailDots.length = 0;
    ripples.length = 0;
    for (let i = 0; i < cursors.length; i++) {
      cursors[i].el.style.opacity = '0';
    }
    clearCanvas();
    if (!isRebuilding) stopLoop();
  }

  // ====== MODE A: AMBIENT FLOCKING ======
  function triggerAmbientBurst(bx, by) {
    if (isRebuilding || isAmbientBlocked()) return;
    if (ambientAlpha < 0.02) snapCursorsTo(bx, by);
    hasPointer = true;
    isAmbientActive = true;
    targetAmbientAlpha = 1;
    lastMoveTime = performance.now();

    for (let i = 0; i < cursors.length; i++) {
      const c = cursors[i];
      let dx = c.x - bx;
      let dy = c.y - by;
      let dist = Math.hypot(dx, dy);
      if (dist < 1) {
        dx = Math.cos(c.orbitAngle);
        dy = Math.sin(c.orbitAngle);
        dist = 1;
      }
      const nx = dx / dist;
      const ny = dy / dist;
      const impulse = 260 + (i % 3) * 75;
      c.vx += nx * impulse - ny * 90;
      c.vy += ny * impulse + nx * 90;
      emitTrailDot(c.x + 2, c.y + 2, c.agent.rgb, 2.8);
    }

    if (ripples.length >= 4) ripples.shift();
    const rc = SWARM_AGENTS[rippleColorIdx % SWARM_AGENTS.length];
    rippleColorIdx++;
    ripples.push({
      x: bx,
      y: by,
      r: 6,
      maxR: 56,
      life: 0,
      dur: 0.42,
      rgb: rc.rgb
    });
    startLoop();
  }

  function updateAmbient(dt, now) {
    if (isAmbientActive && now - lastMoveTime > IDLE_TIMEOUT_MS) {
      isAmbientActive = false;
      targetAmbientAlpha = 0;
    }

    const fadeRate = targetAmbientAlpha > ambientAlpha ? 10 : 3.8;
    ambientAlpha += (targetAmbientAlpha - ambientAlpha) * (1 - Math.exp(-fadeRate * dt));

    const damp = Math.pow(0.84, dt * 60);

    for (let i = 0; i < cursors.length; i++) {
      const c = cursors[i];
      c.orbitAngle += c.orbitSpeed * dt;

      const targetX = mouseX + Math.cos(c.orbitAngle) * c.orbitRadius;
      const targetY = mouseY + Math.sin(c.orbitAngle) * c.orbitRadius;

      let ax = (targetX - c.x) * c.spring;
      let ay = (targetY - c.y) * c.spring;

      // Gentle mouse-avoidance so cursors don't cover what the user is hovering
      const mdx = c.x - mouseX;
      const mdy = c.y - mouseY;
      const mDistSq = mdx * mdx + mdy * mdy;
      if (mDistSq > 0.001 && mDistSq < MOUSE_AVOID_DIST * MOUSE_AVOID_DIST) {
        const mDist = Math.sqrt(mDistSq);
        const push = (MOUSE_AVOID_DIST - mDist) / MOUSE_AVOID_DIST;
        ax += (mdx / mDist) * push * 900;
        ay += (mdy / mDist) * push * 900;
      }

      // Separation between classmate cursors so pills stay legible
      for (let j = 0; j < cursors.length; j++) {
        if (i === j) continue;
        const o = cursors[j];
        const dx = c.x - o.x;
        const dy = c.y - o.y;
        const distSq = dx * dx + dy * dy;
        if (distSq > 0.001 && distSq < SEPARATION_DIST * SEPARATION_DIST) {
          const dist = Math.sqrt(distSq);
          const push = (SEPARATION_DIST - dist) / SEPARATION_DIST;
          ax += (dx / dist) * push * 680;
          ay += (dy / dist) * push * 680;
        }
      }

      c.vx += ax * dt;
      c.vy += ay * dt;

      const speed = Math.hypot(c.vx, c.vy);
      if (speed > MAX_SPEED) {
        const s = MAX_SPEED / speed;
        c.vx *= s;
        c.vy *= s;
      }

      c.vx *= damp;
      c.vy *= damp;

      const prevX = c.x;
      const prevY = c.y;
      c.x += c.vx * dt;
      c.y += c.vy * dt;

      // Keep cursors within viewport bounds softly
      c.x = Math.max(6, Math.min(displayW - 24, c.x));
      c.y = Math.max(6, Math.min(displayH - 24, c.y));

      c.trailAccum += Math.hypot(c.x - prevX, c.y - prevY);
      if (ambientAlpha > 0.15 && c.trailAccum > 18) {
        c.trailAccum = 0;
        emitTrailDot(c.x + 2, c.y + 2, c.agent.rgb, 2.0);
      }

      c.el.style.opacity = ambientAlpha.toFixed(3);
      c.el.style.transform = 'translate3d(' + c.x.toFixed(1) + 'px, ' + c.y.toFixed(1) + 'px, 0)';
    }

    renderCanvasEffects(dt);

    if (!isAmbientActive && ambientAlpha <= 0.008 && trailDots.length === 0 && ripples.length === 0) {
      hideCursorsAndClear();
    }
  }

  // ====== MODE B: INTERACTIVE SWARM REBUILD ======
  const EXCLUDED_SELECTOR = [
    '#mainNavbar', '.navbar', '#mobileOverlay', '.bottom-nav',
    '#profileModal', '#zoomModal', '#memoryModalA1',
    '#figmaSwarmLayer', '#swarmRebuildHud',
    '#particleCanvas', '#swarmCursorCanvas', '#cursorGlow',
    '#audioController', '#backToTop'
  ].join(',');

  const TEXT_TASK_CLASSES = [
    'hero-eyebrow', 'hero-badge', 'hero-title', 'hero-subtitle', 'hero-sub',
    'special-video-badge', 'special-video-title',
    'memories-a1-title', 'section-title',
    'polls-badge', 'polls-sub',
    'guestbook-badge', 'guestbook-sub'
  ];

  const PRIORITY_SELECTORS = [
    '.hero-eyebrow, .hero-badge',
    '.hero-title',
    '.hero-subtitle, .hero-sub',
    '.hero-tags',
    '.class-photo-wrap',
    '.class-stats',
    '.countdown-box',
    '.random-box',
    '.special-video-badge',
    '.special-video-title',
    '.special-video-card',
    '.memories-a1-title',
    '.section-title',
    '.polls-badge',
    '.polls-sub',
    '.guestbook-badge',
    '.guestbook-sub',
    '.guestbook-form-card, .guestbook-form',
    '.discord-promo-card'
  ];

  const LIST_GROUPS = [
    { selector: '.memories-a1-item', cap: 12 },
    { selector: '.member-card', cap: 20 },
    { selector: '.poll-card', cap: 8 },
    { selector: '.gb-card', cap: 8 },
    { selector: '.tl-enhanced-item', cap: 8 }
  ];

  function isElementEligible(el) {
    if (!el || el.nodeType !== 1) return false;
    if (el.closest(EXCLUDED_SELECTOR)) return false;
    const style = window.getComputedStyle(el);
    if (style.display === 'none' || style.visibility === 'hidden') return false;
    const rect = el.getBoundingClientRect();
    return rect.width >= 16 && rect.height >= 12;
  }

  function sampleEvenly(arr, cap) {
    if (arr.length <= cap) return arr;
    const out = [];
    const step = arr.length / cap;
    for (let i = 0; i < cap; i++) {
      out.push(arr[Math.floor(i * step)]);
    }
    return out;
  }

  function collectRebuildTargets() {
    const picked = new Set();
    const rawList = [];

    function tryAdd(el) {
      if (!el || picked.has(el) || !isElementEligible(el)) return false;
      // Avoid nested parent/child double wrapping
      for (const existing of rawList) {
        if (existing.contains(el) || el.contains(existing)) return false;
      }
      picked.add(el);
      rawList.push(el);
      return true;
    }

    PRIORITY_SELECTORS.forEach((sel) => {
      document.querySelectorAll(sel).forEach(tryAdd);
    });

    const remainingBudget = Math.max(0, MAX_REBUILD_TASKS - rawList.length);
    if (remainingBudget > 0) {
      const groupCandidates = [];
      LIST_GROUPS.forEach((grp) => {
        const els = Array.from(document.querySelectorAll(grp.selector)).filter(isElementEligible);
        const sampled = sampleEvenly(els, grp.cap);
        sampled.forEach((el) => groupCandidates.push(el));
      });

      const finalGroups = sampleEvenly(groupCandidates, remainingBudget);
      finalGroups.forEach(tryAdd);
    }

    const scrollY = window.scrollY || window.pageYOffset || 0;
    const scrollX = window.scrollX || window.pageXOffset || 0;

    const tasks = rawList.slice(0, MAX_REBUILD_TASKS).map((el, i) => {
      const rect = el.getBoundingClientRect();
      const isText = TEXT_TASK_CLASSES.some((cls) => el.classList.contains(cls)) ||
        /^H[1-3]$/.test(el.tagName);
      return {
        id: i,
        el,
        isText,
        docTop: rect.top + scrollY,
        docLeft: rect.left + scrollX,
        status: 'pending' // 'pending' | 'active' | 'done'
      };
    });

    tasks.sort((a, b) => (a.docTop - b.docTop) || (a.docLeft - b.docLeft));
    return tasks;
  }

  function createWireframeOverlay(agent, isText) {
    const box = document.createElement('div');
    box.className = 'swarm-wireframe-box';
    box.style.borderColor = agent.color;
    box.style.backgroundColor = 'rgba(' + agent.rgb + ', ' + (isText ? '0.09' : '0.05') + ')';
    box.style.boxShadow = '0 0 0 1px rgba(' + agent.rgb + ', 0.2), inset 0 0 18px rgba(' + agent.rgb + ', 0.06)';
    box.style.transition = 'opacity 0.22s ease';

    const corners = [
      'top:-3px;left:-3px;',
      'top:-3px;right:-3px;',
      'bottom:-3px;left:-3px;',
      'bottom:-3px;right:-3px;'
    ];
    corners.forEach((pos) => {
      const handle = document.createElement('span');
      handle.className = 'swarm-handle';
      handle.style.cssText = pos + 'border-color:' + agent.color + ';background:#ffffff;';
      box.appendChild(handle);
    });

    let highlightBar = null;
    if (isText) {
      highlightBar = document.createElement('div');
      highlightBar.style.cssText =
        'position:absolute;inset:0;width:0%;border-radius:6px;' +
        'background:linear-gradient(90deg, rgba(' + agent.rgb + ',0.28), rgba(' + agent.rgb + ',0.08));' +
        'border-right:2px solid ' + agent.color + ';pointer-events:none;';
      box.appendChild(highlightBar);
    }

    const sizeTag = document.createElement('span');
    sizeTag.className = 'swarm-size-tag';
    sizeTag.textContent = '0 × 0';
    sizeTag.style.backgroundColor = agent.color;
    sizeTag.style.color = '#06101c';
    box.appendChild(sizeTag);

    const hGuide = document.createElement('div');
    hGuide.className = 'swarm-guide-line';
    hGuide.style.cssText =
      'position:fixed;left:0;right:0;height:1px;border-top:1px dashed rgba(' + agent.rgb + ',0.5);' +
      'pointer-events:none;transition:opacity 0.2s ease;';

    const vGuide = document.createElement('div');
    vGuide.className = 'swarm-guide-line';
    vGuide.style.cssText =
      'position:fixed;top:0;bottom:0;width:1px;border-left:1px dashed rgba(' + agent.rgb + ',0.5);' +
      'pointer-events:none;transition:opacity 0.2s ease;';

    wireStage.appendChild(hGuide);
    wireStage.appendChild(vGuide);
    wireStage.appendChild(box);

    return { box, sizeTag, highlightBar, hGuide, vGuide };
  }

  function fadeAndRemoveOverlay(overlay) {
    if (!overlay) return;
    overlay.box.style.opacity = '0';
    overlay.hGuide.style.opacity = '0';
    overlay.vGuide.style.opacity = '0';
    setTimeout(() => {
      if (overlay.box.parentNode) overlay.box.parentNode.removeChild(overlay.box);
      if (overlay.hGuide.parentNode) overlay.hGuide.parentNode.removeChild(overlay.hGuide);
      if (overlay.vGuide.parentNode) overlay.vGuide.parentNode.removeChild(overlay.vGuide);
    }, 240);
  }

  function updateHudStatus(text) {
    if (hudStatus) {
      hudStatus.textContent = text || ('Swarm đang vẽ: ' + revealedCount + '/' + rebuildTasks.length);
    }
  }

  function pickNextTaskForCursor() {
    const viewH = window.innerHeight;
    let bestInView = null;
    let bestInViewScore = Infinity;
    let bestFallback = null;
    let bestFallbackScore = Infinity;

    for (let i = 0; i < rebuildTasks.length; i++) {
      const t = rebuildTasks[i];
      if (t.status !== 'pending') continue;
      const rect = t.el.getBoundingClientRect();
      const inView = rect.bottom >= -60 && rect.top <= viewH + 140;
      if (inView) {
        // Prefer top-down within current viewport
        const score = rect.top + rect.left * 0.05;
        if (score < bestInViewScore) {
          bestInViewScore = score;
          bestInView = t;
        }
      } else {
        // Fallback: closest to viewport / top-down
        const dist = rect.top < 0 ? Math.abs(rect.bottom) + 5000 : rect.top;
        if (dist < bestFallbackScore) {
          bestFallbackScore = dist;
          bestFallback = t;
        }
      }
    }

    return bestInView || bestFallback;
  }

  function assignTaskToCursor(cursor, task) {
    task.status = 'active';
    const rect = task.el.getBoundingClientRect();
    const inView = rect.bottom >= -100 && rect.top <= window.innerHeight + 160;
    const offscreenScale = inView ? 1 : 0.35;

    cursor.task = {
      item: task,
      phase: 'fly',
      elapsed: 0,
      startX: cursor.x < -50 ? Math.random() * displayW : cursor.x,
      startY: cursor.y < -50 ? Math.random() * displayH : cursor.y,
      flyDur: (0.16 + Math.random() * 0.08) * offscreenScale,
      dragDur: (task.isText ? 0.30 : (0.34 + Math.random() * 0.12)) * offscreenScale,
      overlay: null
    };
  }

  function revealTaskElement(task) {
    task.status = 'done';
    task.el.classList.remove('swarm-el-pending');
    task.el.classList.add('swarm-el-revealed');
    if (task.el.classList.contains('reveal')) {
      task.el.classList.add('visible');
    }
    revealedCount++;
    updateHudStatus();
    playCompleteSound();
  }

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function easeInOutQuad(t) {
    return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  }

  function cleanupRebuildState() {
    if (finishTimer) {
      clearTimeout(finishTimer);
      finishTimer = null;
    }
    isRebuilding = false;
    document.body.classList.remove('swarm-rebuilding');
    if (rebuildBtn) rebuildBtn.classList.remove('active');
    if (mobileRebuildBtn) mobileRebuildBtn.classList.remove('active');
    if (hud) hud.hidden = true;

    // Guarantee ZERO elements remain invisible
    document.querySelectorAll('.swarm-el-pending').forEach((el) => {
      el.classList.remove('swarm-el-pending');
    });

    for (let i = 0; i < cursors.length; i++) {
      cursors[i].task = null;
    }
    wireStage.textContent = '';
    rebuildTasks = [];
    revealedCount = 0;

    if (isAmbientBlocked()) {
      hideCursorsAndClear();
    } else if (hasPointer) {
      lastMoveTime = performance.now();
      isAmbientActive = true;
      targetAmbientAlpha = 1;
      startLoop();
    } else {
      hideCursorsAndClear();
    }
  }

  function stopRebuild() {
    if (!isRebuilding && !document.body.classList.contains('swarm-rebuilding')) return;
    cleanupRebuildState();
  }

  function startRebuild() {
    ensureAudioContext();
    if (isRebuilding) {
      stopRebuild();
      return;
    }

    if (finishTimer) {
      clearTimeout(finishTimer);
      finishTimer = null;
    }

    const targets = collectRebuildTargets();
    if (!targets.length) return;

    isRebuilding = true;
    rebuildTasks = targets;
    revealedCount = 0;
    noteStep = 0;

    document.body.classList.add('swarm-rebuilding');
    if (rebuildBtn) rebuildBtn.classList.add('active');
    if (mobileRebuildBtn) mobileRebuildBtn.classList.add('active');
    if (hud) hud.hidden = false;
    if (speedBtn) speedBtn.textContent = speedMultiplier + '×';
    updateHudStatus('Swarm đang vẽ: 0/' + rebuildTasks.length);

    for (let i = 0; i < rebuildTasks.length; i++) {
      rebuildTasks[i].el.classList.remove('swarm-el-revealed');
      rebuildTasks[i].el.classList.add('swarm-el-pending');
    }

    // Place cursors cleanly around the viewport to kick off
    for (let i = 0; i < cursors.length; i++) {
      const c = cursors[i];
      c.task = null;
      if (c.x < 0 || c.y < 0 || c.x > displayW || c.y > displayH) {
        c.x = (displayW * (i + 1)) / (cursors.length + 1);
        c.y = Math.min(displayH * 0.35, 220);
      }
      c.el.style.opacity = '1';
      c.el.style.transform = 'translate3d(' + c.x.toFixed(1) + 'px, ' + c.y.toFixed(1) + 'px, 0)';
    }

    resizeCanvas();
    startLoop();
  }

  function updateRebuild(dt) {
    const scaledDt = dt * speedMultiplier;
    let activeCount = 0;

    for (let i = 0; i < cursors.length; i++) {
      const c = cursors[i];
      if (!c.task) {
        const next = pickNextTaskForCursor();
        if (next) {
          assignTaskToCursor(c, next);
        }
      }

      if (!c.task) {
        // Idle hover near current spot while teammates finish
        c.orbitAngle += 1.2 * dt;
        const hx = Math.max(12, Math.min(displayW - 90, c.x + Math.cos(c.orbitAngle) * 14 * dt));
        const hy = Math.max(12, Math.min(displayH - 40, c.y + Math.sin(c.orbitAngle) * 14 * dt));
        c.x = hx;
        c.y = hy;
        c.el.style.opacity = '0.75';
        c.el.style.transform = 'translate3d(' + c.x.toFixed(1) + 'px, ' + c.y.toFixed(1) + 'px, 0)';
        continue;
      }

      activeCount++;
      const t = c.task;
      const rect = t.item.el.getBoundingClientRect();
      const targetLeft = Math.max(4, Math.min(displayW - 20, rect.left));
      const targetTop = rect.top;
      t.elapsed += scaledDt;

      if (t.phase === 'fly') {
        const p = Math.min(1, t.elapsed / Math.max(0.05, t.flyDur));
        const ep = easeOutCubic(p);
        c.x = t.startX + (targetLeft - t.startX) * ep;
        c.y = t.startY + (targetTop - t.startY) * ep;
        c.el.style.opacity = '1';
        c.el.style.transform = 'translate3d(' + c.x.toFixed(1) + 'px, ' + c.y.toFixed(1) + 'px, 0)';

        if (p >= 1) {
          t.phase = 'drag';
          t.elapsed = 0;
          t.overlay = createWireframeOverlay(c.agent, t.item.isText);
        }
      } else if (t.phase === 'drag') {
        const p = Math.min(1, t.elapsed / Math.max(0.08, t.dragDur));
        const ep = easeInOutQuad(p);
        const ov = t.overlay;

        if (t.item.isText) {
          const curW = Math.max(18, rect.width * ep);
          const curH = Math.max(16, rect.height);
          ov.box.style.left = rect.left + 'px';
          ov.box.style.top = rect.top + 'px';
          ov.box.style.width = curW + 'px';
          ov.box.style.height = curH + 'px';
          if (ov.highlightBar) {
            ov.highlightBar.style.width = Math.round(ep * 100) + '%';
          }
          ov.sizeTag.textContent = Math.round(curW) + ' × ' + Math.round(curH);
          ov.hGuide.style.top = rect.top + 'px';
          ov.vGuide.style.left = (rect.left + curW) + 'px';

          c.x = rect.left + curW;
          c.y = rect.top + curH * 0.5;
        } else {
          const curW = Math.max(14, rect.width * ep);
          const curH = Math.max(14, rect.height * ep);
          ov.box.style.left = rect.left + 'px';
          ov.box.style.top = rect.top + 'px';
          ov.box.style.width = curW + 'px';
          ov.box.style.height = curH + 'px';
          ov.sizeTag.textContent = Math.round(curW) + ' × ' + Math.round(curH);
          ov.hGuide.style.top = (rect.top + curH) + 'px';
          ov.vGuide.style.left = (rect.left + curW) + 'px';

          c.x = rect.left + curW;
          c.y = rect.top + curH;
        }

        const clampedX = Math.max(4, Math.min(displayW - 24, c.x));
        const clampedY = Math.max(4, Math.min(displayH - 24, c.y));
        c.el.style.opacity = '1';
        c.el.style.transform = 'translate3d(' + clampedX.toFixed(1) + 'px, ' + clampedY.toFixed(1) + 'px, 0)';

        if (p >= 1) {
          revealTaskElement(t.item);
          fadeAndRemoveOverlay(ov);
          c.task = null;
        }
      }
    }

    renderCanvasEffects(dt);

    if (revealedCount >= rebuildTasks.length && activeCount === 0 && !finishTimer) {
      updateHudStatus('✨ Hoàn tất: ' + rebuildTasks.length + '/' + rebuildTasks.length);
      playResolvedChord();
      finishTimer = setTimeout(() => {
        finishTimer = null;
        cleanupRebuildState();
      }, 750);
    }
  }

  // ====== MAIN rAF LOOP ======
  function animate(now) {
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;

    if (isRebuilding) {
      if (document.hidden) {
        stopLoop();
        return;
      }
      updateRebuild(dt);
      if (isRebuilding) {
        animId = requestAnimationFrame(animate);
      }
      return;
    }

    if (isAmbientBlocked()) {
      hideCursorsAndClear();
      return;
    }

    updateAmbient(dt, now);
    if (animId !== null || isAmbientActive || ambientAlpha > 0.008 || trailDots.length > 0 || ripples.length > 0) {
      animId = requestAnimationFrame(animate);
    }
  }

  // ====== EVENT LISTENERS ======
  function isControlTarget(target) {
    if (!target || !target.closest) return false;
    return Boolean(
      target.closest('#swarmRebuildBtn, #mobileSwarmRebuildBtn, #swarmRebuildHud')
    );
  }

  document.addEventListener('mousemove', (e) => {
    const cx = e.clientX;
    const cy = e.clientY;
    const wasCold = !hasPointer || ambientAlpha < 0.02;
    hasPointer = true;
    mouseX = cx;
    mouseY = cy;
    lastMoveTime = performance.now();

    if (isRebuilding || isAmbientBlocked()) return;
    if (wasCold) snapCursorsTo(cx, cy);
    isAmbientActive = true;
    targetAmbientAlpha = 1;
    startLoop();
  }, { passive: true });

  document.addEventListener('mousedown', (e) => {
    if (isControlTarget(e.target)) return;
    lastBurstTime = performance.now();
    mouseX = e.clientX;
    mouseY = e.clientY;
    triggerAmbientBurst(e.clientX, e.clientY);
  }, { passive: true });

  document.addEventListener('click', (e) => {
    if (isControlTarget(e.target)) return;
    const now = performance.now();
    if (now - lastBurstTime <= 250) return;
    const hasCoords = e.clientX !== 0 || e.clientY !== 0;
    const bx = hasCoords ? e.clientX : mouseX;
    const by = hasCoords ? e.clientY : mouseY;
    if (bx < 0 || by < 0) return;
    mouseX = bx;
    mouseY = by;
    triggerAmbientBurst(bx, by);
  }, { passive: true });

  document.addEventListener('mouseleave', () => {
    if (isRebuilding) return;
    isAmbientActive = false;
    targetAmbientAlpha = 0;
  }, { passive: true });

  window.addEventListener('blur', () => {
    if (isRebuilding) return;
    isAmbientActive = false;
    targetAmbientAlpha = 0;
  }, { passive: true });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopLoop();
    } else if (isRebuilding) {
      startLoop();
    } else if (!isAmbientBlocked() && (isAmbientActive || ambientAlpha > 0.008 || trailDots.length > 0 || ripples.length > 0)) {
      startLoop();
    }
  });

  if (typeof MutationObserver !== 'undefined') {
    const bodyObserver = new MutationObserver(() => {
      if (isRebuilding) return;
      if (document.body.classList.contains('lite-mode')) {
        hideCursorsAndClear();
      } else if (!isAmbientBlocked() && hasPointer) {
        if (ambientAlpha < 0.02) snapCursorsTo(mouseX, mouseY);
        lastMoveTime = performance.now();
        isAmbientActive = true;
        targetAmbientAlpha = 1;
        startLoop();
      }
    });
    bodyObserver.observe(document.body, { attributes: true, attributeFilter: ['class'] });
  }

  if (reducedMotionQuery && typeof reducedMotionQuery.addEventListener === 'function') {
    reducedMotionQuery.addEventListener('change', (e) => {
      if (isRebuilding) return;
      if (e.matches) {
        hideCursorsAndClear();
      } else if (window.innerWidth >= 768) {
        resizeCanvas();
      }
    });
  }

  if (rebuildBtn) {
    rebuildBtn.addEventListener('click', startRebuild);
  }
  if (mobileRebuildBtn) {
    mobileRebuildBtn.addEventListener('click', startRebuild);
  }
  if (speedBtn) {
    speedBtn.addEventListener('click', () => {
      ensureAudioContext();
      speedIndex = (speedIndex + 1) % SPEED_LEVELS.length;
      speedMultiplier = SPEED_LEVELS[speedIndex];
      speedBtn.textContent = speedMultiplier + '×';
      playClickTick();
    });
  }
  if (stopBtn) {
    stopBtn.addEventListener('click', () => {
      stopRebuild();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isRebuilding) {
      stopRebuild();
    }
  });

  const debouncedResize = (typeof debounce === 'function')
    ? debounce(resizeCanvas, 200)
    : (() => {
        let timer;
        return () => { clearTimeout(timer); timer = setTimeout(resizeCanvas, 200); };
      })();

  window.addEventListener('resize', () => {
    debouncedResize();
    if (!isRebuilding && isAmbientBlocked()) {
      hideCursorsAndClear();
    }
  }, { passive: true });

  resizeCanvas();
})();
