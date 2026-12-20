// Dragon Ball Z × Android Mobile Development Easter Egg & Dragon Radar System
import { iconSvg } from './icons';

export interface DragonBallDef {
  id: string;
  stars: number; // 1 to 7
  title: string;
  dbzLore: string;
  hint: string;
  color: string;
  actionLabel: string;
}

export const DRAGON_BALLS: DragonBallDef[] = [
  {
    id: 'db_1_star',
    stars: 1,
    title: '1-Star Ball · Android 17 & 18 Infinite Engine',
    dbzLore: 'Awakened Dr. Gero’s Infinite Energy Reactor inside Android 14 Settings (0% Battery Drain, 120Hz Eternal Loop).',
    hint: 'In the Emulator Settings (or Home Screen badge), tap "Android 14 · Capsule Corp OS" 5 times rapidly.',
    color: '#F59E0B',
    actionLabel: 'Awaken Android 17/18',
  },
  {
    id: 'db_2_star',
    stars: 2,
    title: '2-Star Ball · Saiyan Scouter ("OVER 9000!")',
    dbzLore: 'Scanned Hazem’s Kotlin, Jetpack Compose & KMP architecture power level — Scouter shattered at 9,999+!',
    hint: 'Type "9000" or "scouter" anywhere on the page (or run "scouter" in Ctrl+K).',
    color: '#10B981',
    actionLabel: 'Scan Power Level',
  },
  {
    id: 'db_3_star',
    stars: 3,
    title: '3-Star Ball · Kamehameha Gradle Wave',
    dbzLore: 'Fired a full-power Kamehameha Ki Blast that vaporized all Gradle build bottlenecks & NullPointerExceptions!',
    hint: 'Type "kamehameha" or "goku" anywhere on the page (or press ↑ ↑ ↓ ↓ ← → ← → B A).',
    color: '#38BDF8',
    actionLabel: 'Fire Kamehameha',
  },
  {
    id: 'db_4_star',
    stars: 4,
    title: '4-Star Ball · Grandpa Gohan’s Capsule Dialer',
    dbzLore: 'Dialed Capsule Corp’s secret engineering frequency (*#*#9000#*#* or *#*#1718#*#*) in the Phone Communicator.',
    hint: 'Open the Phone icon in the emulator dock and tap *#*#9000#*#* or *#*#1718#*#*.',
    color: '#FB923C',
    actionLabel: 'Open Capsule Dialer',
  },
  {
    id: 'db_5_star',
    stars: 5,
    title: '5-Star Ball · 100x Gravity Super Saiyan Aura',
    dbzLore: 'Completed 100x Gravity Chamber training on the Orbital Logo and unlocked Golden Super Saiyan UI Mode!',
    hint: 'Click the top-left Orbital Coin Logo 5 times in a row (or type "saiyan" on the page).',
    color: '#FACC15',
    actionLabel: 'Toggle Super Saiyan',
  },
  {
    id: 'db_6_star',
    stars: 6,
    title: '6-Star Ball · Korin’s Senzu Bean Recovery',
    dbzLore: 'Fed the Pixel 8 Pro a Senzu Bean via the front sensor punch-hole — instant 100% Heap & Memory recovery!',
    hint: 'Click the black camera punch-hole sensor at the top center of the Android phone screen.',
    color: '#34D399',
    actionLabel: 'Eat Senzu Bean',
  },
  {
    id: 'db_7_star',
    stars: 7,
    title: '7-Star Ball · Hyperbolic Time Chamber Arcade',
    dbzLore: 'Trained inside the Z-Fighter Mobile Arcade playing Nimbus Droid, Dragon Radar Blast, or Shenron Snake!',
    hint: 'Launch the Z-Arcade app inside the Android Emulator to train in the mini-games.',
    color: '#EC4899',
    actionLabel: 'Launch Z-Arcade',
  },
];

const STORAGE_KEY = 'hazem_dragon_balls_v2';

/**
 * Renders an authentic SVG Dragon Ball (1 to 7 red stars inside a glowing amber crystal sphere)
 */
export function renderDragonBallSvg(stars: number, size = 34, unlocked = true): string {
  const starPositions: Record<number, Array<[number, number]>> = {
    1: [[20, 20]],
    2: [[15, 20], [25, 20]],
    3: [[20, 14], [15, 24], [25, 24]],
    4: [[15, 15], [25, 15], [15, 25], [25, 25]],
    5: [[20, 20], [13, 14], [27, 14], [13, 26], [27, 26]],
    6: [[14, 13], [26, 13], [12, 20], [28, 20], [14, 27], [26, 27]],
    7: [[20, 20], [20, 12], [20, 28], [13, 16], [27, 16], [13, 24], [27, 24]],
  };

  const coords = starPositions[stars] || starPositions[4];
  const uid = `db-${stars}-${Math.random().toString(36).slice(2, 6)}`;

  if (!unlocked) {
    return `
      <svg width="${size}" height="${size}" viewBox="0 0 40 40" fill="none" class="dragon-ball-svg locked">
        <circle cx="20" cy="20" r="17" fill="rgba(30, 41, 59, 0.7)" stroke="rgba(148, 163, 184, 0.35)" stroke-width="1.5" stroke-dasharray="3 2"/>
        <text x="20" y="24" text-anchor="middle" fill="#64748B" font-size="11" font-family="monospace" font-weight="800">${stars}★</text>
      </svg>
    `;
  }

  return `
    <svg width="${size}" height="${size}" viewBox="0 0 40 40" fill="none" class="dragon-ball-svg unlocked">
      <defs>
        <radialGradient id="${uid}-grad" cx="35%" cy="30%" r="68%">
          <stop offset="0%" stop-color="#FEF08A"/>
          <stop offset="45%" stop-color="#F59E0B"/>
          <stop offset="85%" stop-color="#EA580C"/>
          <stop offset="100%" stop-color="#9A3412"/>
        </radialGradient>
      </defs>
      <!-- Outer Glow & Sphere -->
      <circle cx="20" cy="20" r="17.5" fill="url(#${uid}-grad)" stroke="#FDE047" stroke-width="1.2"/>
      <!-- Specular Highlight -->
      <ellipse cx="14" cy="12" rx="6" ry="3.5" transform="rotate(-25 14 12)" fill="rgba(255,255,255,0.55)"/>
      <!-- Red Stars -->
      ${coords
        .map(
          ([cx, cy]) =>
            `<polygon points="${cx},${cy - 3.2} ${cx + 0.9},${cy - 1} ${cx + 3.2},${cy - 1} ${cx + 1.4},${cy + 0.5} ${cx + 2},${cy + 2.8} ${cx},${cy + 1.4} ${cx - 2},${cy + 2.8} ${cx - 1.4},${cy + 0.5} ${cx - 3.2},${cy - 1} ${cx - 0.9},${cy - 1}" fill="#DC2626"/>`
        )
        .join('')}
    </svg>
  `;
}

export function getUnlockedEasterEggs(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveUnlockedEasterEggs(ids: string[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // ignore storage errors
  }
}

// Legacy ID mapper so existing calls seamlessly map to the 7 Dragon Balls
const ID_MAP: Record<string, string> = {
  android_dev: 'db_1_star',
  scouter: 'db_2_star',
  konami: 'db_3_star',
  secret_word: 'db_3_star',
  dialer_code: 'db_4_star',
  orbital_spin: 'db_5_star',
  punch_hole: 'db_6_star',
  arcade_champ: 'db_7_star',
};

export function unlockEasterEgg(rawId: string): boolean {
  const id = ID_MAP[rawId] || rawId;
  const def = DRAGON_BALLS.find(e => e.id === id);
  if (!def) return false;

  const unlocked = getUnlockedEasterEggs();
  const isNew = !unlocked.includes(id);

  if (isNew) {
    unlocked.push(id);
    saveUnlockedEasterEggs(unlocked);
  }

  updateEasterEggCounters();
  showDragonBallToast(def, unlocked.length, DRAGON_BALLS.length, isNew);

  // If all 7 Dragon Balls were just collected for the first time, summon Shenron!
  if (isNew && unlocked.length === DRAGON_BALLS.length) {
    setTimeout(() => {
      summonShenronModal();
    }, 1400);
  }

  return isNew;
}

export function updateEasterEggCounters(): void {
  const unlocked = getUnlockedEasterEggs();
  const count = unlocked.length;
  const total = DRAGON_BALLS.length;

  document.querySelectorAll('[data-egg-counter]').forEach(el => {
    el.textContent = `${count}/${total} ★`;
  });
}

let achievementToastTimer: any = null;

function showDragonBallToast(def: DragonBallDef, current: number, total: number, isNew: boolean): void {
  let toast = document.getElementById('easter-egg-achievement-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'easter-egg-achievement-toast';
    toast.className = 'egg-achievement-toast';
    document.body.appendChild(toast);
  }

  toast.innerHTML = `
    <div class="egg-toast-icon" style="background: var(--bg-surface-subtle); border: 1px solid var(--border-light);">
      ${renderDragonBallSvg(def.stars, 32, true)}
    </div>
    <div class="egg-toast-content">
      <div class="egg-toast-eyebrow" style="color: var(--accent-cyan);">
        <span>${isNew ? `🐉 DRAGON BALL FOUND!` : `⚡ DRAGON BALL RESONATING`}</span>
        <span class="egg-toast-badge" style="background: rgba(56,189,248,0.15); color: var(--accent-cyan);">${current}/${total} ★</span>
      </div>
      <div class="egg-toast-title">${def.title}</div>
      <div class="egg-toast-desc">${def.dbzLore}</div>
    </div>
    <button type="button" class="egg-toast-view-btn" id="egg-toast-open-modal" style="border-color: var(--border-light); color: var(--text-primary);">
      View
    </button>
  `;

  toast.querySelector('#egg-toast-open-modal')?.addEventListener('click', () => {
    toast?.classList.remove('visible');
    openEasterEggModal();
  });

  requestAnimationFrame(() => {
    toast?.classList.add('visible');
  });

  clearTimeout(achievementToastTimer);
  achievementToastTimer = setTimeout(() => {
    toast?.classList.remove('visible');
  }, 5200);
}

// ─── DRAGON BALL × ANDROID VISUAL EFFECTS ────────────────────────────────────

/**
 * 1. KAMEHAMEHA ENERGY WAVE (Full-screen cyan/blue Ki beam that vaporizes bugs)
 */
export function triggerKamehamehaBeam(): void {
  const existing = document.getElementById('kamehameha-overlay');
  if (existing) existing.remove();

  const overlay = document.createElement('div');
  overlay.id = 'kamehameha-overlay';
  overlay.className = 'dbz-kamehameha-overlay';
  overlay.innerHTML = `
    <div class="kamehameha-charge-sphere"></div>
    <div class="kamehameha-beam-core"></div>
    <div class="kamehameha-hud-text">
      <span class="kame-chant">KA-ME-HA-ME-HAAA!! ⚡</span>
      <span class="kame-sub">All Gradle Build Errors &amp; NullPointerExceptions Vaporized in 0.01ms!</span>
    </div>
  `;
  document.body.appendChild(overlay);

  setTimeout(() => {
    overlay.style.opacity = '0';
    setTimeout(() => overlay.remove(), 600);
  }, 3400);
}

/**
 * 2. SAIYAN SCOUTER HUD ("IT'S OVER 9000!!")
 */
export function triggerScouterScan(): void {
  const existing = document.getElementById('dbz-scouter-hud');
  if (existing) {
    existing.remove();
    return;
  }

  const scouter = document.createElement('div');
  scouter.id = 'dbz-scouter-hud';
  scouter.className = 'dbz-scouter-overlay';
  scouter.innerHTML = `
    <div class="scouter-reticle">
      <div class="scouter-ring outer"></div>
      <div class="scouter-ring inner"></div>
      <div class="scouter-crosshair-h"></div>
      <div class="scouter-crosshair-v"></div>
      <div class="scouter-readout">
        <div class="scouter-tag">CAPSULE CORP SCOUTER v14.0 · TARGET: HAZEM.DEV</div>
        <div class="scouter-power-num" id="scouter-power-counter">1,200</div>
        <div class="scouter-metrics">
          <span>KOTLIN &amp; COMPOSE KI: <strong>MAX</strong></span>
          <span>KMP MULTIPLATFORM: <strong>S-RANK</strong></span>
          <span>FRAME PACING: <strong>120 FPS</strong></span>
        </div>
        <div class="scouter-alert" id="scouter-alert-banner" style="display:none;">
          💥 IT'S OVER 9000!! (SCOUTER OVERLOAD)
        </div>
      </div>
      <button type="button" class="scouter-close-btn" id="scouter-close-btn">EXIT SCOUTER [ESC]</button>
    </div>
  `;
  document.body.appendChild(scouter);

  const counterEl = document.getElementById('scouter-power-counter');
  const alertEl = document.getElementById('scouter-alert-banner');
  let power = 1000;
  const interval = setInterval(() => {
    power += Math.floor(420 + Math.random() * 680);
    if (power >= 9001) {
      power = 9999;
      clearInterval(interval);
      if (counterEl) {
        counterEl.textContent = '9,999+';
        counterEl.style.color = '#EF4444';
      }
      if (alertEl) alertEl.style.display = 'block';
    } else if (counterEl) {
      counterEl.textContent = power.toLocaleString();
    }
  }, 90);

  const close = () => {
    clearInterval(interval);
    scouter.remove();
  };

  scouter.querySelector('#scouter-close-btn')?.addEventListener('click', close);
  scouter.addEventListener('click', e => {
    if (e.target === scouter) close();
  });

  setTimeout(() => {
    if (document.body.contains(scouter)) close();
  }, 6500);
}

/**
 * 3. SUPER SAIYAN / ULTRA INSTINCT KI AURA MODE
 */
export function toggleSuperSaiyanAura(_forceOn?: boolean): boolean {
  document.documentElement.classList.remove('super-saiyan-mode');
  triggerEmojiShower('android');
  return true;
}

/**
 * 4. SENZU BEAN & DRAGON BALL PARTICLE SHOWER
 */
export function triggerEmojiShower(type: 'android' | 'kotlin' | 'celebrate' = 'android'): void {
  const symbols =
    type === 'kotlin'
      ? ['🟠', '★', '⚡', '🐉', '💎', '🤖']
      : type === 'celebrate'
      ? ['🐉', '🟠', '⚡', '🫛', '🤖', '✨']
      : ['🟠', '⚡', '🫛', '🤖', '🐉', '🔥'];

  for (let i = 0; i < 28; i++) {
    const el = document.createElement('div');
    const symbol = symbols[i % symbols.length];
    const startX = Math.random() * 100;
    const drift = (Math.random() - 0.5) * 160;
    const duration = 2.1 + Math.random() * 1.6;
    const delay = Math.random() * 0.5;
    const size = 18 + Math.random() * 16;

    el.textContent = symbol;
    el.style.cssText = `
      position: fixed;
      left: ${startX}vw;
      top: -40px;
      font-size: ${size}px;
      z-index: 9999;
      pointer-events: none;
      user-select: none;
      filter: drop-shadow(0 0 8px rgba(245, 158, 11, 0.6));
      transition: transform ${duration}s cubic-bezier(0.2, 0.7, 0.3, 1) ${delay}s, opacity ${duration}s ease ${delay}s;
    `;
    document.body.appendChild(el);

    requestAnimationFrame(() => {
      el.style.transform = `translate(${drift}px, ${window.innerHeight + 80}px) rotate(${Math.random() * 360}deg)`;
      el.style.opacity = '0';
    });

    setTimeout(() => el.remove(), (duration + delay + 0.2) * 1000);
  }
}

// Keep compatibility exports for CommandPalette
export function triggerMatrixRain(_durationMs = 4000): void {
  triggerKamehamehaBeam();
}

export function triggerBarrelRoll(): void {
  triggerScouterScan();
}

// ─── SHENRON SUMMONING CEREMONY MODAL (ALL 7 DRAGON BALLS) ───────────────────

export function summonShenronModal(): void {
  const existing = document.getElementById('shenron-summon-modal');
  if (existing) existing.remove();

  const modal = document.createElement('div');
  modal.id = 'shenron-summon-modal';
  modal.className = 'egg-modal-overlay visible shenron-ceremony-bg';

  modal.innerHTML = `
    <div class="shenron-modal-card" role="dialog" aria-modal="true" aria-label="Summon Eternal Dragon Shenron">
      <div class="shenron-Header-glow"></div>
      <div class="shenron-dragon-emblem">🐉</div>
      <div class="shenron-eyebrow">ALL 7 DRAGON BALLS GATHERED · ETERNAL COMPILER AWAKENED</div>
      <h2 class="shenron-title">“STATE YOUR WISH, MOBILE ENGINEER...”</h2>
      <p class="shenron-subtitle">
        You have united all 7 Dragon Balls across the Android &amp; Mobile Architecture realm. Choose the wish Shenron shall grant you:
      </p>

      <div class="shenron-balls-ring">
        ${[1, 2, 3, 4, 5, 6, 7].map(s => renderDragonBallSvg(s, 36, true)).join('')}
      </div>

      <div class="shenron-wishes-list" id="shenron-wishes-list">
        <button type="button" class="shenron-wish-btn" data-wish="saiyan">
          <span class="wish-icon">⚡</span>
          <div>
            <div class="wish-title">Wish 1: Awaken Super Saiyan Golden Ki UI Mode</div>
            <div class="wish-sub">Infuse the entire portfolio with an Over-9000 Golden Saiyan Aura!</div>
          </div>
        </button>

        <button type="button" class="shenron-wish-btn" data-wish="kamehameha">
          <span class="wish-icon">🌊</span>
          <div>
            <div class="wish-title">Wish 2: Fire Kamehameha &amp; Vaporize All Prod Bugs</div>
            <div class="wish-sub">Unleash a full-screen Kamehameha wave + Senzu Bean recovery shower!</div>
          </div>
        </button>

        <button type="button" class="shenron-wish-btn" data-wish="hire">
          <span class="wish-icon">🚀</span>
          <div>
            <div class="wish-title">Wish 3: Recruit Hazem for an S-Rank Mobile Role</div>
            <div class="wish-sub">Fast-track directly to Hazem’s contact capsule for your team!</div>
          </div>
        </button>
      </div>

      <div id="shenron-granted-msg" class="shenron-granted-msg" style="display:none;"></div>

      <button type="button" class="shenron-close-btn" id="shenron-close-btn">Close Sky Portal</button>
    </div>
  `;

  document.body.appendChild(modal);
  triggerEmojiShower('celebrate');

  modal.querySelectorAll<HTMLButtonElement>('.shenron-wish-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const wish = btn.getAttribute('data-wish');
      const msg = document.getElementById('shenron-granted-msg');
      if (msg) {
        msg.style.display = 'block';
        msg.innerHTML = `✨ <strong>“YOUR WISH HAS BEEN GRANTED!”</strong> — Farewell until the Dragon Balls recharge!`;
      }

      if (wish === 'saiyan') {
        toggleSuperSaiyanAura(true);
        setTimeout(() => modal.remove(), 1100);
      } else if (wish === 'kamehameha') {
        modal.remove();
        triggerKamehamehaBeam();
      } else if (wish === 'hire') {
        modal.remove();
        triggerEmojiShower('celebrate');
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  modal.querySelector('#shenron-close-btn')?.addEventListener('click', () => modal.remove());
  modal.addEventListener('click', e => {
    if (e.target === modal) modal.remove();
  });
}

// ─── BULMA'S DRAGON RADAR MODAL (SECRETS & HINTS) ────────────────────────────

export function openEasterEggModal(): void {
  let modal = document.getElementById('easter-egg-secrets-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'easter-egg-secrets-modal';
    modal.className = 'egg-modal-overlay';
    document.body.appendChild(modal);
  }

  const unlocked = getUnlockedEasterEggs();

  modal.innerHTML = `
    <div class="egg-modal-card dragon-radar-card" role="dialog" aria-modal="true" aria-label="Capsule Corp Dragon Radar">
      <div class="egg-modal-header">
        <div style="display:flex; align-items:center; gap:12px;">
          <div class="radar-mini-circle">
            <div class="radar-sweep-line"></div>
            <span style="font-size:1.1rem; position:relative; z-index:2;">🐉</span>
          </div>
          <div>
            <span class="egg-modal-eyebrow" style="color:#34D399;">CAPSULE CORP DRAGON RADAR · MOBILE DEV EDITION</span>
            <h3 class="egg-modal-title">Collect All 7 Dragon Balls (${unlocked.length}/${DRAGON_BALLS.length} ★)</h3>
          </div>
        </div>
        <button type="button" class="egg-modal-close" id="egg-modal-close-btn" aria-label="Close">
          ${iconSvg('x', { size: 18 })}
        </button>
      </div>

      <!-- 7 Dragon Balls Visual Showcase Bar -->
      <div class="dragon-balls-showcase-bar">
        ${DRAGON_BALLS.map(db => {
          const isFound = unlocked.includes(db.id);
          return `
            <div class="db-showcase-slot ${isFound ? 'found' : ''}" title="${db.title}">
              ${renderDragonBallSvg(db.stars, 38, isFound)}
              <span class="db-slot-label">${db.stars}★</span>
            </div>
          `;
        }).join('')}
      </div>

      <div class="egg-list-grid">
        ${DRAGON_BALLS.map(db => {
          const isUnlocked = unlocked.includes(db.id);
          return `
            <div class="egg-item-card ${isUnlocked ? 'unlocked' : 'locked'}">
              <div class="egg-item-icon" style="background: transparent;">
                ${renderDragonBallSvg(db.stars, 36, isUnlocked)}
              </div>
              <div class="egg-item-body">
                <div class="egg-item-top">
                  <span class="egg-item-name">${db.title}</span>
                  <button type="button" class="egg-trigger-action-btn" data-trigger-db="${db.id}">
                    ${isUnlocked ? `⚡ ${db.actionLabel}` : `Unlock & Test`}
                  </button>
                </div>
                <p class="egg-item-text">${isUnlocked ? db.dbzLore : `📡 Radar Signal: ${db.hint}`}</p>
              </div>
            </div>
          `;
        }).join('')}
      </div>

      <div class="egg-modal-footer">
        <button type="button" class="shenron-summon-cta-btn" id="radar-summon-shenron-btn">
          🐉 Summon Eternal Dragon Shenron ${unlocked.length === 7 ? '(READY!)' : '(Instant Preview)'}
        </button>
        <button type="button" class="egg-arcade-jump-btn" id="egg-jump-to-arcade">
          ${iconSvg('gamepad-2', { size: 14 })} Z-Fighter Arcade
        </button>
      </div>
    </div>
  `;

  requestAnimationFrame(() => {
    modal?.classList.add('visible');
  });

  modal.querySelector('#egg-modal-close-btn')?.addEventListener('click', () => {
    modal?.classList.remove('visible');
  });

  modal.addEventListener('click', e => {
    if (e.target === modal) modal?.classList.remove('visible');
  });

  modal.querySelector('#radar-summon-shenron-btn')?.addEventListener('click', () => {
    // Unlock all 7 and summon Shenron!
    saveUnlockedEasterEggs(DRAGON_BALLS.map(d => d.id));
    updateEasterEggCounters();
    modal?.classList.remove('visible');
    summonShenronModal();
  });

  modal.querySelector('#egg-jump-to-arcade')?.addEventListener('click', () => {
    modal?.classList.remove('visible');
    document.getElementById('emulator')?.scrollIntoView({ behavior: 'smooth' });
    window.dispatchEvent(new CustomEvent('launch-emulator-app', { detail: { appId: 'arcade-app' } }));
  });

  // Allow triggering/testing any Dragon Ball directly from the radar
  modal.querySelectorAll<HTMLButtonElement>('[data-trigger-db]').forEach(btn => {
    btn.addEventListener('click', () => {
      const dbId = btn.getAttribute('data-trigger-db') || '';
      modal?.classList.remove('visible');
      unlockEasterEgg(dbId);

      if (dbId === 'db_1_star') {
        document.getElementById('emulator')?.scrollIntoView({ behavior: 'smooth' });
        window.dispatchEvent(new CustomEvent('launch-emulator-app', { detail: { appId: 'arcade-app' } }));
      } else if (dbId === 'db_2_star') {
        triggerScouterScan();
      } else if (dbId === 'db_3_star') {
        triggerKamehamehaBeam();
      } else if (dbId === 'db_4_star') {
        document.getElementById('emulator')?.scrollIntoView({ behavior: 'smooth' });
        window.dispatchEvent(new CustomEvent('launch-emulator-app', { detail: { appId: 'dialer-app' } }));
      } else if (dbId === 'db_5_star') {
        toggleSuperSaiyanAura(true);
      } else if (dbId === 'db_6_star') {
        triggerEmojiShower('celebrate');
      } else if (dbId === 'db_7_star') {
        document.getElementById('emulator')?.scrollIntoView({ behavior: 'smooth' });
        window.dispatchEvent(new CustomEvent('launch-emulator-app', { detail: { appId: 'arcade-app' } }));
      }
    });
  });
}

// ─── GLOBAL KEYBOARD & LOGO LISTENERS ────────────────────────────────────────

export function initEasterEggs(): void {
  document.documentElement.classList.remove('super-saiyan-mode');
  updateEasterEggCounters();

  // 1. Konami Code -> Fires Kamehameha Wave (3-Star Dragon Ball)
  const konamiSeq = [
    'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
    'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
    'b', 'a',
  ];
  let konamiIdx = 0;

  // 2. Secret DBZ × Android Keywords Buffer
  let typedBuffer = '';
  let bufferResetTimer: any = null;

  document.addEventListener('keydown', (e: KeyboardEvent) => {
    const tag = (e.target as HTMLElement)?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || (e.target as HTMLElement)?.isContentEditable) {
      return;
    }

    // Check Konami
    const expectedKey = konamiSeq[konamiIdx];
    if (e.key === expectedKey || e.key.toLowerCase() === expectedKey.toLowerCase()) {
      konamiIdx++;
      if (konamiIdx === konamiSeq.length) {
        konamiIdx = 0;
        unlockEasterEgg('db_3_star');
        triggerKamehamehaBeam();
      }
    } else {
      konamiIdx = e.key === 'ArrowUp' ? 1 : 0;
    }

    // Check typed DBZ / Android keywords
    if (e.key.length === 1 && /[a-zA-Z0-9]/.test(e.key)) {
      typedBuffer = (typedBuffer + e.key.toLowerCase()).slice(-14);
      clearTimeout(bufferResetTimer);
      bufferResetTimer = setTimeout(() => {
        typedBuffer = '';
      }, 2600);

      if (typedBuffer.endsWith('kamehameha') || typedBuffer.endsWith('goku')) {
        typedBuffer = '';
        unlockEasterEgg('db_3_star');
        triggerKamehamehaBeam();
      } else if (typedBuffer.endsWith('9000') || typedBuffer.endsWith('scouter') || typedBuffer.endsWith('vegeta')) {
        typedBuffer = '';
        unlockEasterEgg('db_2_star');
        triggerScouterScan();
      } else if (typedBuffer.endsWith('saiyan') || typedBuffer.endsWith('ssj')) {
        typedBuffer = '';
        unlockEasterEgg('db_5_star');
        toggleSuperSaiyanAura();
      } else if (typedBuffer.endsWith('shenron') || typedBuffer.endsWith('dragon')) {
        typedBuffer = '';
        summonShenronModal();
      } else if (typedBuffer.endsWith('radar')) {
        typedBuffer = '';
        openEasterEggModal();
      }
    }
  });

  // 3. Top-left Orbital Logo 5-click -> 100x Gravity Super Saiyan Mode (5-Star Dragon Ball)
  const logo = document.getElementById('nav-logo');
  let logoClicks = 0;
  let logoTimer: any = null;

  logo?.addEventListener('click', e => {
    logoClicks++;
    clearTimeout(logoTimer);
    logoTimer = setTimeout(() => {
      logoClicks = 0;
    }, 1800);

    if (logoClicks >= 5) {
      e.preventDefault();
      logoClicks = 0;
      const svg = logo.querySelector('svg');
      if (svg) {
        svg.style.transition = 'transform 1.2s cubic-bezier(0.22, 1, 0.36, 1)';
        svg.style.transform = 'rotate(1080deg) scale(1.25)';
        setTimeout(() => {
          svg.style.transform = '';
        }, 1250);
      }
      unlockEasterEgg('db_5_star');
      toggleSuperSaiyanAura(true);
    }
  });

  // 4. Bind Dragon Radar Modal triggers
  document.querySelectorAll('[data-open-eggs-modal]').forEach(btn => {
    btn.addEventListener('click', () => openEasterEggModal());
  });
}
