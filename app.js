/* ── app.js ─────────────────────────────────────────────────────── */

'use strict';

/* ══════════════════════════════════════════════
   0. MUSIC CONTROL
══════════════════════════════════════════════ */
const bgMusic    = document.getElementById('bgMusic');
const musicToggle = document.getElementById('musicToggle');
const musicIcon  = document.getElementById('musicIcon');
const musicBars  = document.getElementById('musicBars');
let musicPlaying = false;

// Try autoplay (may be blocked by browser until first interaction)
function tryAutoplay() {
  bgMusic.volume = 0.18;
  const p = bgMusic.play();
  if (p !== undefined) {
    p.then(() => { setMusicPlaying(true); }).catch(() => { /* blocked */ });
  }
}

function setMusicPlaying(val) {
  musicPlaying = val;
  musicIcon.classList.toggle('hidden',   val);
  musicBars.classList.toggle('active',   val);
}

musicToggle.addEventListener('click', () => {
  if (musicPlaying) {
    bgMusic.pause();
    setMusicPlaying(false);
  } else {
    bgMusic.volume = 0.18;
    bgMusic.play().then(() => setMusicPlaying(true)).catch(() => {});
  }
});

document.addEventListener('click', () => {
  if (!musicPlaying) {
    bgMusic.volume = 0.18;
    bgMusic.play().then(() => setMusicPlaying(true)).catch(() => {});
  }
}, { once: true });

window.addEventListener('load', tryAutoplay);

/* ══════════════════════════════════════════════
   1. HERO PARTICLE CANVAS
══════════════════════════════════════════════ */
(function initHeroParticles() {
  const canvas = document.getElementById('particleCanvas');
  const ctx    = canvas.getContext('2d');

  const colors = [
    'rgba(201,184,232,VAL)',
    'rgba(242,196,206,VAL)',
    'rgba(253,246,239,VAL)',
    'rgba(232,201,122,VAL)',
    'rgba(245,184,160,VAL)',
  ];

  let W, H, particles = [], mouseX = W / 2, mouseY = H / 2;

  class Particle {
    constructor() { this.reset(true); }
    reset(initial) {
      this.x    = Math.random() * W;
      this.y    = initial ? Math.random() * H : H + 10;
      this.r    = Math.random() * 2.5 + 0.5;
      this.vx   = (Math.random() - 0.5) * 0.3;
      this.vy   = -(Math.random() * 0.5 + 0.2);
      this.life = 0;
      this.maxLife = Math.random() * 300 + 200;
      this.color = colors[Math.floor(Math.random() * colors.length)];
      this.twinkle = Math.random() * Math.PI * 2;
      this.twinkleSpeed = Math.random() * 0.04 + 0.01;
    }
    update() {
      this.life++;
      this.twinkle += this.twinkleSpeed;

      // Subtle drift toward mouse
      const dx = mouseX - this.x;
      const dy = mouseY - this.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 300) {
        this.vx += (dx / dist) * 0.003;
        this.vy += (dy / dist) * 0.002;
      }

      this.vx *= 0.99;
      this.vy *= 0.99;
      this.x += this.vx;
      this.y += this.vy;

      if (this.life > this.maxLife || this.y < -10) this.reset(false);
    }
    draw() {
      const progress = this.life / this.maxLife;
      const opacity  = Math.sin(progress * Math.PI) * 0.7 * (0.7 + 0.3 * Math.sin(this.twinkle));
      const col = this.color.replace('VAL', opacity.toFixed(2));

      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = col;
      ctx.fill();

      // Glow
      const g = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.r * 5);
      g.addColorStop(0, this.color.replace('VAL', (opacity * 0.6).toFixed(2)));
      g.addColorStop(1, 'transparent');
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r * 5, 0, Math.PI * 2);
      ctx.fillStyle = g;
      ctx.fill();
    }
  }

  function resize() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }

  function init() {
    resize();
    particles = Array.from({ length: 120 }, () => new Particle());
    window.addEventListener('resize', resize);
    document.addEventListener('mousemove', e => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });
    loop();
  }

  function loop() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(loop);
  }

  init();
})();

/* ══════════════════════════════════════════════
   2. FLOATING HEARTS (Hero)
══════════════════════════════════════════════ */
(function spawnFloatingHearts() {
  const container = document.getElementById('floatingHearts');
  const symbols = ['❤', '♡', '✿', '♥'];

  function spawn() {
    const el = document.createElement('span');
    el.className  = 'float-heart';
    el.textContent = symbols[Math.floor(Math.random() * symbols.length)];

    const size  = Math.random() * 1.2 + 0.6;
    const dur   = Math.random() * 8 + 6;
    const delay = Math.random() * 4;
    const rot   = Math.random() * 40 - 20;
    const left  = Math.random() * 100;

    el.style.cssText = `
      --size: ${size}rem;
      --dur:  ${dur}s;
      --delay: ${delay}s;
      --rot: ${rot}deg;
      left: ${left}%;
      bottom: 0;
      color: ${Math.random() > 0.5 ? 'rgba(242,196,206,0.5)' : 'rgba(201,184,232,0.4)'};
    `;
    container.appendChild(el);
    setTimeout(() => el.remove(), (dur + delay) * 1000 + 500);
  }

  setInterval(spawn, 1400);
  for (let i = 0; i < 6; i++) spawn();
})();

/* ══════════════════════════════════════════════
   3. SCROLL REVEAL (IntersectionObserver)
══════════════════════════════════════════════ */
(function initScrollReveal() {
  const els = document.querySelectorAll(
    '.reveal-up, .reveal-left, .reveal-right, .reveal-scale, .reveal-slide-left, .reveal-slide-right'
  );

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        // Don't unobserve — let elements stay revealed
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

  els.forEach(el => observer.observe(el));
})();

/* ══════════════════════════════════════════════
   4. LOVE LETTER — line-by-line reveal on scroll
══════════════════════════════════════════════ */
(function initLetterReveal() {
  const lines       = document.querySelectorAll('.letter-line, .letter-closing');
  const letterCard  = document.querySelector('.letter-card');
  const dividerPath = document.querySelector('.divider-path');
  let triggered     = false;

  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting && !triggered) {
      triggered = true;
      letterCard.classList.add('in-view');

      lines.forEach((line, i) => {
        setTimeout(() => {
          line.classList.remove('hidden-line');
          line.classList.add('visible-line');
        }, 300 + i * 500);
      });
    }
  }, { threshold: 0.2 });

  if (letterCard) observer.observe(letterCard);
})();

/* ══════════════════════════════════════════════
   5. VIDEO HOVER PREVIEW
══════════════════════════════════════════════ */
(function initVideoHover() {
  const cards = document.querySelectorAll('.video-card');

  cards.forEach(card => {
    const video   = card.querySelector('video');
    const overlay = card.querySelector('.video-overlay');
    const playBtn = card.querySelector('.play-btn');
    let playing   = false;

    if (!video) return;

    // Hover: muted preview
    card.addEventListener('mouseenter', () => {
      if (!playing) {
        video.muted = true;
        video.play().catch(() => {});
      }
    });
    card.addEventListener('mouseleave', () => {
      if (!playing) {
        video.pause();
        video.currentTime = 0;
      }
    });

    // Click play button: unmuted full playback
    playBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (!playing) {
        video.muted   = false;
        video.loop    = true;
        playing       = true;
        overlay.style.opacity = '0';
        overlay.style.pointerEvents = 'none';
        video.play().catch(() => {});
        playBtn.style.display = 'none';
      } else {
        video.pause();
        playing = false;
        overlay.style.opacity = '';
        overlay.style.pointerEvents = '';
        playBtn.style.display = '';
      }
    });
  });
})();

/* ══════════════════════════════════════════════
   6. PARALLAX on scroll
══════════════════════════════════════════════ */
(function initParallax() {
  const hero    = document.querySelector('.hero-content');
  const heroBg  = document.querySelector('.hero-overlay');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if (hero)   hero.style.transform   = `translateY(${scrollY * 0.3}px)`;
    if (heroBg) heroBg.style.transform = `translateY(${scrollY * 0.15}px)`;
  }, { passive: true });
})();

/* ══════════════════════════════════════════════
   7. CLOSING SECTION — heart particle canvas
══════════════════════════════════════════════ */
(function initClosingCanvas() {
  const canvas = document.getElementById('closingCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];

  class HeartParticle {
    constructor() { this.reset(); }
    reset() {
      this.x   = Math.random() * W;
      this.y   = Math.random() * H;
      this.size = Math.random() * 14 + 6;
      this.alpha = 0;
      this.targetAlpha = Math.random() * 0.3 + 0.05;
      this.speed = Math.random() * 0.5 + 0.2;
      this.vx  = (Math.random() - 0.5) * 0.4;
      this.vy  = -(Math.random() * 0.6 + 0.2);
      this.rot = Math.random() * Math.PI * 2;
      this.rotSpeed = (Math.random() - 0.5) * 0.02;
      this.phase = Math.random() * 50;
    }
    drawHeart(x, y, size, alpha) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(this.rot);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = Math.random() > 0.5
        ? `rgba(242,196,206,1)` : `rgba(201,184,232,1)`;
      ctx.beginPath();
      ctx.moveTo(0, -size * 0.5);
      ctx.bezierCurveTo(size * 0.5, -size, size, 0, 0, size * 0.7);
      ctx.bezierCurveTo(-size, 0, -size * 0.5, -size, 0, -size * 0.5);
      ctx.fill();
      ctx.restore();
    }
    update() {
      this.alpha += (this.targetAlpha - this.alpha) * 0.03;
      this.x += this.vx;
      this.y += this.vy;
      this.rot += this.rotSpeed;
      if (this.y < -20 || this.alpha < 0.001) this.reset();
    }
    draw() { this.drawHeart(this.x, this.y, this.size, this.alpha); }
  }

  function resize() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }

  function init() {
    resize();
    particles = Array.from({ length: 60 }, () => new HeartParticle());
    window.addEventListener('resize', resize);
    loop();
  }

  function loop() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(loop);
  }

  // Only activate when in view
  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) init();
  }, { threshold: 0.1 });
  observer.observe(canvas.parentElement);
})();

/* ══════════════════════════════════════════════
   8. LETTER SPARKLE PARTICLES
══════════════════════════════════════════════ */
(function initLetterSparkles() {
  const container = document.getElementById('letterParticles');
  if (!container) return;

  function spawnSparkle() {
    const el = document.createElement('span');
    el.style.cssText = `
      position: absolute;
      width: ${Math.random() * 4 + 1}px;
      height: ${Math.random() * 4 + 1}px;
      border-radius: 50%;
      background: ${Math.random() > 0.5 ? 'rgba(232,201,122,0.6)' : 'rgba(201,184,232,0.5)'};
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      opacity: 0;
      animation: sparkleAnim ${Math.random() * 3 + 2}s ease ${Math.random() * 4}s infinite;
      box-shadow: 0 0 6px currentColor;
    `;
    container.appendChild(el);
  }

  // Inject keyframes dynamically once
  const style = document.createElement('style');
  style.textContent = `
    @keyframes sparkleAnim {
      0%,100% { opacity: 0; transform: scale(0) translateY(0); }
      40%      { opacity: 1; transform: scale(1) translateY(-8px); }
      70%      { opacity: 0.5; transform: scale(0.8) translateY(-16px); }
    }
  `;
  document.head.appendChild(style);

  for (let i = 0; i < 30; i++) spawnSparkle();
})();

/* ══════════════════════════════════════════════
   9. TIMELINE STAGGER on reveal
══════════════════════════════════════════════ */
(function initTimelineReveal() {
  const items = document.querySelectorAll('.timeline-item');
  const observer = new IntersectionObserver(entries => {
    entries.forEach((entry, idx) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          const card = entry.target.querySelector('.timeline-card');
          const dot  = entry.target.querySelector('.timeline-dot');
          if (card) { card.style.opacity = '1'; card.style.transform = 'none'; }
          if (dot)  { dot.style.opacity  = '1'; dot.style.transform  = 'none'; }
        }, 100);
      }
    });
  }, { threshold: 0.2 });

  items.forEach(item => {
    const card = item.querySelector('.timeline-card');
    const dot  = item.querySelector('.timeline-dot');
    if (card) { card.style.opacity = '0'; card.style.transition = 'opacity 0.8s ease, transform 0.8s ease'; card.style.transform = 'translateY(20px)'; }
    if (dot)  { dot.style.opacity  = '0'; dot.style.transition  = 'opacity 0.6s ease, transform 0.6s ease'; dot.style.transform  = 'scale(0.5)'; }
    observer.observe(item);
  });
})();
