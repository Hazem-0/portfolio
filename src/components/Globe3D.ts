// High-End WebGL 3D Interactive Earth Globe (Powered by COBE WebGL Engine with Glowing Arcs)
import createGlobe, { Globe } from 'cobe';
import { playTapSound } from '../utils/audio';

const REGION_COORDS: Record<string, { phi: number; theta: number }> = {
  global:   { phi: 4.16, theta: 0.25 },
  emea:     { phi: 4.45, theta: 0.35 },
  americas: { phi: 0.85, theta: 0.30 },
  apac:     { phi: 2.35, theta: 0.28 },
};

const CITY_COORDS: Record<string, { lat: number; lng: number; phi: number; theta: number }> = {
  cairo:  { lat: 30.0444, lng: 31.2357,  phi: 4.16, theta: 0.25 },
  dubai:  { lat: 25.2048, lng: 55.2708,  phi: 3.74, theta: 0.22 },
  london: { lat: 51.5074, lng: -0.1278,  phi: 4.71, theta: 0.48 },
  sf:     { lat: 37.7749, lng: -122.4194, phi: 0.56, theta: 0.32 },
  tokyo:  { lat: 35.6762, lng: 139.6503, phi: 2.27, theta: 0.30 },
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

  const isDarkTheme = () => document.documentElement.getAttribute('data-theme') !== 'light';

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
    const width = Math.max(rect && rect.width > 50 ? rect.width : 210, 190);
    const isDark = isDarkTheme();

    try {
      currentGlobe = createGlobe(canvas!, {
        devicePixelRatio: Math.min(window.devicePixelRatio || 2, 2),
        width: width * 2,
        height: width * 2,
        phi,
        theta,
        dark: isDark ? 1 : 0,
        diffuse: isDark ? 1.2 : 0.85,
        mapSamples: 16000,
        mapBrightness: isDark ? 6 : 2.8,
        baseColor: isDark ? [0.08, 0.14, 0.24] : [0.93, 0.96, 0.99],
        markerColor: isDark ? [0.2, 0.85, 1.0] : [0.12, 0.45, 0.95],
        glowColor: isDark ? [0.15, 0.55, 1.0] : [0.25, 0.65, 1.0],
        markers: [
          // Cairo, Egypt primary beacon
          { location: [30.0444, 31.2357], size: 0.1, color: isDark ? [0.2, 0.95, 0.65] : [0.05, 0.6, 0.4] },
          // Global Tech Connections
          { location: [51.5074, -0.1278], size: 0.05, color: [0.2, 0.7, 1.0] }, // London
          { location: [37.7749, -122.4194], size: 0.05, color: [0.2, 0.7, 1.0] }, // SF
          { location: [35.6762, 139.6503], size: 0.05, color: [0.2, 0.7, 1.0] }, // Tokyo
          { location: [25.2048, 55.2708], size: 0.05, color: [0.2, 0.7, 1.0] } // Dubai
        ],
        arcs: [
          { from: [30.0444, 31.2357], to: [51.5074, -0.1278] }, // Cairo -> London
          { from: [30.0444, 31.2357], to: [25.2048, 55.2708] }, // Cairo -> Dubai
          { from: [30.0444, 31.2357], to: [37.7749, -122.4194] }, // Cairo -> SF
          { from: [30.0444, 31.2357], to: [35.6762, 139.6503] }  // Cairo -> Tokyo
        ],
        arcColor: isDark ? [0.2, 0.7, 1.0] : [0.1, 0.5, 0.95],
        arcWidth: 1.2,
        arcHeight: 0.32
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
            if (pointerInteracting === null) {
              phi += 0.0032;
            }
          }

          const isDarkNow = isDarkTheme();
          currentGlobe.update({
            phi: phi + pointerInteractionMovement,
            theta,
            dark: isDarkNow ? 1 : 0,
            baseColor: isDarkNow ? [0.08, 0.14, 0.24] : [0.93, 0.96, 0.99],
            markerColor: isDarkNow ? [0.2, 0.85, 1.0] : [0.12, 0.45, 0.95],
            glowColor: isDarkNow ? [0.15, 0.55, 1.0] : [0.25, 0.65, 1.0]
          });
        }
        rafId = requestAnimationFrame(animate);
      }

      animate();
    } catch (e) {
      console.warn('COBE WebGL Globe initialization error:', e);
    }
  }

  createGlobeInstance();

  // Bind Region & City Beacon Jump Buttons
  const regionButtons = document.querySelectorAll<HTMLButtonElement>('[data-globe-region], [data-globe-city]');
  regionButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const regionKey = (btn.getAttribute('data-globe-region') || btn.getAttribute('data-globe-city') || 'global').toLowerCase();
      const target = REGION_COORDS[regionKey] || CITY_COORDS[regionKey];
      if (!target) return;

      regionButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Normalize current phi so shortest rotation is used
      phi = ((phi % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
      targetPhi = target.phi;
      targetTheta = target.theta;
      focusHoldUntil = performance.now() + 3500;
      playTapSound(680, 0.03);
    });
  });

  // Pointer & Drag Physics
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

  window.addEventListener('pointerout', () => {
    if (pointerInteracting !== null) {
      phi += pointerInteractionMovement;
      pointerInteractionMovement = 0;
      pointerInteracting = null;
      canvas.style.cursor = 'grab';
    }
  });

  window.addEventListener('pointermove', (e) => {
    if (pointerInteracting !== null) {
      const delta = e.clientX - pointerInteracting;
      pointerInteractionMovement = delta * 0.005;
    }
  });

  // Re-render on window resize
  let resizeTimeout: any = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      createGlobeInstance();
    }, 200);
  });

  // Recreate on theme change
  const observer = new MutationObserver(() => {
    createGlobeInstance();
  });
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
}
