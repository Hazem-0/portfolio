// Dual-Theme Warm WebGL 3D Earth Globe (COBE Engine) — Warm Paper / Charcoal-Espresso + Vermilion Signal
import createGlobe, { Globe } from 'cobe';
import { playTapSound } from '../utils/audio';

const REGION_COORDS: Record<string, { phi: number; theta: number }> = {
  global:   { phi: 4.16, theta: 0.25 },
  emea:     { phi: 4.45, theta: 0.35 },
  americas: { phi: 0.85, theta: 0.30 },
  apac:     { phi: 2.35, theta: 0.28 },
};

export function initGlobe3D(canvasId: string): void {
  const canvas = document.getElementById(canvasId) as HTMLCanvasElement | null;
  if (!canvas) return;

  let phi = 4.16;
  let theta = 0.25;
  let targetPhi: number | null = null;
  let targetTheta: number | null = null;
  let focusHoldUntil = 0;
  let pointerInteracting: number | null = null;
  let pointerInteractionMovement = 0;
  let currentGlobe: Globe | null = null;
  let rafId: number | null = null;

  const isDarkTheme = () => document.documentElement.getAttribute('data-theme') === 'dark';

  function createGlobeInstance() {
    if (currentGlobe) {
      currentGlobe.destroy();
      currentGlobe = null;
    }
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }

    const rect = canvas?.getBoundingClientRect();
    const width = Math.max(rect && rect.width > 50 ? rect.width : 158, 150);
    const isDark = isDarkTheme();

    const baseColor: [number, number, number] = isDark ? [0.16, 0.12, 0.09] : [0.95, 0.93, 0.89];
    const markerColor: [number, number, number] = isDark ? [0.94, 0.45, 0.24] : [0.85, 0.27, 0.06];
    const glowColor: [number, number, number] = isDark ? [0.35, 0.16, 0.08] : [0.96, 0.89, 0.83];
    const cairoColor: [number, number, number] = isDark ? [0.33, 0.76, 0.51] : [0.09, 0.42, 0.23];

    try {
      currentGlobe = createGlobe(canvas!, {
        devicePixelRatio: Math.min(window.devicePixelRatio || 2, 2),
        width: width * 2,
        height: width * 2,
        phi,
        theta,
        dark: isDark ? 1 : 0,
        diffuse: isDark ? 1.15 : 0.95,
        mapSamples: 14000,
        mapBrightness: isDark ? 5.2 : 2.8,
        baseColor,
        markerColor,
        glowColor,
        markers: [
          { location: [30.0444, 31.2357], size: 0.1, color: cairoColor },
          { location: [51.5074, -0.1278], size: 0.05, color: markerColor },
          { location: [37.7749, -122.4194], size: 0.05, color: markerColor },
          { location: [35.6762, 139.6503], size: 0.05, color: markerColor },
          { location: [25.2048, 55.2708], size: 0.05, color: markerColor },
        ],
        arcs: [
          { from: [30.0444, 31.2357], to: [51.5074, -0.1278] },
          { from: [30.0444, 31.2357], to: [25.2048, 55.2708] },
          { from: [30.0444, 31.2357], to: [37.7749, -122.4194] },
          { from: [30.0444, 31.2357], to: [35.6762, 139.6503] },
        ],
        arcColor: markerColor,
        arcWidth: 1.0,
        arcHeight: 0.3,
      });

      function animate() {
        if (currentGlobe) {
          const now = performance.now();
          if (targetPhi !== null && targetTheta !== null && now < focusHoldUntil) {
            phi += (targetPhi - phi) * 0.08;
            theta += (targetTheta - theta) * 0.08;
          } else {
            targetPhi = null;
            targetTheta = null;
            if (pointerInteracting === null) phi += 0.0028;
          }
          currentGlobe.update({ phi: phi + pointerInteractionMovement, theta });
        }
        rafId = requestAnimationFrame(animate);
      }
      animate();
    } catch (e) {
      console.warn('COBE WebGL Globe error:', e);
    }
  }

  createGlobeInstance();

  const regionButtons = document.querySelectorAll<HTMLButtonElement>('[data-globe-region]');
  regionButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = REGION_COORDS[(btn.getAttribute('data-globe-region') || 'global').toLowerCase()];
      if (!target) return;
      regionButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      phi = ((phi % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
      targetPhi = target.phi;
      targetTheta = target.theta;
      focusHoldUntil = performance.now() + 3500;
      playTapSound(640, 0.03);
    });
  });

  canvas.style.cursor = 'grab';
  canvas.style.touchAction = 'pan-y';
  canvas.addEventListener('pointerdown', (e) => {
    targetPhi = null;
    pointerInteracting = e.clientX - pointerInteractionMovement;
    canvas.style.cursor = 'grabbing';
  });
  window.addEventListener('pointerup', () => {
    if (pointerInteracting !== null) {
      phi += pointerInteractionMovement;
      pointerInteractionMovement = 0;
      pointerInteracting = null;
      canvas.style.cursor = 'grab';
    }
  });
  window.addEventListener('pointermove', (e) => {
    if (pointerInteracting !== null) {
      pointerInteractionMovement = (e.clientX - pointerInteracting) * 0.005;
    }
  });

  let resizeTimeout: number | undefined;
  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimeout);
    resizeTimeout = window.setTimeout(() => createGlobeInstance(), 200);
  });

  const observer = new MutationObserver(() => createGlobeInstance());
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
}
