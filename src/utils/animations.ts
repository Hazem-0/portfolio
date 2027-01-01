// Apple-Grade 3D Scroll Choreography Engine
// Lenis smooth scroll + Hero 3D Tilt-to-Flat + Sticky 3D Stacking Chapters +
// Scroll-Illuminated Keynote Words + Adaptive Frosted Chapter Header + Live Cairo Clock.
import Lenis from 'lenis';
import { inView } from 'motion';
import { syncLiquidNavIndicator } from '../components/Navbar';

const prefersReducedMotion = (): boolean =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const isTouchOrCompact = (): boolean =>
  typeof window !== 'undefined' &&
  (window.matchMedia('(pointer: coarse)').matches || window.innerWidth <= 900);

const clamp = (v: number, min = 0, max = 1): number => Math.min(Math.max(v, min), max);

let lenisInstance: Lenis | null = null;
let rafId: number | null = null;

export function pauseSmoothScroll(): void {
  lenisInstance?.stop();
}

export function resumeSmoothScroll(): void {
  lenisInstance?.start();
}

export function scrollToTarget(target: string | HTMLElement, offset = -56): void {
  const el = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target;
  if (!el) return;
  if (lenisInstance) {
    lenisInstance.scrollTo(el, { offset, duration: 1.05 });
  } else {
    const top = el.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({ top, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }
}

// ─── Lenis Damped Smooth Scroll (Desktop pointer only; native 120Hz scroll on mobile/touch) ───
export function initSmoothScroll(): void {
  if (prefersReducedMotion()) return;

  document.addEventListener('click', (e) => {
    const link = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
    if (!link) return;
    const href = link.getAttribute('href');
    if (!href || href === '#') return;
    const target = document.querySelector<HTMLElement>(href);
    if (!target) return;
    e.preventDefault();
    scrollToTarget(target, href === '#hero' ? 0 : -56);
  });

  if (isTouchOrCompact() || lenisInstance) return;

  lenisInstance = new Lenis({
    lerp: 0.085,
    smoothWheel: true,
    wheelMultiplier: 0.92,
    touchMultiplier: 1.4,
  });

  function raf(time: number): void {
    lenisInstance?.raf(time);
    rafId = requestAnimationFrame(raf);
  }
  rafId = requestAnimationFrame(raf);

  window.addEventListener('beforeunload', () => {
    if (rafId !== null) cancelAnimationFrame(rafId);
    lenisInstance?.destroy();
    lenisInstance = null;
  });
}

// ─── Focal Moment 1: Hero 3D Perspective Tilt-to-Flat Showcase ───────────────
export function initHero3DStage(): void {
  const stage = document.getElementById('hero-3d-stage');
  if (!stage) return;

  if (prefersReducedMotion()) {
    stage.style.transform = 'none';
    stage.style.opacity = '1';
    return;
  }

  let ticking = false;
  const update = (): void => {
    ticking = false;
    if (window.innerWidth <= 820) {
      stage.style.transform = 'none';
      stage.style.opacity = '1';
      return;
    }
    const progress = clamp(window.scrollY / 580);
    const eased = 1 - Math.pow(1 - progress, 3);
    const inv = 1 - eased;
    const rx = (inv * 24).toFixed(2);
    const scale = (0.87 + eased * 0.13).toFixed(4);
    const ty = (inv * 30).toFixed(1);
    const tz = (-inv * 90).toFixed(1);
    const opacity = (0.86 + eased * 0.14).toFixed(3);
    stage.style.transform = `perspective(1200px) translate3d(0, ${ty}px, ${tz}px) rotateX(${rx}deg) scale(${scale})`;
    stage.style.opacity = opacity;
  };

  const onScroll = (): void => {
    if (window.innerWidth <= 820) return;
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }, { passive: true });
  update();
}

// ─── Focal Moment 2: Sticky 3D Stacking Project Chapters ─────────────────────
export function initSticky3DStack(): void {
  const sheets = Array.from(document.querySelectorAll<HTMLElement>('.stack-sheet'));
  if (!sheets.length) return;

  if (prefersReducedMotion()) {
    sheets.forEach((s) => {
      s.style.transform = '';
      s.style.filter = '';
    });
    return;
  }

  let ticking = false;
  const update = (): void => {
    ticking = false;
    const isMobile = window.innerWidth <= 1024;

    sheets.forEach((sheet, i) => {
      const next = sheets[i + 1];
      if (isMobile || !next) {
        sheet.style.transform = '';
        sheet.style.filter = '';
        return;
      }

      const nextTop = next.getBoundingClientRect().top;
      const vh = window.innerHeight;
      // Start receding as next sheet approaches from bottom 92% of viewport to top 12%
      const progress = clamp((vh * 0.92 - nextTop) / (vh * 0.80));
      const eased = 1 - Math.pow(1 - progress, 2.2);

      const scale = (1 - eased * 0.08).toFixed(4);
      const rx = (-eased * 3).toFixed(2);
      const ty = (-eased * 18).toFixed(1);
      const bright = (1 - eased * 0.34).toFixed(3);

      sheet.style.transform = `perspective(1400px) translate3d(0, ${ty}px, 0) rotateX(${rx}deg) scale(${scale})`;
      sheet.style.filter = `brightness(${bright})`;
    });
  };

  const onScroll = (): void => {
    if (window.innerWidth <= 1024) return;
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }, { passive: true });
  update();
}

// ─── Focal Moment 3: Scroll-Illuminated Apple Keynote Typography ─────────────
export function initScrollLitWords(): void {
  const block = document.getElementById('keynote-statement');
  if (!block) return;

  const words = Array.from(block.querySelectorAll<HTMLElement>('.kn-word'));
  if (!words.length) return;

  if (prefersReducedMotion()) {
    words.forEach((w) => {
      w.style.opacity = '1';
    });
    return;
  }

  if (isTouchOrCompact()) {
    if (!('IntersectionObserver' in window)) {
      words.forEach((w) => {
        w.style.opacity = '1';
      });
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          words.forEach((w) => {
            w.style.opacity = '1';
          });
          obs.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(block);
    return;
  }

  let ticking = false;
  const update = (): void => {
    ticking = false;
    const rect = block.getBoundingClientRect();
    const vh = window.innerHeight;
    // Sweep smoothly as statement moves from lower 88% to upper 26% of viewport
    const progress = clamp((vh * 0.88 - rect.top) / (vh * 0.62 + rect.height * 0.45));
    const litCount = progress * (words.length + 1.5);

    words.forEach((word, i) => {
      const local = clamp(litCount - i, 0, 1);
      const opacity = (0.22 + local * 0.78).toFixed(3);
      word.style.opacity = opacity;
    });
  };

  const onScroll = (): void => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  update();
}

// ─── Header Nav-Spy (with bottom-of-page Contact detection) ──────────────────
export function initAdaptiveChapterHeader(): void {
  const sections = Array.from(
    document.querySelectorAll<HTMLElement>('#hero, #work-stack, #projects-gallery, #keynote, #skills, #experience, #contributions, #contact')
  );
  const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('.ah-link, .am-item'));
  if (!navLinks.length) return;

  let ticking = false;
  let lastSpyRun = 0;
  let spyTimer: number | null = null;
  let lastNavKey = '';
  const update = (): void => {
    ticking = false;
    lastSpyRun = performance.now();
    const atBottom =
      document.documentElement.scrollHeight - (window.scrollY + window.innerHeight) <= 56;

    let currentSection = '';
    if (atBottom) {
      currentSection = 'contact';
    } else {
      const probeY = Math.min(window.innerHeight * 0.28, 220);
      for (const sec of sections) {
        const r = sec.getBoundingClientRect();
        if (r.top <= probeY && r.bottom > probeY) {
          currentSection = sec.id;
          break;
        }
      }
    }

    let navKey = currentSection;
    if (currentSection === 'work-stack' || currentSection === 'projects-gallery' || currentSection === 'keynote') {
      navKey = 'work';
    }
    if (currentSection === 'contributions' || currentSection === 'experience') {
      navKey = 'background';
    }

    // Skip DOM writes when the active section has not changed (fast scrollbar drags)
    if (navKey === lastNavKey) return;
    lastNavKey = navKey;

    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('data-section') === navKey);
    });
    syncLiquidNavIndicator(navKey);
  };

  const onScroll = (): void => {
    if (window.innerWidth <= 820) {
      const now = performance.now();
      const elapsed = now - lastSpyRun;
      if (elapsed >= 120) {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(update);
        }
      } else if (spyTimer === null) {
        spyTimer = window.setTimeout(() => {
          spyTimer = null;
          if (!ticking) {
            ticking = true;
            requestAnimationFrame(update);
          }
        }, 120 - elapsed);
      }
      return;
    }
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  update();
}

// ─── Gentle Scroll Entrances ─────────────────────────────────────────────────
export function initScrollEntrances(): void {
  const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-enter]'));
  if (!nodes.length) return;

  if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
    nodes.forEach((el) => el.setAttribute('data-entered', 'true'));
    return;
  }

  const vh = window.innerHeight;
  nodes.forEach((el) => {
    if (el.getBoundingClientRect().top < vh * 0.96) el.setAttribute('data-entered', 'true');
  });

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          (entry.target as HTMLElement).setAttribute('data-entered', 'true');
          observer.unobserve(entry.target);
        }
      }
    },
    { rootMargin: '0px 0px -6% 0px', threshold: 0.05 }
  );

  nodes.forEach((el) => {
    if (el.getAttribute('data-entered') !== 'true') observer.observe(el);
  });
}

// ─── Tabular Count-Ups ───────────────────────────────────────────────────────
export function initCountUps(): void {
  document.querySelectorAll<HTMLElement>('[data-count-up]').forEach((el) => {
    const target = parseInt(el.getAttribute('data-count-up') || '0', 10);
    const suffix = el.getAttribute('data-suffix') ?? (el.textContent?.replace(/^[0-9,\s]+/, '') || '');
    const fmt = (val: number) => (val >= 1000 ? val.toLocaleString() : String(val));

    if (prefersReducedMotion()) {
      el.textContent = `${fmt(target)}${suffix}`;
      return;
    }

    let triggered = false;
    inView(
      el,
      () => {
        if (triggered) return;
        triggered = true;
        const duration = 1200;
        const start = performance.now();
        function step(now: number) {
          const progress = Math.min(Math.max(0, now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = `${fmt(Math.round(eased * target))}${suffix}`;
          if (progress < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      },
      { margin: '-10% 0px' }
    );
  });
}

// ─── Scroll-Animated Experience / Education Full-Rail Tracker ───────────────
export function initTimelineTracker(): void {
  const timelines = Array.from(document.querySelectorAll<HTMLElement>('#experience .bg-timeline'));
  if (!timelines.length) return;

  interface TrackState {
    timeline: HTMLElement;
    fillEl: HTMLElement;
    dotEl: HTMLElement;
    nodes: HTMLElement[];
    cards: Array<HTMLElement | null>;
    railHeight: number;
    nodeRatios: number[];
    lastActiveIdx: number;
  }

  const states: TrackState[] = [];

  for (const timeline of timelines) {
    const fillEl = timeline.querySelector<HTMLElement>('.bg-rail-fill');
    const dotEl = timeline.querySelector<HTMLElement>('.bg-tracker-dot');
    const nodes = Array.from(timeline.querySelectorAll<HTMLElement>('.bg-node'));
    if (!fillEl || !dotEl || nodes.length < 1) continue;

    states.push({
      timeline,
      fillEl,
      dotEl,
      nodes,
      cards: nodes.map((n) => n.closest<HTMLElement>('.bg-card')),
      railHeight: 1,
      nodeRatios: nodes.map(() => 0),
      lastActiveIdx: -1,
    });
  }

  if (!states.length) return;

  const RAIL_INSET = 24;

  const measure = (): void => {
    for (const s of states) {
      const tRect = s.timeline.getBoundingClientRect();
      const railHeight = Math.max(tRect.height - RAIL_INSET * 2, 1);
      s.railHeight = railHeight;
      s.nodeRatios = s.nodes.map((node) => {
        const r = node.getBoundingClientRect();
        const centerY = r.top - tRect.top + r.height / 2;
        return clamp((centerY - RAIL_INSET) / railHeight, 0, 1);
      });
    }
  };

  if (prefersReducedMotion()) {
    measure();
    for (const s of states) {
      s.fillEl.style.transform = 'scaleY(1)';
      s.dotEl.style.opacity = '0';
      s.nodes.forEach((n) => n.classList.add('is-reached'));
    }
    window.addEventListener('resize', measure, { passive: true });
    return;
  }

  let ticking = false;

  const update = (): void => {
    ticking = false;
    const vh = window.innerHeight;
    const atBottom =
      document.documentElement.scrollHeight - (window.scrollY + vh) <= 40;
    const startTrigger = vh * 0.76;
    const endTrigger = vh * 0.54;

    for (const s of states) {
      const tRect = s.timeline.getBoundingClientRect();
      const railTop = tRect.top + RAIL_INSET;
      const raw = (startTrigger - railTop) / (s.railHeight + (startTrigger - endTrigger));
      const progress = atBottom ? 1 : clamp(raw, 0, 1);

      s.fillEl.style.transform = `scaleY(${progress.toFixed(4)})`;
      s.dotEl.style.transform = `translate3d(0, ${(progress * s.railHeight).toFixed(1)}px, 0)`;
      s.dotEl.style.opacity = progress > 0.02 && progress < 0.98 ? '1' : '0';

      let activeIdx = -1;
      s.nodes.forEach((node, i) => {
        const reached = progress >= s.nodeRatios[i] - 0.02;
        node.classList.toggle('is-reached', reached);
        node.classList.remove('is-primary');
        if (reached) activeIdx = i;
      });

      if (activeIdx !== s.lastActiveIdx) {
        s.lastActiveIdx = activeIdx;
        s.nodes.forEach((node, i) => {
          const isActive = i === activeIdx;
          node.classList.toggle('is-active', isActive);
          s.cards[i]?.classList.toggle('is-tracked', isActive);
        });
      }
    }
  };

  const onScroll = (): void => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  };

  measure();
  update();

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', () => {
    measure();
    onScroll();
  }, { passive: true });
  document.fonts?.ready.then(() => {
    measure();
    onScroll();
  });
}

// ─── Live Cairo Clock (for Contact chapter) ──────────────────────────────────
export function initLiveCairoClock(): void {
  const el = document.getElementById('live-cairo-clock');
  if (!el) return;

  const fmt = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Africa/Cairo',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

  const tick = () => {
    el.textContent = fmt.format(new Date());
  };
  tick();
  window.setInterval(tick, 1000);
}
