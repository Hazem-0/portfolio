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
          <feGaussianBlur in="SourceGraphic" stdDeviation="6.5" result="blur" />
          <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9" result="goo" />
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

  const normalizeKey = (raw: string): string => {
    if (!raw || raw === 'hero') return 'work';
    return items.some((el) => el.getAttribute('data-section') === raw) ? raw : 'work';
  };

  const findItem = (key: string): HTMLAnchorElement | undefined =>
    items.find((el) => el.getAttribute('data-section') === key);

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
    const bridgeScaleY = gap > 1 ? clamp(1 - gap / 260, 0.54, 0.96) : 1;

    const leadScaleY = gap > 1 ? 1 - clamp(gap * 0.0008, 0, 0.09) : 1;
    const tailScaleY = gap > 1 ? 1 - clamp(gap * 0.0014, 0, 0.16) : 1;

    if (prefix === 'ah') {
      if (leadEl) {
        leadEl.style.width = `${safeLeadW.toFixed(2)}px`;
        leadEl.style.transform = `translate3d(${leadX.toFixed(2)}px, 0, 0) scaleY(${leadScaleY.toFixed(4)})`;
      }
      if (tailEl) {
        tailEl.style.width = `${safeTailW.toFixed(2)}px`;
        tailEl.style.transform = `translate3d(${tailX.toFixed(2)}px, 0, 0) scaleY(${tailScaleY.toFixed(4)})`;
      }
      if (bridgeEl) {
        bridgeEl.style.width = `${bridgeW.toFixed(2)}px`;
        bridgeEl.style.transform = `translate3d(${bridgeX.toFixed(2)}px, 0, 0) scaleY(${bridgeScaleY.toFixed(4)})`;
      }
    }

    if (crestEl) {
      const crestScaleY = gap > 1 ? clamp(1 - gap / 620, 0.84, 1) : 1;
      const sheenX = clamp(50 + vLeadX * 0.032, 20, 80);
      crestEl.style.width = `${envSpan.toFixed(2)}px`;
      crestEl.style.transform = `translate3d(${envLeft.toFixed(2)}px, 0, 0) scaleY(${crestScaleY.toFixed(4)})`;
      crestEl.style.setProperty('--sheen-x', `${sheenX.toFixed(1)}%`);
    }
  };

  const step = (now: number): void => {
    const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.032) : 0.016;
    lastTime = now;

    // Lead droplet — nimble front pull
    const aLeadX = 140 * (targetX - leadX) - 17.5 * vLeadX;
    vLeadX += aLeadX * dt;
    leadX += vLeadX * dt;

    const aLeadW = 165 * (targetW - leadW) - 19 * vLeadW;
    vLeadW += aLeadW * dt;
    leadW += vLeadW * dt;

    // Tail droplet — viscous trailing anchor that stretches a continuous water neck
    const aTailX = 56 * (targetX - tailX) - 12.2 * vTailX;
    vTailX += aTailX * dt;
    tailX += vTailX * dt;

    const aTailW = 68 * (targetW - tailW) - 13 * vTailW;
    vTailW += aTailW * dt;
    tailW += vTailW * dt;

    applyWaterGeometry();

    const settled =
      Math.abs(targetX - leadX) < 0.15 &&
      Math.abs(vLeadX) < 1 &&
      Math.abs(targetW - leadW) < 0.15 &&
      Math.abs(vLeadW) < 1 &&
      Math.abs(targetX - tailX) < 0.15 &&
      Math.abs(vTailX) < 1 &&
      Math.abs(targetW - tailW) < 0.15 &&
      Math.abs(vTailW) < 1;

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
    const item = findItem(key);
    if (!item) return;

    const navRect = navEl.getBoundingClientRect();
    const itemRect = item.getBoundingClientRect();
    if (navRect.width <= 0 || itemRect.width <= 0) return;

    targetX = itemRect.left - navRect.left;
    targetW = itemRect.width;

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
    moveToKey(displayKey(), true);
  };

  // Position visibly on 'work' immediately upon mount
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
