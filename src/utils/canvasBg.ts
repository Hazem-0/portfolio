// Interactive Mouse-Following Particle Canvas Background
export function initInteractiveCanvas(canvasId: string): void {
  const canvas = document.getElementById(canvasId) as HTMLCanvasElement | null;
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const isMobile = window.innerWidth < 768;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const numParticles = reducedMotion ? 12 : isMobile ? 16 : 32;
  const particles: { x: number; y: number; vx: number; vy: number; radius: number }[] = [];

  function initParticles() {
    particles.length = 0;
    for (let i = 0; i < numParticles; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: reducedMotion ? 0 : (Math.random() - 0.5) * 0.55,
        vy: reducedMotion ? 0 : (Math.random() - 0.5) * 0.55,
        radius: Math.random() * 2 + 1,
      });
    }
  }
  initParticles();

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }, { passive: true });

  let mouseX = -1000;
  let mouseY = -1000;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  }, { passive: true });

  let isPageVisible = !document.hidden;
  document.addEventListener('visibilitychange', () => {
    isPageVisible = !document.hidden;
    if (isPageVisible && !reducedMotion) requestAnimationFrame(render);
  });

  let lastFrame = 0;

  function render(timestamp = 0) {
    if (!ctx) return;
    if (!reducedMotion && timestamp - lastFrame < 32) {
      if (isPageVisible) requestAnimationFrame(render);
      return;
    }
    lastFrame = timestamp;
    ctx.clearRect(0, 0, width, height);

    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const particleColor = isDark ? 'rgba(56, 189, 248, 0.4)' : 'rgba(37, 99, 235, 0.25)';
    const lineColor = isDark ? 'rgba(56, 189, 248, 0.08)' : 'rgba(37, 99, 235, 0.05)';

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      // Draw particle
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = particleColor;
      ctx.fill();

      // Connect to mouse
      const dx = mouseX - p.x;
      const dy = mouseY - p.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < 140) {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(mouseX, mouseY);
        ctx.strokeStyle = isDark ? `rgba(56, 189, 248, ${1 - dist / 140})` : `rgba(37, 99, 235, ${(1 - dist / 140) * 0.5})`;
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }

      // Connect neighbor particles
      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const pdx = p2.x - p.x;
        const pdy = p2.y - p.y;
        const pdist = Math.sqrt(pdx * pdx + pdy * pdy);

        if (pdist < 100) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = lineColor;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }

    if (isPageVisible && !reducedMotion) {
      requestAnimationFrame(render);
    }
  }

  render();
}
