// Minimalist Full-Width Frosted Header (Apple Studio style, Dual-Theme + Bigger Logo)
import { iconSvg } from '../utils/icons';
import { toggleTheme } from '../utils/theme';
import { playTapSound } from '../utils/audio';

export function renderHazemLogoSvg(size = 28): string {
  return `
    <svg width="${size}" height="${size}" viewBox="48 8 144 144" fill="none" aria-hidden="true">
      <path d="M 120 16 A 64 64 0 1 0 120 144" stroke="currentColor" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 88 25 L 74 124" stroke="currentColor" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 56 80 L 154 64" stroke="currentColor" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 102 140 L 120 16" stroke="currentColor" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 120 16 L 150 96" stroke="currentColor" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 150 96 L 174 46 A 64 64 0 0 1 168 122" stroke="currentColor" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `;
}

export function renderNavbar(): string {
  return `
    <svg class="liquid-goo-defs" width="0" height="0" aria-hidden="true">
      <defs>
        <filter id="liquid-goo" x="-30%" y="-80%" width="160%" height="260%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="5.2" result="blur" />
          <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -8" result="goo" />
          <feComposite in="SourceGraphic" in2="goo" operator="atop" />
        </filter>
      </defs>
    </svg>

    <header class="apple-header" id="apple-header" role="banner">
      <div class="ah-inner studio-wrap">
        <a href="#hero" class="ah-brand" aria-label="Hazem Abdelraouf — Back to top">
          ${renderHazemLogoSvg(28)}
          <span>Hazem</span>
        </a>

        <nav class="ah-nav" id="ah-nav" aria-label="Primary navigation">
          <span class="ah-water-layer" id="ah-water-layer" aria-hidden="true">
            <span class="ah-water-goo">
              <span class="ah-drop ah-drop-tail"></span>
              <span class="ah-drop ah-drop-bridge"></span>
              <span class="ah-drop ah-drop-lead"></span>
            </span>
            <span class="ah-water-crest"></span>
          </span>
          <a href="#work-stack" class="ah-link" data-section="work">Work</a>
          <a href="#skills" class="ah-link" data-section="skills">Skills</a>
          <a href="#experience" class="ah-link" data-section="background">Background</a>
          <a href="#contact" class="ah-link" data-section="contact">Contact</a>
        </nav>

        <div class="ah-actions">
          <button
            type="button"
            class="ah-theme-btn"
            id="theme-toggle-btn"
            aria-label="Switch to Light Mode"
            title="Switch to Light Mode"
          >
            <span id="theme-toggle-icon"></span>
          </button>
          <a href="/cv.pdf" download class="ah-cv">CV</a>
        </div>
      </div>
    </header>

    <nav class="apple-mobile-nav" id="apple-mobile-nav" aria-label="Mobile navigation">
      <span class="am-water-layer" id="am-water-layer" aria-hidden="true">
        <span class="am-water-goo">
          <span class="am-drop am-drop-tail"></span>
          <span class="am-drop am-drop-bridge"></span>
          <span class="am-drop am-drop-lead"></span>
        </span>
        <span class="am-water-crest"></span>
      </span>
      <a href="#work-stack" class="am-item" data-section="work">
        ${iconSvg('layers', { size: 18 })}
        <span>Work</span>
      </a>
      <a href="#skills" class="am-item" data-section="skills">
        ${iconSvg('code-2', { size: 18 })}
        <span>Skills</span>
      </a>
      <a href="#experience" class="am-item" data-section="background">
        ${iconSvg('briefcase', { size: 18 })}
        <span>Background</span>
      </a>
      <a href="#contact" class="am-item" data-section="contact">
        ${iconSvg('mail', { size: 18 })}
        <span>Contact</span>
      </a>
    </nav>
  `;
}

interface WaterDropController {
  syncActiveKey: (key: string) => void;
  measure: () => void;
}

const prefersReducedMotion = (): boolean =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const clamp = (v: number, min: number, max: number): number => Math.min(Math.max(v, min), max);

function createWaterDropController(
  navEl: HTMLElement,
  layerEl: HTMLElement,
  prefix: 'ah' | 'am',
  itemSelector: string,
  enableHover: boolean
): WaterDropController {
  const items = Array.from(navEl.querySelectorAll<HTMLAnchorElement>(itemSelector));
  const leadEl = layerEl.querySelector<HTMLElement>(`.${prefix}-drop-lead`);
  const bridgeEl = layerEl.querySelector<HTMLElement>(`.${prefix}-drop-bridge`);
  const tailEl = layerEl.querySelector<HTMLElement>(`.${prefix}-drop-tail`);
  const crestEl = layerEl.querySelector<HTMLElement>(`.${prefix}-water-crest`);

  let leadX = 0;
  let leadW = 0;
  let vLeadX = 0;
  let vLeadW = 0;

  let tailX = 0;
  let tailW = 0;
  let vTailX = 0;
  let vTailW = 0;

  let targetX = 0;
  let targetW = 0;
  let hasPositioned = false;
  let rafId: number | null = null;
  let lastTime = 0;

  let activeKey = 'work';
  let previewKey: string | null = null;
  let lockUntil = 0;

  // Cache item offsets relative to navEl so scroll never triggers layout reflow
  const geomCache = new Map<string, { x: number; w: number }>();
  let lastCrestW = -1;
  let lastSheenPct = -1;

  const rebuildCache = (): void => {
    const navRect = navEl.getBoundingClientRect();
    if (navRect.width <= 0) return;
    geomCache.clear();
    items.forEach((el) => {
      const k = el.getAttribute('data-section');
      if (!k) return;
      const r = el.getBoundingClientRect();
      if (r.width > 0) {
        geomCache.set(k, { x: r.left - navRect.left, w: r.width });
      }
    });
  };

  const normalizeKey = (raw: string): string => {
    if (!raw || raw === 'hero') return 'work';
    return items.some((el) => el.getAttribute('data-section') === raw) ? raw : 'work';
  };

  const applyWaterGeometry = (): void => {
    const safeLeadW = Math.max(leadW, 8);
    const safeTailW = Math.max(tailW, 8);

    const leadCenter = leadX + safeLeadW / 2;
    const tailCenter = tailX + safeTailW / 2;
    const gap = Math.abs(leadCenter - tailCenter);

    const envLeft = Math.min(leadX, tailX);
    const envRight = Math.max(leadX + safeLeadW, tailX + safeTailW);
    const envSpan = Math.max(envRight - envLeft, 8);

    // Bridge spans continuously between lead and tail with a surface-tension pinched waist
    const bridgeW = Math.min(
      Math.max(gap * 0.92, Math.min(safeLeadW, safeTailW) * 0.55),
      envSpan * 0.95
    );
    const bridgeCenter = (leadCenter + tailCenter) / 2;
    const bridgeX = bridgeCenter - bridgeW / 2;
    const bridgeScaleY = gap > 1 ? clamp(1 - gap / 260, 0.56, 0.96) : 1;

    const leadScaleY = gap > 1 ? 1 - clamp(gap * 0.0007, 0, 0.08) : 1;
    const tailScaleY = gap > 1 ? 1 - clamp(gap * 0.0012, 0, 0.14) : 1;

    // Pure GPU transform-only updates (100px CSS base width with transform-origin: left center)
    if (prefix === 'ah') {
      if (leadEl) {
        leadEl.style.transform = `translate3d(${leadX.toFixed(1)}px, 0, 0) scaleX(${(safeLeadW / 100).toFixed(4)}) scaleY(${leadScaleY.toFixed(4)})`;
      }
      if (tailEl) {
        tailEl.style.transform = `translate3d(${tailX.toFixed(1)}px, 0, 0) scaleX(${(safeTailW / 100).toFixed(4)}) scaleY(${tailScaleY.toFixed(4)})`;
      }
      if (bridgeEl) {
        bridgeEl.style.transform = `translate3d(${bridgeX.toFixed(1)}px, 0, 0) scaleX(${(bridgeW / 100).toFixed(4)}) scaleY(${bridgeScaleY.toFixed(4)})`;
      }
    }

    if (crestEl) {
      const crestScaleY = gap > 1 ? clamp(1 - gap / 620, 0.86, 1) : 1;
      const roundedW = Math.round(envSpan * 2) / 2;
      if (roundedW !== lastCrestW) {
        lastCrestW = roundedW;
        crestEl.style.width = `${roundedW}px`;
      }
      crestEl.style.transform = `translate3d(${envLeft.toFixed(1)}px, 0, 0) scaleY(${crestScaleY.toFixed(4)})`;
      const sheenPct = Math.round(clamp(50 + vLeadX * 0.022, 20, 80));
      if (sheenPct !== lastSheenPct) {
        lastSheenPct = sheenPct;
        crestEl.style.setProperty('--sheen-x', `${sheenPct}%`);
      }
    }
  };

  const step = (now: number): void => {
    const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.032) : 0.016;
    lastTime = now;

    // Lead droplet — crisp, snappy pull
    const aLeadX = 380 * (targetX - leadX) - 28 * vLeadX;
    vLeadX += aLeadX * dt;
    leadX += vLeadX * dt;

    const aLeadW = 400 * (targetW - leadW) - 29 * vLeadW;
    vLeadW += aLeadW * dt;
    leadW += vLeadW * dt;

    // Tail droplet — viscous trailing bridge that catches up cleanly (~260ms)
    const aTailX = 185 * (targetX - tailX) - 21 * vTailX;
    vTailX += aTailX * dt;
    tailX += vTailX * dt;

    const aTailW = 200 * (targetW - tailW) - 22 * vTailW;
    vTailW += aTailW * dt;
    tailW += vTailW * dt;

    applyWaterGeometry();

    const settled =
      Math.abs(targetX - leadX) < 0.25 &&
      Math.abs(vLeadX) < 2.5 &&
      Math.abs(targetW - leadW) < 0.25 &&
      Math.abs(vLeadW) < 2.5 &&
      Math.abs(targetX - tailX) < 0.25 &&
      Math.abs(vTailX) < 2.5 &&
      Math.abs(targetW - tailW) < 0.25 &&
      Math.abs(vTailW) < 2.5;

    if (settled) {
      leadX = targetX;
      leadW = targetW;
      tailX = targetX;
      tailW = targetW;
      vLeadX = 0;
      vLeadW = 0;
      vTailX = 0;
      vTailW = 0;
      applyWaterGeometry();
      rafId = null;
      lastTime = 0;
      return;
    }

    rafId = requestAnimationFrame(step);
  };

  const moveToKey = (rawKey: string, instant = false): void => {
    const key = normalizeKey(rawKey);
    let geom = geomCache.get(key);
    if (!geom) {
      rebuildCache();
      geom = geomCache.get(key);
    }
    if (!geom) return;

    targetX = geom.x;
    targetW = geom.w;

    const shouldSnap = instant || !hasPositioned || prefersReducedMotion();
    if (shouldSnap) {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
        lastTime = 0;
      }
      leadX = targetX;
      leadW = targetW;
      tailX = targetX;
      tailW = targetW;
      vLeadX = 0;
      vLeadW = 0;
      vTailX = 0;
      vTailW = 0;
      hasPositioned = true;
      applyWaterGeometry();
      return;
    }

    if (rafId === null) {
      lastTime = 0;
      rafId = requestAnimationFrame(step);
    }
  };

  const displayKey = (): string => previewKey ?? activeKey;

  if (enableHover) {
    items.forEach((item) => {
      const key = item.getAttribute('data-section') || 'work';
      item.addEventListener('pointerenter', () => {
        previewKey = key;
        moveToKey(key);
      });
      item.addEventListener('focus', () => {
        previewKey = key;
        moveToKey(key);
      });
    });

    navEl.addEventListener('pointerleave', () => {
      previewKey = null;
      moveToKey(activeKey);
    });

    navEl.addEventListener('focusout', (e) => {
      const next = (e as FocusEvent).relatedTarget as HTMLElement | null;
      if (!next || !navEl.contains(next)) {
        previewKey = null;
        moveToKey(activeKey);
      }
    });
  }

  items.forEach((item) => {
    item.addEventListener('click', () => {
      const key = normalizeKey(item.getAttribute('data-section') || 'work');
      activeKey = key;
      previewKey = null;
      lockUntil = performance.now() + 850;
      moveToKey(key);
    });
  });

  const syncActiveKey = (rawKey: string): void => {
    if (performance.now() < lockUntil) return;
    const key = normalizeKey(rawKey);
    if (key === activeKey && hasPositioned) return;
    activeKey = key;
    if (previewKey === null) {
      moveToKey(activeKey);
    }
  };

  const measure = (): void => {
    rebuildCache();
    moveToKey(displayKey(), true);
  };

  // Cache geometry and position visibly on 'work' immediately upon mount
  rebuildCache();
  moveToKey(activeKey, true);

  return { syncActiveKey, measure };
}

let waterControllers: WaterDropController[] = [];

export function syncLiquidNavIndicator(navKey: string): void {
  waterControllers.forEach((ctrl) => ctrl.syncActiveKey(navKey));
}

export function initNavbarEvents(): void {
  const themeBtn = document.getElementById('theme-toggle-btn');
  themeBtn?.addEventListener('click', () => {
    toggleTheme();
    playTapSound(640, 0.03);
  });

  waterControllers = [];

  const desktopNav = document.getElementById('ah-nav');
  const desktopLayer = document.getElementById('ah-water-layer');
  if (desktopNav && desktopLayer) {
    waterControllers.push(createWaterDropController(desktopNav, desktopLayer, 'ah', '.ah-link', true));
  }

  const mobileNav = document.getElementById('apple-mobile-nav');
  const mobileLayer = document.getElementById('am-water-layer');
  if (mobileNav && mobileLayer) {
    waterControllers.push(createWaterDropController(mobileNav, mobileLayer, 'am', '.am-item', false));
  }

  if (waterControllers.length > 0) {
    const remeasure = () => waterControllers.forEach((ctrl) => ctrl.measure());
    window.addEventListener('resize', remeasure, { passive: true });
    document.fonts?.ready.then(remeasure);
  }
}
