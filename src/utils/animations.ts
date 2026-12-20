// Centralized Animation Utilities
// Uses AnimeJS v4 and Motion.dev for high-performance animations

import { animate as motionAnimate, inView, scroll } from 'motion';

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ─── Scroll Progress Bar ───────────────────────────────────────────────────────
export function initScrollProgress(): void {
  const bar = document.getElementById('scroll-progress-bar');
  if (!bar) return;
  scroll(
    motionAnimate(bar, { scaleX: [0, 1] }, { ease: 'linear' })
  );
}

// ─── InView Blur-Fade Reveal (Stable — no layout shift) ──────────────────────
export function initScrollReveal(): void {
  // Keep elements stable in place without hiding or shifting Y position
}

// ─── Number Count-Up ──────────────────────────────────────────────────────────
export function initCountUps(): void {
  document.querySelectorAll<HTMLElement>('[data-count-up]').forEach(el => {
    const target = parseInt(el.getAttribute('data-count-up') || '0', 10);
    const suffix = el.getAttribute('data-suffix') ?? (el.textContent?.replace(/^[0-9,\s]+/, '') || '');
    if (prefersReducedMotion()) {
      el.textContent = `${target}${suffix}`;
      return;
    }
    let triggered = false;

    inView(el, () => {
      if (triggered) return;
      triggered = true;

      const duration = 1800;
      const startTime = performance.now();

      const formatVal = (val: number) => (val >= 1000 ? val.toLocaleString() : String(val));

      function step(now: number) {
        const elapsed = Math.max(0, now - startTime);
        const progress = Math.min(elapsed / duration, 1);
        // Ease-out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(eased * target);
        el.textContent = `${formatVal(current)}${suffix}`;
        if (progress < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }, { margin: '-20% 0px' });
  });
}

// ─── Spring Hover on Elements ─────────────────────────────────────────────────
export function addSpringHover(selector: string): void {
  if (prefersReducedMotion()) return;
  document.querySelectorAll<HTMLElement>(selector).forEach(el => {
    el.addEventListener('mouseenter', () => {
      motionAnimate(el, { scale: 1.04, y: -3 }, { type: 'spring', stiffness: 300, damping: 20 });
    });
    el.addEventListener('mouseleave', () => {
      motionAnimate(el, { scale: 1, y: 0 }, { type: 'spring', stiffness: 300, damping: 25 });
    });
  });
}

// ─── Staggered Children Reveal (Stable — no layout shift) ────────────────────
export function initStaggeredReveal(_parentSelector: string, _childSelector: string, _staggerMs = 80): void {
  // Keep child cards stable in place without transform conflicts
}

// ─── Click Spark Effect ───────────────────────────────────────────────────────
export function addClickSpark(buttonSelector: string): void {
  if (prefersReducedMotion()) return;
  document.querySelectorAll<HTMLElement>(buttonSelector).forEach(btn => {
    btn.addEventListener('click', (e: MouseEvent) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      for (let i = 0; i < 12; i++) {
        const spark = document.createElement('div');
        spark.className = 'click-spark-particle';
        const angle = (i / 12) * Math.PI * 2;
        const distance = 40 + Math.random() * 40;
        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance;
        const hue = 200 + Math.random() * 60;

        spark.style.cssText = `
          position: absolute;
          left: ${x}px;
          top: ${y}px;
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: hsl(${hue}, 100%, 70%);
          pointer-events: none;
          z-index: 9999;
          transform: translate(-50%, -50%);
        `;
        btn.style.position = 'relative';
        btn.style.overflow = 'visible';
        btn.appendChild(spark);

        motionAnimate(
          spark,
          {
            x: [0, tx],
            y: [0, ty],
            opacity: [1, 0],
            scale: [1, 0]
          },
          { duration: 0.6, ease: 'easeOut' }
        ).then(() => spark.remove());
      }
    });
  });
}

// ─── Typewriter Cycler ────────────────────────────────────────────────────────
export function initTypewriterCycler(
  elementId: string,
  phrases: string[],
  typingSpeed = 60,
  deleteSpeed = 35,
  pauseDuration = 2200
): void {
  const el = document.getElementById(elementId);
  if (!el) return;
  if (prefersReducedMotion()) {
    el.textContent = phrases[0] ?? '';
    return;
  }

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function tick() {
    const currentPhrase = phrases[phraseIndex];

    if (!isDeleting) {
      if (el) el.textContent = currentPhrase.substring(0, charIndex + 1);
      charIndex++;
      if (charIndex === currentPhrase.length) {
        isDeleting = true;
        setTimeout(tick, pauseDuration);
        return;
      }
    } else {
      if (el) el.textContent = currentPhrase.substring(0, charIndex - 1);
      charIndex--;
      if (charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
      }
    }

    setTimeout(tick, isDeleting ? deleteSpeed : typingSpeed);
  }

  tick();
}

// ─── Text Scramble on Hover ───────────────────────────────────────────────────
const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&';

export function addTextScramble(selector: string): void {
  if (prefersReducedMotion()) return;
  document.querySelectorAll<HTMLElement>(selector).forEach(el => {
    const original = el.textContent || '';
    let frame = 0;
    let rafId: number;

    el.addEventListener('mouseenter', () => {
      cancelAnimationFrame(rafId);
      frame = 0;

      function scramble() {
        const progress = frame / 20;
        el.textContent = original
          .split('')
          .map((char, i) => {
            if (char === ' ') return ' ';
            if (i < Math.floor(progress * original.length)) return original[i];
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join('');
        frame++;
        if (frame <= 20) rafId = requestAnimationFrame(scramble);
        else el.textContent = original;
      }

      rafId = requestAnimationFrame(scramble);
    });
  });
}

// ─── Spotlight Cursor on Cards ────────────────────────────────────────────────
export function initSpotlightCards(selector: string): void {
  document.querySelectorAll<HTMLElement>(selector).forEach(card => {
    card.addEventListener('mousemove', (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--spotlight-x', `${x}px`);
      card.style.setProperty('--spotlight-y', `${y}px`);
      card.style.setProperty('--spotlight-opacity', '1');
    });
    card.addEventListener('mouseleave', () => {
      card.style.setProperty('--spotlight-opacity', '0');
    });
  });
}

// ─── Custom Cursor Glow + Dot ─────────────────────────────────────────────────
export function initCustomCursor(): void {
  // Only apply custom cursor on non-touch devices with fine pointer
  const isFinePointer = window.matchMedia('(pointer: fine)').matches;
  if (!isFinePointer || prefersReducedMotion()) return;

  const glow = document.createElement('div');
  glow.className = 'cursor-glow';
  glow.id = 'cursor-glow';

  const dot = document.createElement('div');
  dot.className = 'cursor-dot';
  dot.id = 'cursor-dot';

  document.body.appendChild(glow);
  document.body.appendChild(dot);

  let mx = -100, my = -100;
  let glowX = -100, glowY = -100;

  document.addEventListener('mousemove', (e: MouseEvent) => {
    mx = e.clientX;
    my = e.clientY;
    dot.style.left = `${mx}px`;
    dot.style.top = `${my}px`;
  });

  // Smooth lerp for glow
  function animGlow() {
    glowX += (mx - glowX) * 0.1;
    glowY += (my - glowY) * 0.1;
    glow.style.left = `${glowX}px`;
    glow.style.top = `${glowY}px`;
    requestAnimationFrame(animGlow);
  }
  animGlow();

  // Hover detection for interactive elements using delegation
  document.addEventListener('mouseover', (e) => {
    const target = e.target as HTMLElement | null;
    if (target?.closest('a, button, .bento-card, .project-card, .skill-card, .dock-item, .nav-link, .hero-tech-pill, .modal-tab, .interactive-skill')) {
      glow.classList.add('cursor-hover');
    }
  });

  document.addEventListener('mouseout', (e) => {
    const target = e.target as HTMLElement | null;
    if (target?.closest('a, button, .bento-card, .project-card, .skill-card, .dock-item, .nav-link, .hero-tech-pill, .modal-tab, .interactive-skill')) {
      glow.classList.remove('cursor-hover');
    }
  });
}

// ─── Particle Trail ───────────────────────────────────────────────────────────
export function initParticleTrail(): void {
  if (prefersReducedMotion()) return;
  const canvas = document.createElement('canvas');
  canvas.id = 'particle-trail-canvas';
  canvas.style.cssText = 'position:fixed;top:0;left:0;width:100vw;height:100vh;pointer-events:none;z-index:9998;';
  document.body.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });

  const particles: { x: number; y: number; vx: number; vy: number; life: number; maxLife: number; r: number; hue: number; }[] = [];

  document.addEventListener('mousemove', (e: MouseEvent) => {
    for (let i = 0; i < 2; i++) {
      particles.push({
        x: e.clientX,
        y: e.clientY,
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2 - 1,
        life: 1,
        maxLife: 1,
        r: Math.random() * 2.5 + 1,
        hue: 190 + Math.random() * 40,
      });
    }
  });

  function drawTrail() {
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.05;
      p.life -= 0.025;

      if (p.life <= 0) { particles.splice(i, 1); continue; }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * p.life, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${p.hue}, 100%, 70%, ${p.life * 0.6})`;
      ctx.fill();
    }
    requestAnimationFrame(drawTrail);
  }

  drawTrail();
}

// ─── Magnetic Button Effect ───────────────────────────────────────────────────
export function initMagneticButtons(selector: string): void {
  if (prefersReducedMotion()) return;
  document.querySelectorAll<HTMLElement>(selector).forEach(btn => {
    btn.addEventListener('mousemove', (e: MouseEvent) => {
      const rect = btn.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) * 0.3;
      const dy = (e.clientY - cy) * 0.3;
      btn.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
}

// ─── Tilt Card Effect ─────────────────────────────────────────────────────────
export function initTiltCards(selector: string): void {
  if (prefersReducedMotion()) return;
  document.querySelectorAll<HTMLElement>(selector).forEach(card => {
    card.addEventListener('mousemove', (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const x = e.clientX - rect.left - cx;
      const y = e.clientY - rect.top - cy;
      const maxTilt = 8;
      const rx = (y / cy) * -maxTilt;
      const ry = (x / cx) * maxTilt;
      card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(900px) rotateX(0) rotateY(0) translateZ(0)';
    });
  });
}

// ─── Scroll-driven Timeline Spine ──────────────────────────────────────────────
export function initTimelineScrollSpine(): void {
  const container = document.getElementById('timeline-container');
  const drawLine = document.getElementById('spine-draw-line') as SVGLineElement | null;
  if (!container || !drawLine) return;
  if (prefersReducedMotion()) {
    drawLine.style.strokeDasharray = 'none';
    drawLine.style.strokeDashoffset = '0';
    return;
  }

  function updateSpine() {
    if (!container || !drawLine) return;
    const rect = container.getBoundingClientRect();
    const windowHeight = window.innerHeight;

    // Start drawing when section top enters 75% down screen, finish when section bottom reaches 30% down
    const start = windowHeight * 0.75;
    const end = windowHeight * 0.3;
    const totalDist = rect.height + (start - end);
    const current = start - rect.top;

    const progress = Math.min(Math.max(current / totalDist, 0), 1);
    const pathLength = rect.height;

    drawLine.style.strokeDasharray = `${pathLength}`;
    drawLine.style.strokeDashoffset = `${pathLength * (1 - progress)}`;
  }

  window.addEventListener('scroll', updateSpine, { passive: true });
  window.addEventListener('resize', updateSpine, { passive: true });
  updateSpine();
}
