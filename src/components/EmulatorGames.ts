// Dragon Ball Z × Android Mobile Dev Arcade & Capsule Corp Communicator
import { iconSvg } from '../utils/icons';
import {
  unlockEasterEgg,
  triggerEmojiShower,
  triggerScouterScan,
  triggerKamehamehaBeam,
} from '../utils/easterEggs';

type LogcatCallback = (level: 'I' | 'D' | 'W', tag: string, message: string) => void;
type ToastCallback = (message: string) => void;

let activeGameCleanup: (() => void) | null = null;

export function cleanupActiveEmulatorGame(): void {
  if (activeGameCleanup) {
    activeGameCleanup();
    activeGameCleanup = null;
  }
}

export function renderArcadeApp(initialGame: 'flappy' | 'bug' | 'snake' = 'flappy'): string {
  return `
    <div class="android-in-app-screen slide-up-screen" style="background: linear-gradient(165deg, #090D16 0%, #17132B 100%);">
      <div class="in-app-header" style="padding: 12px 14px 8px;">
        <button class="in-app-back-btn" id="in-app-close-btn" title="Back to Home">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
        </button>
        <div class="in-app-title" style="display:flex; align-items:center; gap:6px; font-size:0.88rem;">
          <span style="font-size:1rem;">🐉</span>
          <span>Z-Fighter Arcade</span>
        </div>
        <span style="font-family:var(--font-mono); font-size:0.58rem; color:#FBBF24; background:rgba(251,191,36,0.15); padding:2px 7px; border-radius:99px; border:1px solid rgba(251,191,36,0.35);">OVER 9000</span>
      </div>

      <!-- Game Selector Tabs -->
      <div class="arcade-tabs-bar" role="tablist">
        <button type="button" class="arcade-tab-btn ${initialGame === 'flappy' ? 'active' : ''}" data-game-tab="flappy">
          ☁️ Nimbus
        </button>
        <button type="button" class="arcade-tab-btn ${initialGame === 'bug' ? 'active' : ''}" data-game-tab="bug">
          🟢 Ki Radar
        </button>
        <button type="button" class="arcade-tab-btn ${initialGame === 'snake' ? 'active' : ''}" data-game-tab="snake">
          🐉 Shenron
        </button>
      </div>

      <!-- Dynamic Game Viewport -->
      <div class="arcade-viewport" id="arcade-game-viewport"></div>
    </div>
  `;
}

export function initArcadeAppEvents(
  initialGame: 'flappy' | 'bug' | 'snake',
  appendLogcat: LogcatCallback,
  showToast: ToastCallback
): void {
  unlockEasterEgg('db_7_star');

  const viewport = document.getElementById('arcade-game-viewport');
  if (!viewport) return;

  function loadGame(gameKey: 'flappy' | 'bug' | 'snake') {
    cleanupActiveEmulatorGame();
    document.querySelectorAll('.arcade-tab-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-game-tab') === gameKey);
    });

    if (gameKey === 'flappy') {
      mountNimbusDroid(viewport!, appendLogcat, showToast);
    } else if (gameKey === 'bug') {
      mountDragonRadarBlast(viewport!, appendLogcat, showToast);
    } else if (gameKey === 'snake') {
      mountShenronSnake(viewport!, appendLogcat, showToast);
    }
  }

  document.querySelectorAll<HTMLButtonElement>('.arcade-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const g = (btn.getAttribute('data-game-tab') || 'flappy') as 'flappy' | 'bug' | 'snake';
      loadGame(g);
    });
  });

  loadGame(initialGame);
}

// ─── GAME 1: NIMBUS DROID (Super Saiyan Android Bot on Flying Nimbus) ───────

function mountNimbusDroid(
  container: HTMLElement,
  appendLogcat: LogcatCallback,
  showToast: ToastCallback
): void {
  const bestKey = 'hazem_nimbus_droid_best';
  let bestScore = parseInt(localStorage.getItem(bestKey) || '0', 10) || 0;

  container.innerHTML = `
    <div class="arcade-game-shell">
      <div class="arcade-score-row">
        <span>KI POWER: <strong id="flappy-score" style="color:#38BDF8;">0</strong></span>
        <span>MAX KI: <strong id="flappy-best" style="color:#FBBF24;">${bestScore}</strong></span>
      </div>
      <div class="arcade-canvas-box">
        <canvas id="flappy-canvas" width="248" height="270"></canvas>
        <div class="arcade-overlay" id="flappy-overlay">
          <div style="font-size:1.6rem; margin-bottom:4px;">☁️🤖⚡</div>
          <div class="arcade-overlay-title" id="flappy-status-title">Flying Nimbus Droid</div>
          <div class="arcade-overlay-sub" id="flappy-status-sub">Ride Kinto'un through Red Ribbon ANR towers &amp; collect Dragon Balls!</div>
          <button type="button" class="arcade-start-btn" id="flappy-start-btn">RIDE NIMBUS</button>
        </div>
      </div>
      <div class="arcade-footer-hint">Tap screen or press <kbd>Space</kbd> to boost Flying Nimbus</div>
    </div>
  `;

  const canvas = document.getElementById('flappy-canvas') as HTMLCanvasElement | null;
  const overlay = document.getElementById('flappy-overlay');
  const startBtn = document.getElementById('flappy-start-btn');
  const scoreEl = document.getElementById('flappy-score');
  const bestEl = document.getElementById('flappy-best');
  const titleEl = document.getElementById('flappy-status-title');
  const subEl = document.getElementById('flappy-status-sub');

  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let rafId = 0;
  let running = false;
  let score = 0;
  let birdY = 125;
  let birdVel = 0;
  const gravity = 0.25;
  const jumpImpulse = -4.7;
  const birdX = 54;
  const birdRadius = 11;

  interface Pipe {
    x: number;
    topH: number;
    gap: number;
    passed: boolean;
    hasBall: boolean;
    ballCollected: boolean;
  }
  let pipes: Pipe[] = [];
  let frameCount = 0;

  function resetGame() {
    score = 0;
    birdY = 125;
    birdVel = 0;
    pipes = [];
    frameCount = 0;
    if (scoreEl) scoreEl.textContent = '0';
  }

  function flap() {
    if (!running) {
      startGame();
      return;
    }
    birdVel = jumpImpulse;
  }

  function startGame() {
    resetGame();
    running = true;
    if (overlay) overlay.style.display = 'none';
    birdVel = jumpImpulse;
    appendLogcat('I', 'NimbusEngine', 'Super Saiyan Android mounted Flying Nimbus (120Hz)');
    cancelAnimationFrame(rafId);
    loop();
  }

  function gameOver() {
    running = false;
    cancelAnimationFrame(rafId);
    if (score > bestScore) {
      bestScore = score;
      localStorage.setItem(bestKey, String(bestScore));
      if (bestEl) bestEl.textContent = String(bestScore);
      showToast(`New Scouter Record: ${bestScore} Ki! 🏆`);
    }
    appendLogcat('W', 'RedRibbonDefense', `Nimbus collided! Final Ki=${score}, Max=${bestScore}`);
    if (titleEl) titleEl.textContent = score >= 10 ? 'Super Saiyan Flight! ⚡' : 'Hit Red Ribbon Tower!';
    if (subEl) subEl.textContent = `Ki Power: ${score} · Eat a Senzu Bean & Retry!`;
    if (startBtn) startBtn.textContent = 'EAT SENZU & RETRY';
    if (overlay) overlay.style.display = 'flex';
  }

  function drawNimbusDroid(x: number, y: number, vel: number) {
    if (!ctx) return;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(Math.max(-0.4, Math.min(0.5, vel * 0.07)));

    // Golden Nimbus Cloud Trail
    ctx.fillStyle = 'rgba(250, 204, 21, 0.45)';
    ctx.beginPath();
    ctx.ellipse(-16, 7, 10, 4, 0, 0, Math.PI * 2);
    ctx.fill();

    // Super Saiyan Golden Spiky Hair / Aura
    ctx.fillStyle = '#FACC15';
    ctx.beginPath();
    ctx.moveTo(-8, -8);
    ctx.lineTo(-12, -18);
    ctx.lineTo(-3, -12);
    ctx.lineTo(0, -20);
    ctx.lineTo(5, -12);
    ctx.lineTo(11, -17);
    ctx.lineTo(8, -7);
    ctx.closePath();
    ctx.fill();

    // Android Green Head
    ctx.fillStyle = '#34D399';
    ctx.beginPath();
    ctx.arc(0, -1, 9, 0, Math.PI * 2);
    ctx.fill();

    // Scouter Visor on Eye (Red DBZ Scouter!)
    ctx.fillStyle = 'rgba(239, 68, 68, 0.88)';
    ctx.fillRect(1, -5, 8, 5);

    // Golden Flying Nimbus Cloud underneath
    ctx.fillStyle = '#FDE047';
    ctx.beginPath();
    ctx.arc(-6, 8, 6, 0, Math.PI * 2);
    ctx.arc(2, 9, 7, 0, Math.PI * 2);
    ctx.arc(9, 8, 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  function loop() {
    if (!ctx || !canvas) return;
    // Namek / Capsule Sky Gradient
    const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
    grad.addColorStop(0, '#090D1A');
    grad.addColorStop(1, '#131C31');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Floating Ki sparks
    ctx.fillStyle = 'rgba(250, 204, 21, 0.28)';
    for (let i = 0; i < 12; i++) {
      const sx = ((i * 37 - frameCount * 0.4) % canvas.width + canvas.width) % canvas.width;
      const sy = (i * 23) % (canvas.height - 20);
      ctx.fillRect(sx, sy, 2, 2);
    }

    frameCount++;
    if (frameCount % 86 === 0) {
      const gap = 80;
      const minTop = 28;
      const maxTop = canvas.height - gap - 42;
      const topH = Math.floor(minTop + Math.random() * (maxTop - minTop));
      pipes.push({
        x: canvas.width,
        topH,
        gap,
        passed: false,
        hasBall: Math.random() > 0.35,
        ballCollected: false,
      });
    }

    const pipeW = 34;
    for (let i = pipes.length - 1; i >= 0; i--) {
      const p = pipes[i];
      p.x -= 1.85;

      // Red Ribbon / Gradle Pillars
      ctx.fillStyle = '#1E293B';
      ctx.strokeStyle = '#EF4444';
      ctx.lineWidth = 1.5;

      ctx.fillRect(p.x, 0, pipeW, p.topH);
      ctx.strokeRect(p.x, -1, pipeW, p.topH);

      const botY = p.topH + p.gap;
      const botH = canvas.height - botY;
      ctx.fillRect(p.x, botY, pipeW, botH);
      ctx.strokeRect(p.x, botY, pipeW, botH + 1);

      // Draw floating Dragon Ball inside the gap
      const ballX = p.x + pipeW / 2;
      const ballY = p.topH + p.gap / 2;
      if (p.hasBall && !p.ballCollected) {
        ctx.fillStyle = '#F59E0B';
        ctx.beginPath();
        ctx.arc(ballX, ballY, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#DC2626';
        ctx.font = 'bold 8px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('★', ballX, ballY + 3);

        // Check Dragon Ball pickup
        const dx = birdX - ballX;
        const dy = birdY - ballY;
        if (Math.hypot(dx, dy) < birdRadius + 8) {
          p.ballCollected = true;
          score += 2;
          if (scoreEl) scoreEl.textContent = String(score);
          appendLogcat('D', 'DragonRadar', `Collected Dragon Ball in flight! (+2 Ki)`);
        }
      }

      if (!p.passed && p.x + pipeW < birdX) {
        p.passed = true;
        score++;
        if (scoreEl) scoreEl.textContent = String(score);
      }

      // Collision check
      if (birdX + birdRadius - 2 > p.x && birdX - birdRadius + 2 < p.x + pipeW) {
        if (birdY - birdRadius + 2 < p.topH || birdY + birdRadius - 2 > botY) {
          gameOver();
          return;
        }
      }

      if (p.x + pipeW < -10) {
        pipes.splice(i, 1);
      }
    }

    birdVel += gravity;
    birdY += birdVel;

    if (birdY + birdRadius > canvas.height || birdY - birdRadius < 0) {
      gameOver();
      return;
    }

    drawNimbusDroid(birdX, birdY, birdVel);

    if (running) {
      rafId = requestAnimationFrame(loop);
    }
  }

  ctx.fillStyle = '#0B1120';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  drawNimbusDroid(birdX, birdY, 0);

  const onCanvasPointer = (e: Event) => {
    e.preventDefault();
    flap();
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.code === 'Space' || e.key === 'ArrowUp') {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      e.preventDefault();
      flap();
    }
  };

  canvas.addEventListener('pointerdown', onCanvasPointer);
  startBtn?.addEventListener('click', startGame);
  window.addEventListener('keydown', onKeyDown);

  activeGameCleanup = () => {
    running = false;
    cancelAnimationFrame(rafId);
    window.removeEventListener('keydown', onKeyDown);
  };
}

// ─── GAME 2: DRAGON RADAR KI BLAST (Red Ribbon Bug Defense) ─────────────────

function mountDragonRadarBlast(
  container: HTMLElement,
  appendLogcat: LogcatCallback,
  showToast: ToastCallback
): void {
  const bestKey = 'hazem_radar_blast_best';
  let bestScore = parseInt(localStorage.getItem(bestKey) || '0', 10) || 0;

  container.innerHTML = `
    <div class="arcade-game-shell">
      <div class="arcade-score-row" style="border-color:rgba(16,185,129,0.35); background:rgba(6,78,59,0.25);">
        <span>KI: <strong id="bug-score" style="color:#34D399;">0</strong></span>
        <span>RADAR: <strong id="bug-timer" style="color:#FBBF24;">20s</strong></span>
        <span>MAX: <strong id="bug-best" style="color:#38BDF8;">${bestScore}</strong></span>
      </div>

      <div class="bug-grid-board dragon-radar-grid" id="bug-grid-board">
        ${Array.from({ length: 9 })
          .map(
            (_, idx) => `
          <button type="button" class="bug-hole-cell radar-cell" data-hole="${idx}" aria-label="Radar sector ${idx + 1}">
            <span class="bug-entity" id="bug-entity-${idx}"></span>
          </button>
        `
          )
          .join('')}
      </div>

      <div style="display:flex; justify-content:space-between; align-items:center; margin-top:8px; gap:8px;">
        <span style="font-size:0.6rem; color:#A7F3D0;" id="bug-status-msg">Tap 🟠 Dragon Balls &amp; 🤖 Red Ribbon Bugs!</span>
        <button type="button" class="arcade-start-btn compact" id="bug-start-btn">SCAN</button>
      </div>
    </div>
  `;

  const scoreEl = document.getElementById('bug-score');
  const timerEl = document.getElementById('bug-timer');
  const bestEl = document.getElementById('bug-best');
  const statusEl = document.getElementById('bug-status-msg');
  const startBtn = document.getElementById('bug-start-btn');

  let score = 0;
  let timeLeft = 20;
  let playing = false;
  let spawnInterval: any = null;
  let countdownInterval: any = null;

  interface RadarTarget {
    type: 'db' | 'gero' | 'cell' | 'senzu';
    symbol: string;
    label: string;
    points: number;
  }

  const TARGET_TYPES: RadarTarget[] = [
    { type: 'cell', symbol: '👾', label: 'Cell Jr. MemoryLeak', points: 100 },
    { type: 'gero', symbol: '🤖', label: 'Dr. Gero ANR Bot', points: 150 },
    { type: 'db', symbol: '🟠', label: '4-Star Dragon Ball!', points: 300 },
    { type: 'senzu', symbol: '🛡️', label: 'Clean Compose Release', points: -100 },
  ];

  const holeState: (RadarTarget | null)[] = new Array(9).fill(null);

  function clearHoles() {
    for (let i = 0; i < 9; i++) {
      holeState[i] = null;
      const el = document.getElementById(`bug-entity-${i}`);
      if (el) {
        el.textContent = '';
        el.className = 'bug-entity';
      }
    }
  }

  function spawnRandomTarget() {
    if (!playing) return;
    clearHoles();

    const count = Math.random() > 0.4 ? 2 : 1;
    const chosenIndices = new Set<number>();
    while (chosenIndices.size < count) {
      chosenIndices.add(Math.floor(Math.random() * 9));
    }

    chosenIndices.forEach(idx => {
      const rand = Math.random();
      const target =
        rand < 0.38
          ? TARGET_TYPES[0]
          : rand < 0.68
          ? TARGET_TYPES[1]
          : rand < 0.88
          ? TARGET_TYPES[2]
          : TARGET_TYPES[3];

      holeState[idx] = target;
      const el = document.getElementById(`bug-entity-${idx}`);
      if (el) {
        el.textContent = target.symbol;
        el.className = `bug-entity active ${target.type}`;
      }
    });
  }

  function startGame() {
    score = 0;
    timeLeft = 20;
    playing = true;
    if (scoreEl) scoreEl.textContent = '0';
    if (timerEl) timerEl.textContent = '20s';
    if (startBtn) startBtn.textContent = 'ACTIVE';
    if (statusEl) statusEl.textContent = 'Ki Blast rogue Android bugs & grab 🟠!';
    appendLogcat('I', 'DragonRadar', 'Capsule Corp Radar scan initiated');

    clearInterval(spawnInterval);
    clearInterval(countdownInterval);

    spawnRandomTarget();
    spawnInterval = setInterval(spawnRandomTarget, 660);

    countdownInterval = setInterval(() => {
      timeLeft--;
      if (timerEl) timerEl.textContent = `${timeLeft}s`;
      if (timeLeft <= 0) {
        endGame();
      }
    }, 1000);
  }

  function endGame() {
    playing = false;
    clearInterval(spawnInterval);
    clearInterval(countdownInterval);
    clearHoles();

    if (score > bestScore) {
      bestScore = score;
      localStorage.setItem(bestKey, String(bestScore));
      if (bestEl) bestEl.textContent = String(bestScore);
      showToast(`Power Level Record: ${bestScore} Ki! ⚡`);
    }
    if (startBtn) startBtn.textContent = 'RESCAN';
    if (statusEl) statusEl.textContent = `Power Level: ${score} Ki!`;
    appendLogcat('I', 'DragonRadar', `Radar sweep complete -> Power Level ${score}`);
  }

  document.querySelectorAll<HTMLButtonElement>('.bug-hole-cell').forEach(cell => {
    cell.addEventListener('pointerdown', e => {
      e.preventDefault();
      if (!playing) {
        startGame();
        return;
      }
      const idx = parseInt(cell.getAttribute('data-hole') || '0', 10);
      const target = holeState[idx];
      if (!target) return;

      holeState[idx] = null;
      score = Math.max(0, score + target.points);
      if (scoreEl) scoreEl.textContent = String(score);

      const el = document.getElementById(`bug-entity-${idx}`);
      if (el) {
        el.textContent = target.points > 0 ? `+${target.points}` : `${target.points}`;
        el.className = `bug-entity hit ${target.points > 0 ? 'pos' : 'neg'}`;
      }

      if (target.points > 0) {
        if (statusEl) statusEl.textContent = `Hit ${target.label} (+${target.points} Ki)`;
      } else {
        if (statusEl) statusEl.textContent = `Avoid hitting Clean Builds! (${target.points})`;
      }
    });
  });

  startBtn?.addEventListener('click', () => {
    if (!playing) startGame();
  });

  activeGameCleanup = () => {
    playing = false;
    clearInterval(spawnInterval);
    clearInterval(countdownInterval);
  };
}

// ─── GAME 3: SHENRON SNAKE (Collect the 1★ to 7★ Dragon Balls) ──────────────

function mountShenronSnake(
  container: HTMLElement,
  appendLogcat: LogcatCallback,
  showToast: ToastCallback
): void {
  const bestKey = 'hazem_shenron_snake_best';
  let bestScore = parseInt(localStorage.getItem(bestKey) || '0', 10) || 0;

  container.innerHTML = `
    <div class="arcade-game-shell">
      <div class="arcade-score-row">
        <span>BALLS: <strong id="snake-score" style="color:#FBBF24;">0 ★</strong></span>
        <span>NEXT: <strong id="snake-next-ball" style="color:#EF4444;">1★</strong></span>
        <span>BEST: <strong id="snake-best" style="color:#34D399;">${bestScore}</strong></span>
      </div>

      <div class="arcade-canvas-box">
        <canvas id="snake-canvas" width="240" height="195"></canvas>
        <div class="arcade-overlay" id="snake-overlay">
          <div style="font-size:1.5rem; margin-bottom:2px;">🐉🟠</div>
          <div class="arcade-overlay-title" id="snake-title">Eternal Dragon Shenron</div>
          <div class="arcade-overlay-sub" id="snake-sub">Guide Shenron to gather all 7 Dragon Balls (1★ to 7★) in the Time Chamber!</div>
          <button type="button" class="arcade-start-btn" id="snake-start-btn">SUMMON SHENRON</button>
        </div>
      </div>

      <!-- On-Screen D-Pad -->
      <div class="snake-dpad">
        <button type="button" class="dpad-btn" data-dir="LEFT" aria-label="Left">◀</button>
        <div style="display:flex; flex-direction:column; gap:4px;">
          <button type="button" class="dpad-btn" data-dir="UP" aria-label="Up">▲</button>
          <button type="button" class="dpad-btn" data-dir="DOWN" aria-label="Down">▼</button>
        </div>
        <button type="button" class="dpad-btn" data-dir="RIGHT" aria-label="Right">▶</button>
      </div>
    </div>
  `;

  const canvas = document.getElementById('snake-canvas') as HTMLCanvasElement | null;
  const overlay = document.getElementById('snake-overlay');
  const startBtn = document.getElementById('snake-start-btn');
  const scoreEl = document.getElementById('snake-score');
  const nextBallEl = document.getElementById('snake-next-ball');
  const bestEl = document.getElementById('snake-best');
  const titleEl = document.getElementById('snake-title');
  const subEl = document.getElementById('snake-sub');

  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const cellSize = 15;
  const cols = Math.floor(canvas.width / cellSize); // 16
  const rows = Math.floor(canvas.height / cellSize); // 13

  let snake = [
    { x: 6, y: 6 },
    { x: 5, y: 6 },
    { x: 4, y: 6 },
  ];
  let dir = { x: 1, y: 0 };
  let nextDir = { x: 1, y: 0 };
  let food = { x: 11, y: 6 };
  let score = 0;
  let currentStar = 1;
  let timer: any = null;
  let running = false;

  function placeFood() {
    while (true) {
      const fx = Math.floor(Math.random() * cols);
      const fy = Math.floor(Math.random() * rows);
      if (!snake.some(s => s.x === fx && s.y === fy)) {
        food = { x: fx, y: fy };
        break;
      }
    }
  }

  function drawBoard() {
    if (!ctx || !canvas) return;
    ctx.fillStyle = '#071118';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Dragon Radar green grid lines
    ctx.strokeStyle = 'rgba(16, 185, 129, 0.08)';
    ctx.lineWidth = 1;
    for (let cx = 0; cx <= cols; cx++) {
      ctx.beginPath();
      ctx.moveTo(cx * cellSize, 0);
      ctx.lineTo(cx * cellSize, canvas.height);
      ctx.stroke();
    }
    for (let cy = 0; cy <= rows; cy++) {
      ctx.beginPath();
      ctx.moveTo(0, cy * cellSize);
      ctx.lineTo(canvas.width, cy * cellSize);
      ctx.stroke();
    }

    // Draw Glowing Orange Dragon Ball Food with Star Number
    const fx = food.x * cellSize + cellSize / 2;
    const fy = food.y * cellSize + cellSize / 2;
    ctx.fillStyle = '#F59E0B';
    ctx.beginPath();
    ctx.arc(fx, fy, 6.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#DC2626';
    ctx.font = 'bold 8px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`${currentStar}`, fx, fy + 3);

    // Draw Shenron Dragon Body (Emerald Scales + Golden Belly)
    snake.forEach((seg, i) => {
      ctx.fillStyle = i === 0 ? '#FACC15' : i % 2 === 0 ? '#10B981' : '#059669';
      ctx.fillRect(seg.x * cellSize + 1, seg.y * cellSize + 1, cellSize - 2, cellSize - 2);
    });
  }

  function step() {
    dir = nextDir;
    const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };

    if (
      head.x < 0 ||
      head.x >= cols ||
      head.y < 0 ||
      head.y >= rows ||
      snake.some(s => s.x === head.x && s.y === head.y)
    ) {
      endSnake();
      return;
    }

    snake.unshift(head);

    if (head.x === food.x && head.y === food.y) {
      score++;
      if (currentStar === 7) {
        score += 3; // Wish granted bonus!
        showToast('🐉 All 7 Balls Gathered! Shenron Bonus +3!');
        appendLogcat('I', 'ShenronEngine', '7-Star Set completed! Wish Bonus granted!');
        currentStar = 1;
      } else {
        currentStar++;
      }
      if (scoreEl) scoreEl.textContent = `${score} ★`;
      if (nextBallEl) nextBallEl.textContent = `${currentStar}★`;
      placeFood();
    } else {
      snake.pop();
    }

    drawBoard();
  }

  function startSnake() {
    snake = [
      { x: 6, y: 6 },
      { x: 5, y: 6 },
      { x: 4, y: 6 },
    ];
    dir = { x: 1, y: 0 };
    nextDir = { x: 1, y: 0 };
    score = 0;
    currentStar = 1;
    if (scoreEl) scoreEl.textContent = '0 ★';
    if (nextBallEl) nextBallEl.textContent = '1★';
    placeFood();
    running = true;
    if (overlay) overlay.style.display = 'none';
    drawBoard();
    clearInterval(timer);
    timer = setInterval(step, 135);
    appendLogcat('I', 'ShenronSnake', 'Entered Hyperbolic Time Chamber');
  }

  function endSnake() {
    running = false;
    clearInterval(timer);
    if (score > bestScore) {
      bestScore = score;
      localStorage.setItem(bestKey, String(bestScore));
      if (bestEl) bestEl.textContent = String(bestScore);
      showToast(`New Shenron Record: ${bestScore} ★! 🏆`);
    }
    if (titleEl) titleEl.textContent = 'Shenron Slumbers!';
    if (subEl) subEl.textContent = `Dragon Balls Gathered: ${score} · Best: ${bestScore}`;
    if (startBtn) startBtn.textContent = 'SUMMON AGAIN';
    if (overlay) overlay.style.display = 'flex';
  }

  function setDirection(d: string) {
    if (!running) return;
    if (d === 'UP' && dir.y === 0) nextDir = { x: 0, y: -1 };
    if (d === 'DOWN' && dir.y === 0) nextDir = { x: 0, y: 1 };
    if (d === 'LEFT' && dir.x === 0) nextDir = { x: -1, y: 0 };
    if (d === 'RIGHT' && dir.x === 0) nextDir = { x: 1, y: 0 };
  }

  document.querySelectorAll<HTMLButtonElement>('.dpad-btn').forEach(btn => {
    btn.addEventListener('pointerdown', e => {
      e.preventDefault();
      const d = btn.getAttribute('data-dir') || '';
      setDirection(d);
    });
  });

  const onKey = (e: KeyboardEvent) => {
    if (!running) return;
    if (e.key === 'ArrowUp' || e.key === 'w') { e.preventDefault(); setDirection('UP'); }
    if (e.key === 'ArrowDown' || e.key === 's') { e.preventDefault(); setDirection('DOWN'); }
    if (e.key === 'ArrowLeft' || e.key === 'a') { e.preventDefault(); setDirection('LEFT'); }
    if (e.key === 'ArrowRight' || e.key === 'd') { e.preventDefault(); setDirection('RIGHT'); }
  };

  window.addEventListener('keydown', onKey);
  startBtn?.addEventListener('click', startSnake);
  drawBoard();

  activeGameCleanup = () => {
    running = false;
    clearInterval(timer);
    window.removeEventListener('keydown', onKey);
  };
}

// ─── CAPSULE CORP COMMUNICATOR & SCOUTER DIALER (*#*#9000#*#* & *#*#1718#*#*) ─

export function renderDialerApp(): string {
  return `
    <div class="android-in-app-screen slide-up-screen" style="background: #0B1120;">
      <div class="in-app-header" style="padding: 12px 14px;">
        <button class="in-app-back-btn" id="in-app-close-btn" title="Back to Home">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
        </button>
        <div class="in-app-title" style="font-size:0.86rem;">Capsule Corp Scouter</div>
        <span style="font-size:0.6rem; color:#FBBF24; font-weight:800;">DBZ·OS</span>
      </div>

      <div class="in-app-body" style="padding: 8px 14px 14px; display:flex; flex-direction:column; gap:8px;">
        <!-- Quick Secret Capsule Corp USSD Pills -->
        <div style="display:flex; gap:4px; flex-wrap:wrap; justify-content:center;">
          <button type="button" class="demo-btn-pill" data-ussd="*#*#9000#*#*" style="background:rgba(250,204,21,0.16); color:#FACC15; font-size:0.56rem;">*#*#9000#*#* (Scouter)</button>
          <button type="button" class="demo-btn-pill" data-ussd="*#*#1718#*#*" style="background:rgba(52,211,153,0.16); color:#34D399; font-size:0.56rem;">*#*#1718#*#* (Android 17/18)</button>
          <button type="button" class="demo-btn-pill" data-ussd="KAME" style="background:rgba(56,189,248,0.16); color:#38BDF8; font-size:0.56rem;">🌊 Kamehameha</button>
        </div>

        <!-- Number Display -->
        <div class="dialer-display-box">
          <input type="text" id="dialer-input" class="dialer-input" value="*#*#9000#*#*" readonly />
          <div id="dialer-secret-output" class="dialer-secret-output">Tap a Capsule Corp code above or dial below!</div>
        </div>

        <!-- Keypad -->
        <div class="dialer-keypad">
          ${['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#']
            .map(
              k => `
            <button type="button" class="dialer-key-btn" data-key="${k}">${k}</button>
          `
            )
            .join('')}
        </div>

        <div style="display:flex; gap:8px; justify-content:center; margin-top:2px;">
          <button type="button" id="dialer-clear-btn" style="background:rgba(255,255,255,0.1); color:#CBD5E1; border:none; border-radius:99px; padding:7px 14px; font-size:0.7rem; font-weight:700; cursor:pointer;">Clear</button>
          <button type="button" id="dialer-call-btn" style="background:#F59E0B; color:#090D16; border:none; border-radius:99px; padding:7px 20px; font-size:0.74rem; font-weight:900; cursor:pointer; display:inline-flex; align-items:center; gap:6px;">
            ${iconSvg('zap', { size: 13, color: '#090D16' })} Transmit
          </button>
        </div>
      </div>
    </div>
  `;
}

export function initDialerAppEvents(
  appendLogcat: LogcatCallback,
  showToast: ToastCallback,
  _launchApp: (appId: string) => void
): void {
  const input = document.getElementById('dialer-input') as HTMLInputElement | null;
  const output = document.getElementById('dialer-secret-output');

  function evaluateCode(code: string) {
    if (!output) return;
    if (code === '*#*#9000#*#*' || code === '*#06#') {
      unlockEasterEgg('db_4_star');
      triggerScouterScan();
      output.innerHTML = `<span style="color:#FACC15;">💥 SCOUTER READING: KOTLIN KI OVER 9,000!! (4★ Ball Found)</span>`;
      showToast('4-Star Dragon Ball Unlocked! Scouter Over 9000!');
      appendLogcat('I', 'CapsuleScouter', 'USSD *#*#9000#*#* -> Power Level 9,999+ (Shattered)');
    } else if (code === '*#*#1718#*#*') {
      unlockEasterEgg('db_4_star');
      triggerEmojiShower('android');
      output.innerHTML = `<span style="color:#34D399;">🤖 Dr. Gero Lab: Android 17 &amp; 18 Infinite Energy Core ONLINE!</span>`;
      showToast('Android 17 & 18 Infinite Energy Reactor Active!');
      appendLogcat('I', 'RedRibbonLab', 'Activated Android 17 & 18 Twin Infinite Core');
    } else if (code === 'KAME') {
      unlockEasterEgg('db_3_star');
      triggerKamehamehaBeam();
      output.innerHTML = `<span style="color:#38BDF8;">🌊 KA-ME-HA-ME-HA!! Zero Gradle Errors Remaining!</span>`;
    } else {
      output.innerHTML = `<span style="color:#A78BFA;">Calling Capsule Corp West City HQ (${code || 'Direct'})...</span>`;
      showToast('Connecting to Capsule Corp Mobile Lab... 📡');
      appendLogcat('I', 'KingKaiTelepathy', `Transmitting to ${code || 'Capsule Corp'}`);
    }
  }

  document.querySelectorAll<HTMLButtonElement>('.dialer-key-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if (!input) return;
      input.value = (input.value + (btn.getAttribute('data-key') || '')).slice(-16);
      if (input.value === '*#*#9000#*#*' || input.value === '*#*#1718#*#*') {
        evaluateCode(input.value);
      }
    });
  });

  document.querySelectorAll<HTMLButtonElement>('[data-ussd]').forEach(btn => {
    btn.addEventListener('click', () => {
      const code = btn.getAttribute('data-ussd') || '';
      if (input && code !== 'KAME') input.value = code;
      evaluateCode(code);
    });
  });

  document.getElementById('dialer-clear-btn')?.addEventListener('click', () => {
    if (input) input.value = '';
    if (output) output.textContent = 'Enter *#*#9000#*#* or *#*#1718#*#*';
  });

  document.getElementById('dialer-call-btn')?.addEventListener('click', () => {
    evaluateCode(input?.value || '');
  });
}
