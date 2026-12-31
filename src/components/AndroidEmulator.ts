import projectsData from '../content/projects.json';
import { playTapSound, playSuccessSound } from '../utils/audio';
import { iconSvg, getProjectAppIcon } from '../utils/icons';
import { unlockEasterEgg, triggerEmojiShower } from '../utils/easterEggs';
import {
  renderArcadeApp,
  initArcadeAppEvents,
  renderDialerApp,
  initDialerAppEvents,
  cleanupActiveEmulatorGame,
} from './EmulatorGames';

let currentAppId: string | null = null;
let isScreenOn = true;
let currentVolume = 80;
let volumeTimeout: any = null;
let toastTimeout: any = null;
let isPhoneDarkMode = true;

function appendLogcat(level: 'I' | 'D' | 'W', tag: string, message: string): void {
  const consoleEl = document.getElementById('emulator-logcat-body');
  if (!consoleEl) return;

  const now = new Date();
  const ts = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}.${String(now.getMilliseconds()).padStart(3, '0')}`;

  const row = document.createElement('div');
  row.className = `logcat-line level-${level.toLowerCase()}`;
  row.innerHTML = `<span class="log-ts">${ts}</span> <span class="log-lvl">${level}/${tag}:</span> <span class="log-msg">${message}</span>`;

  consoleEl.appendChild(row);
  while (consoleEl.children.length > 18) {
    consoleEl.removeChild(consoleEl.firstChild!);
  }
  consoleEl.scrollTop = consoleEl.scrollHeight;
}

export function renderAndroidEmulator(): string {
  const quickApps = [
    { id: 'home', label: 'Pixel Launcher (Home)', sub: 'Android 14 Desktop', color: '#38BDF8', icon: 'home' },
    { id: 'arcade-app', label: 'Z-Fighter Arcade (3 Games)', sub: 'Nimbus · Ki Radar · Shenron', color: '#F59E0B', icon: 'gamepad-2' },
    { id: 'newspulse', label: 'NewsPulse KMP', sub: 'KMP · MVI · Ktor', color: '#38BDF8', icon: 'newspaper' },
    { id: 'tempsphere', label: 'TempSphere Weather', sub: 'Kotlin · Compose · Flow', color: '#0284C7', icon: 'cloud-sun' },
    { id: 'piatto', label: 'Piatto Recipes', sub: 'Clean Arch · Room DB', color: '#F59E0B', icon: 'utensils' },
    { id: 'summaquest', label: 'SummaQuest AI', sub: 'Flutter · LLM Summarizer', color: '#A78BFA', icon: 'brain' },
    { id: 'nile', label: 'Nile E-Commerce', sub: 'Flutter · Cubit Cart', color: '#8B5CF6', icon: 'shopping-cart' },
    { id: 'weatherlens', label: 'WeatherLens', sub: 'SwiftUI · Forecast UI', color: '#007AFF', icon: 'compass' },
    { id: 'dialer-app', label: 'Capsule Scouter Dialer', sub: '*#*#9000#*#* · *#*#1718#*#*', color: '#34D399', icon: 'phone' },
    { id: 'settings-app', label: 'System Settings', sub: 'Tap 5x · Android 17/18 Core', color: '#64748B', icon: 'settings' },
  ];

  return `
    <section id="emulator" class="section-wrapper container">
      <div class="section-header" data-enter>
        <div class="section-header-top">
          <span class="pill-badge cyan">
            ${iconSvg('smartphone', { size: 13, className: 'badge-icon' })}
            INTERACTIVE SANDBOX
          </span>
          <div class="section-header-rule" aria-hidden="true"></div>
        </div>
        <h2 class="section-title">Interactive Mobile Lab</h2>
        <p class="section-subtitle">Test live interactive previews of my mobile engineering work inside a simulated Pixel 8 Pro runtime — complete with real-time logcat telemetry.</p>
      </div>

      <div class="emulator-workbench-grid">
        <!-- Left Column: App Switcher & Live ADB Logcat -->
        <div class="emulator-lab-panel">
          <!-- Instant App Launcher Card -->
          <div class="lab-card spotlight-card">
            <div class="spotlight-overlay"></div>
            <div class="lab-card-header">
              <div>
                <span class="lab-eyebrow">INSTANT APK LAUNCHER</span>
                <h3 class="lab-card-title">Select an Application to Test</h3>
              </div>
              <span class="lab-device-pill">
                <span class="lab-online-dot"></span>
                pixel_8_pro:5554
              </span>
            </div>

            <div class="lab-apps-grid" role="group" aria-label="Quick launch emulator apps">
              ${quickApps.map((app, i) => `
                <button type="button" class="lab-app-btn ${i === 0 ? 'active' : ''}" data-lab-app="${app.id}" style="--app-color: ${app.color};">
                  <span class="lab-app-icon" style="background: color-mix(in srgb, ${app.color} 16%, transparent); color: ${app.color}; border: 1px solid color-mix(in srgb, ${app.color} 32%, transparent);">
                    ${iconSvg(app.icon, { size: 16, color: app.color })}
                  </span>
                  <span class="lab-app-info">
                    <span class="lab-app-name">${app.label}</span>
                    <span class="lab-app-sub">${app.sub}</span>
                  </span>
                </button>
              `).join('')}
            </div>
          </div>

          <!-- Live ADB Logcat Inspector -->
          <div class="lab-logcat-card">
            <div class="logcat-header">
              <div class="logcat-title-group">
                <span class="win-dot red"></span>
                <span class="win-dot amber"></span>
                <span class="win-dot green"></span>
                <span class="logcat-title">adb logcat — com.hazem.portfolio</span>
              </div>
              <button type="button" class="logcat-clear-btn" id="logcat-clear-btn">Clear</button>
            </div>
            <div class="logcat-body" id="emulator-logcat-body" aria-live="polite" data-lenis-prevent>
              <div class="logcat-line level-i"><span class="log-ts">12:00:00.012</span> <span class="log-lvl">I/SystemServer:</span> <span class="log-msg">Android 14 (API 34) Pixel 8 Pro initialized</span></div>
              <div class="logcat-line level-d"><span class="log-ts">12:00:00.048</span> <span class="log-lvl">D/ComposeRuntime:</span> <span class="log-msg">Recomposition Engine active (120Hz Smooth Display)</span></div>
              <div class="logcat-line level-i"><span class="log-ts">12:00:00.105</span> <span class="log-lvl">I/ActivityTaskManager:</span> <span class="log-msg">Displayed com.google.android.apps.nexuslauncher/.NexusLauncherActivity</span></div>
            </div>
          </div>
        </div>

        <!-- Right Column: Pixel 8 Pro Hardware Emulator -->
        <div class="emulator-hardware-col">
          <div class="android-emulator-outer">
            <!-- Hardware Volume & Power Buttons -->
            <div class="hw-volume-btn vol-up" id="hw-vol-up" title="Volume Up" aria-label="Volume Up"></div>
            <div class="hw-volume-btn vol-down" id="hw-vol-down" title="Volume Down" aria-label="Volume Down"></div>
            <div class="hw-power-btn" id="hw-power" title="Power On/Off" aria-label="Power Button"></div>

            <!-- Phone Shell -->
            <div class="android-phone-frame ${isScreenOn ? 'screen-active' : 'screen-off'} ${isPhoneDarkMode ? 'phone-dark' : 'phone-light'}">
              <!-- Status Bar -->
              <div class="android-status-bar">
                <span class="status-time" id="status-clock">12:00</span>
                <div class="camera-punch-hole" id="camera-punch-hole" title="Camera Punch Hole (Click for Easter Egg!)"></div>
                <div class="status-icons" style="display:flex; align-items:center; gap:6px;">
                  <button id="phone-theme-toggle" class="phone-status-theme-btn" title="Toggle Phone Dark/Light Theme" style="display:inline-flex; align-items:center;">
                    ${isPhoneDarkMode ? iconSvg('moon', { size: 12, color: '#93C5FD' }) : iconSvg('sun', { size: 12, color: '#FBBF24' })}
                  </button>
                  ${iconSvg('wifi', { size: 12 })}
                  ${iconSvg('battery', { size: 13 })}
                </div>
              </div>

              <!-- In-Phone Toast Notification Box -->
              <div class="android-in-phone-toast" id="android-toast-box">
                <span id="android-toast-text">Toast notification</span>
              </div>

              <!-- Volume Toast -->
              <div class="emulator-vol-toast" id="vol-toast">
                <span id="vol-icon" style="display:inline-flex; align-items:center;">${iconSvg('volume-2', { size: 14 })}</span>
                <div class="vol-bar-track">
                  <div class="vol-bar-fill" id="vol-fill" style="transform: scaleX(0.8);"></div>
                </div>
                <span id="vol-pct" style="font-size: 0.65rem; font-weight: 800; font-family: var(--font-mono);">80%</span>
              </div>

              <!-- Main Screen Content -->
              <div class="android-screen-content" id="android-screen" data-lenis-prevent>
                ${renderHomeScreen()}
              </div>

              <!-- Android Bottom Navigation Bar -->
              <div class="android-nav-bar">
                <button class="nav-btn-action" id="android-btn-back" title="Back" aria-label="Back">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
                </button>
                <button class="nav-btn-action" id="android-btn-home" title="Home" aria-label="Home">
                  <div style="width: 14px; height: 14px; border-radius: 50%; border: 3px solid currentColor;"></div>
                </button>
                <button class="nav-btn-action" id="android-btn-recents" title="Recents" aria-label="Recent Apps">
                  <div style="width: 12px; height: 12px; border: 3px solid currentColor; border-radius: 2px;"></div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderHomeScreen(): string {
  return `
    <div class="android-home-screen fade-in-screen">
      <div class="android-widget-clock" style="margin-top: 10px; margin-bottom: 20px;">
        <div class="widget-time" id="widget-large-time">12:00</div>
        <div class="widget-date">Global Developer Edition · ITI Smart Village</div>
        <button type="button" class="widget-sub-badge" id="home-version-badge" title="Tap 5 times for Android 14 Easter Egg!" style="cursor:pointer;">
          Android 14.0 · Pixel 8 Pro (Tap 5x)
        </button>
      </div>

      <div class="android-app-grid">
        <!-- Pixel Arcade App (Mini-Games) -->
        <div class="android-app-icon-item" data-app-id="arcade-app" role="button" tabindex="0">
          <div class="app-glyph-box" style="background: linear-gradient(135deg, #10B981, #059669); display:flex; align-items:center; justify-content:center; box-shadow: 0 4px 14px rgba(16,185,129,0.4);">
            ${iconSvg('gamepad-2', { size: 24, color: '#FFF' })}
          </div>
          <div class="app-icon-label" style="color: #34D399; font-weight: 800;">Arcade</div>
        </div>

        ${projectsData.map(app => `
          <div class="android-app-icon-item" data-app-id="${app.id}" role="button" tabindex="0">
            <div class="app-glyph-box" style="background: ${app.previewColor}; display:flex; align-items:center; justify-content:center;">
              ${getProjectAppIcon(app.id, 24, '#FFF')}
            </div>
            <div class="app-icon-label">${app.label}</div>
          </div>
        `).join('')}

        <!-- Additional Settings App -->
        <div class="android-app-icon-item" data-app-id="settings-app" role="button" tabindex="0">
          <div class="app-glyph-box" style="background: #475569; display:flex; align-items:center; justify-content:center;">
            ${iconSvg('settings', { size: 22, color: '#FFF' })}
          </div>
          <div class="app-icon-label">Settings</div>
        </div>
      </div>

      <div class="android-dock-bar">
        <div class="dock-icon-box" style="background: #34A853; display:flex; align-items:center; justify-content:center;" title="Phone & Secret USSD Dialer" id="dock-phone">
          ${iconSvg('phone', { size: 18, color: '#FFF' })}
        </div>
        <div class="dock-icon-box" style="background: #4285F4; display:flex; align-items:center; justify-content:center;" title="Messages" id="dock-messages">
          ${iconSvg('message-square', { size: 18, color: '#FFF' })}
        </div>
        <div class="dock-icon-box" style="background: #EA4335; display:flex; align-items:center; justify-content:center;" title="Pixel Arcade" id="dock-chrome">
          ${iconSvg('gamepad-2', { size: 18, color: '#FFF' })}
        </div>
        <div class="dock-icon-box" style="background: #8e8e93; display:flex; align-items:center; justify-content:center;" title="Camera" id="dock-camera">
          ${iconSvg('camera', { size: 18, color: '#FFF' })}
        </div>
      </div>
    </div>
  `;
}

function renderAppScreen(appId: string): string {
  if (appId === 'arcade-app') {
    return renderArcadeApp('flappy');
  }
  if (appId === 'dialer-app') {
    return renderDialerApp();
  }
  if (appId === 'settings-app') {
    return renderSettingsApp();
  }

  const app = projectsData.find(p => p.id === appId);
  if (!app) return renderHomeScreen();

  return `
    <div class="android-in-app-screen slide-up-screen" style="background: ${app.mockupBg}">
      <div class="in-app-header">
        <button class="in-app-back-btn" id="in-app-close-btn" title="Back to Home">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
        </button>
        <div class="in-app-title">${app.title}</div>
        <a href="${app.github}" target="_blank" class="in-app-gh-link" style="display:inline-flex; align-items:center; gap:3px;">
          GitHub ${iconSvg('external-link', { size: 11 })}
        </a>
      </div>

      <div class="in-app-body">
        <div class="in-app-card">
          <div class="in-app-badge" style="color: ${app.previewColor}; background: color-mix(in srgb, ${app.previewColor} 15%, transparent); border: 1px solid color-mix(in srgb, ${app.previewColor} 30%, transparent);">${app.category}</div>
          <p style="font-size: 0.78rem; line-height: 1.45; margin: 10px 0; color: rgba(255,255,255,0.92);">${app.description}</p>
          
          <div style="display: flex; flex-wrap: wrap; gap: 5px; margin-bottom: 14px;">
            ${app.tags.map(t => `<span style="background: rgba(255,255,255,0.15); padding: 2px 7px; border-radius: 6px; font-size: 0.62rem; font-weight: 700; color: #FFF;">${t}</span>`).join('')}
          </div>

          <!-- Interactive Mini App Demo -->
          ${renderMiniAppDemo(appId)}
        </div>
      </div>
    </div>
  `;
}

function renderSettingsApp(): string {
  return `
    <div class="android-in-app-screen slide-up-screen" style="background: #111827;">
      <div class="in-app-header">
        <button class="in-app-back-btn" id="in-app-close-btn" title="Back to Home">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
        </button>
        <div class="in-app-title">Android 14 Settings</div>
      </div>

      <div class="in-app-body">
        <div class="in-app-card">
          <div style="font-size: 0.72rem; color: #38BDF8; font-weight: 800; margin-bottom: 10px;">MATERIAL YOU SYSTEM</div>

          <div style="display:flex; flex-direction:column; gap:8px;">
            <div style="display:flex; justify-content:space-between; align-items:center; background:rgba(255,255,255,0.08); padding:8px 10px; border-radius:8px;">
              <span style="font-size:0.75rem; color:#FFF; font-weight:700;">Wi-Fi 6E (Connected)</span>
              <span style="color:#34D399; font-size:0.75rem; display:inline-flex; align-items:center; gap:4px;">
                ${iconSvg('wifi', { size: 13, color: '#34D399' })} On
              </span>
            </div>

            <div style="display:flex; justify-content:space-between; align-items:center; background:rgba(255,255,255,0.08); padding:8px 10px; border-radius:8px;">
              <span style="font-size:0.75rem; color:#FFF; font-weight:700;">Developer Options</span>
              <span style="color:#38BDF8; font-size:0.75rem; display:inline-flex; align-items:center; gap:4px;">
                Enabled ${iconSvg('zap', { size: 12, color: '#38BDF8' })}
              </span>
            </div>

            <div style="display:flex; justify-content:space-between; align-items:center; background:rgba(255,255,255,0.08); padding:8px 10px; border-radius:8px;">
              <span style="font-size:0.75rem; color:#FFF; font-weight:700;">120Hz Smooth Display</span>
              <span style="color:#10B981; font-size:0.75rem; display:inline-flex; align-items:center; gap:4px;">
                ${iconSvg('check', { size: 12, color: '#10B981', strokeWidth: 3 })} Active
              </span>
            </div>
          </div>

          <button type="button" id="settings-version-easter-egg" style="width:100%; cursor:pointer; text-align:center; margin-top:14px; padding:12px; background:rgba(56,189,248,0.1); border-radius:10px; border:1px solid rgba(56,189,248,0.25); transition: transform 0.15s ease;">
            <div style="display:flex; justify-content:center; margin-bottom:6px;">
              ${iconSvg('orbit', { size: 28, color: '#38BDF8' })}
            </div>
            <div style="font-size:0.78rem; font-weight:800; color:#38BDF8;">Android 14 · Capsule Corp OS</div>
            <div style="font-size:0.63rem; color:#CBD5E1;" id="settings-tap-hint">Tap 5x to Awaken Android 17 &amp; 18 Infinite Core (1★ Ball)</div>
          </button>
        </div>
      </div>
    </div>
  `;
}

function renderMiniAppDemo(appId: string): string {
  if (appId === 'newspulse') {
    return `
      <div style="background: rgba(0,0,0,0.4); padding: 14px; border-radius: 14px; border: 1px solid rgba(255,255,255,0.15);">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
          <span style="font-size: 0.65rem; color: #38BDF8; font-weight: 800;">KMP SHARED NEWS FEED</span>
          <span style="background: #2563EB; color: #FFF; padding: 2px 6px; border-radius: 6px; font-size: 0.6rem; font-weight: 800;">MVI LIVE</span>
        </div>

        <div style="display: flex; gap: 4px; margin-bottom: 8px;">
          <button class="demo-btn-pill" id="np-filter-tech" style="background: #2563EB; color: #FFF; display:inline-flex; align-items:center; gap:4px;">
            Tech ${iconSvg('zap', { size: 11 })}
          </button>
          <button class="demo-btn-pill" id="np-filter-android" style="background: rgba(255,255,255,0.15); color: #FFF; display:inline-flex; align-items:center; gap:4px;">
            Android ${iconSvg('bot', { size: 11 })}
          </button>
          <button class="demo-btn-pill" id="np-filter-ai" style="background: rgba(255,255,255,0.15); color: #FFF; display:inline-flex; align-items:center; gap:4px;">
            AI ${iconSvg('brain', { size: 11 })}
          </button>
        </div>

        <div id="np-news-card" style="background: rgba(255,255,255,0.1); padding: 10px; border-radius: 10px; margin-bottom: 8px;">
          <div style="font-size: 0.78rem; font-weight: 800; color: #FFF;" id="np-news-headline">Kotlin 2.0 Released with K2 Compiler Architecture</div>
          <div style="font-size: 0.65rem; color: rgba(255,255,255,0.7); margin-top: 4px;" id="np-news-src">TechPulse · 2m ago · Cached in Room</div>
        </div>

        <button id="np-refresh-btn" style="width: 100%; padding: 8px; background: #0284C7; color: #FFF; border: none; border-radius: 8px; font-weight: 800; font-size: 0.75rem; cursor: pointer; display:flex; align-items:center; justify-content:center; gap:6px;">
          Refresh KMP Feed ${iconSvg('rotate-cw', { size: 12 })}
        </button>
      </div>
    `;
  }

  if (appId === 'tempsphere') {
    return `
      <div style="background: rgba(0,0,0,0.4); padding: 14px; border-radius: 14px; text-align: center; border: 1px solid rgba(255,255,255,0.15);">
        <div style="font-size: 0.65rem; color: #38BDF8; font-weight: 800; text-transform: uppercase; letter-spacing: 0.05em;">Live Location Forecast</div>
        <div style="font-size: 1.6rem; font-weight: 900; margin: 6px 0; color: #FFF; display:flex; align-items:center; justify-content:center; gap:6px;" id="demo-temp-val">
          Cairo 28°C <span id="demo-temp-icon" style="display:inline-flex; align-items:center;">${iconSvg('cloud-sun', { size: 22, color: '#FBBF24' })}</span>
        </div>
        <div style="font-size: 0.7rem; color: rgba(255,255,255,0.7); margin-bottom: 10px;" id="demo-temp-detail">Humidity: 45% · Wind: 12 km/h</div>
        
        <div style="display: flex; justify-content: center; gap: 6px; margin-top: 8px; flex-wrap: wrap;">
          <button class="demo-btn-pill" id="demo-city-cairo" style="background: #3B82F6; color: #FFF;">Cairo</button>
          <button class="demo-btn-pill" id="demo-city-alex" style="background: rgba(255,255,255,0.15); color: #FFF;">Alex</button>
          <button class="demo-btn-pill" id="demo-city-tokyo" style="background: rgba(255,255,255,0.15); color: #FFF;">Tokyo</button>
          <button class="demo-btn-pill" id="demo-unit-toggle" style="background: #10B981; color: #FFF;">°C / °F</button>
        </div>
      </div>
    `;
  }

  if (appId === 'piatto') {
    return `
      <div style="background: rgba(0,0,0,0.4); padding: 14px; border-radius: 14px; border: 1px solid rgba(255,255,255,0.15);">
        <div style="font-size: 0.65rem; color: #F59E0B; font-weight: 800; margin-bottom: 6px; letter-spacing: 0.05em;">REACTIVE RECIPE EXPLORER</div>
        
        <div style="display: flex; gap: 6px; margin-bottom: 10px;">
          <button class="demo-btn-pill" id="piatto-tab-all" style="background: #F59E0B; color: #FFF; display:inline-flex; align-items:center; gap:4px;">
            All ${iconSvg('utensils', { size: 12 })}
          </button>
          <button class="demo-btn-pill" id="piatto-tab-italian" style="background: rgba(255,255,255,0.15); color: #FFF; display:inline-flex; align-items:center; gap:4px;">
            Pasta ${iconSvg('pizza', { size: 12 })}
          </button>
          <button class="demo-btn-pill" id="piatto-tab-healthy" style="background: rgba(255,255,255,0.15); color: #FFF; display:inline-flex; align-items:center; gap:4px;">
            Salad ${iconSvg('salad', { size: 12 })}
          </button>
        </div>

        <div id="piatto-recipe-card" style="background: rgba(255,255,255,0.1); padding: 10px; border-radius: 10px; display: flex; justify-content: space-between; align-items: center;">
          <div>
            <strong id="piatto-recipe-name" style="font-size: 0.8rem; color: #FFF;">Tuscan Creamy Pasta</strong>
            <div style="font-size: 0.68rem; color: rgba(255,255,255,0.7);" id="piatto-recipe-sub">Ready in 25 mins · 480 kcal</div>
          </div>
          <button id="piatto-fav-btn" style="background: none; border: none; cursor: pointer; display:flex; align-items:center;" aria-label="Favorite Recipe">
            ${iconSvg('heart', { size: 20, color: '#CBD5E1' })}
          </button>
        </div>
      </div>
    `;
  }

  if (appId === 'nile') {
    return `
      <div style="background: rgba(0,0,0,0.4); padding: 14px; border-radius: 14px; border: 1px solid rgba(255,255,255,0.15);">
        <div style="font-size: 0.65rem; color: #8B5CF6; font-weight: 800; margin-bottom: 6px;">FLUTTER E-COMMERCE CART</div>
        
        <div style="display: flex; justify-content: space-between; align-items: center; background: rgba(255,255,255,0.1); padding: 8px 10px; border-radius: 10px; margin-bottom: 8px;">
          <div>
            <div style="font-size: 0.75rem; font-weight: 800; color: #FFF;">Pixel 8 Pro Case</div>
            <div style="font-size: 0.7rem; color: #A78BFA; font-weight: 700;" id="nile-price">$29.99</div>
          </div>
          <div style="display: flex; align-items: center; gap: 6px;">
            <button id="nile-qty-minus" style="background: rgba(255,255,255,0.2); color: #FFF; border: none; width: 24px; height: 24px; border-radius: 6px; font-weight: 800; cursor: pointer;">-</button>
            <span id="nile-qty-val" style="font-size: 0.8rem; font-weight: 800; color: #FFF; min-width: 16px; text-align: center;">1</span>
            <button id="nile-qty-plus" style="background: rgba(255,255,255,0.2); color: #FFF; border: none; width: 24px; height: 24px; border-radius: 6px; font-weight: 800; cursor: pointer;">+</button>
          </div>
        </div>

        <button id="nile-checkout-btn" style="width: 100%; padding: 8px; background: #7C3AED; color: #FFF; border: none; border-radius: 8px; font-weight: 800; font-size: 0.75rem; cursor: pointer; display:flex; align-items:center; justify-content:center; gap:6px;">
          Checkout ($29.99) ${iconSvg('shopping-cart', { size: 13 })}
        </button>
      </div>
    `;
  }

  if (appId === 'summaquest') {
    return `
      <div style="background: rgba(0,0,0,0.4); padding: 14px; border-radius: 14px; border: 1px solid rgba(255,255,255,0.15);">
        <div style="font-size: 0.65rem; color: #A78BFA; font-weight: 800; margin-bottom: 6px;">AI SUMMARIZER DEMO</div>
        
        <div style="display: flex; gap: 4px; margin-bottom: 8px; flex-wrap: wrap;">
          <button class="demo-btn-pill" id="summa-p1" style="background: rgba(255,255,255,0.15); color: #FFF; font-size: 0.6rem;">Compose UI</button>
          <button class="demo-btn-pill" id="summa-p2" style="background: rgba(255,255,255,0.15); color: #FFF; font-size: 0.6rem;">KMP Shared</button>
          <button class="demo-btn-pill" id="summa-p3" style="background: rgba(255,255,255,0.15); color: #FFF; font-size: 0.6rem;">RxJava</button>
        </div>

        <input type="text" id="demo-ai-input" placeholder="Ask AI a question..." style="width: 100%; padding: 8px; border-radius: 8px; border: none; background: rgba(255,255,255,0.1); color: #FFF; font-size: 0.75rem; margin-bottom: 8px; outline: none;" value="Summarize Clean Architecture" />
        <button id="demo-ai-btn" style="width: 100%; padding: 8px; background: #7C3AED; color: #FFF; border: none; border-radius: 8px; font-weight: 800; font-size: 0.75rem; cursor: pointer; display:flex; align-items:center; justify-content:center; gap:6px;">
          Summarize ${iconSvg('sparkles', { size: 13 })}
        </button>
        <div id="demo-ai-result" style="font-size: 0.72rem; color: #E9D5FF; margin-top: 8px; padding: 8px; background: rgba(124, 58, 237, 0.25); border-radius: 6px; display: none; line-height: 1.4;"><strong>AI:</strong> Clean Architecture decouples UI, business domain, and database layers for maximum testability.</div>
      </div>
    `;
  }

  if (appId === 'weatherlens') {
    return `
      <div style="background: rgba(0,0,0,0.4); padding: 14px; border-radius: 14px; border: 1px solid rgba(255,255,255,0.15);">
        <div style="font-size: 0.65rem; color: #007AFF; font-weight: 800; margin-bottom: 6px;">SWIFTUI WEATHER DASHBOARD</div>
        <div style="font-size: 1.4rem; font-weight: 900; color: #FFF; text-align: center;" id="wl-temp">24°C</div>
        <div style="font-size: 0.7rem; color: #93C5FD; text-align: center; margin-bottom: 8px;">Clear Skies · Cupertino</div>
        <div style="display: flex; justify-content: space-around; background: rgba(255,255,255,0.1); padding: 6px; border-radius: 8px;">
          <div style="text-align:center; font-size: 0.62rem; color:#FFF;">Thu<br/><strong>25°</strong></div>
          <div style="text-align:center; font-size: 0.62rem; color:#FFF;">Fri<br/><strong>26°</strong></div>
          <div style="text-align:center; font-size: 0.62rem; color:#FFF;">Sat<br/><strong>22°</strong></div>
        </div>
      </div>
    `;
  }

  return `
    <div style="background: rgba(0,0,0,0.4); padding: 14px; border-radius: 14px; text-align: center;">
      <div style="font-size: 0.8rem; font-weight: 800; color: #38BDF8;">Clean Architecture &amp; State Engine</div>
      <div style="font-size: 0.7rem; color: rgba(255,255,255,0.7); margin-top: 4px;">RxJava / Coroutines / Flow Active</div>
    </div>
  `;
}

function showAndroidToast(message: string): void {
  const toastBox = document.getElementById('android-toast-box');
  const toastText = document.getElementById('android-toast-text');
  if (toastBox && toastText) {
    toastText.textContent = message;
    toastBox.classList.add('visible');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toastBox.classList.remove('visible');
    }, 2200);
  }
}

export function initAndroidEmulatorEvents(): void {
  const screen = document.getElementById('android-screen');
  const clock = document.getElementById('status-clock');
  const widgetTime = document.getElementById('widget-large-time');
  const powerBtn = document.getElementById('hw-power');

  function syncLabSelection(appId: string | null) {
    const target = appId || 'home';
    document.querySelectorAll('.lab-app-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-lab-app') === target);
    });
  }

  function launchAppInDevice(appId: string | null) {
    if (!screen) return;
    cleanupActiveEmulatorGame();

    if (!isScreenOn) {
      isScreenOn = true;
      const frame = document.querySelector('.android-phone-frame');
      frame?.classList.remove('screen-off');
      frame?.classList.add('screen-active');
    }

    if (!appId || appId === 'home') {
      currentAppId = null;
      screen.innerHTML = renderHomeScreen();
      bindAppClicks();
      syncLabSelection('home');
      appendLogcat('I', 'ActivityTaskManager', 'Resumed NexusLauncherActivity (Home)');
      playTapSound(550, 0.03);
      return;
    }

    currentAppId = appId;
    screen.innerHTML = renderAppScreen(appId);
    bindInAppEvents(appId);
    syncLabSelection(appId);
    appendLogcat('I', 'ActivityTaskManager', `START u0 {cmp=com.hazem.${appId}/.MainActivity} (14ms)`);
    playTapSound(650, 0.03);
  }

  // Listen for global custom event to launch emulator apps (e.g. from Easter Egg modal or keyboard)
  window.addEventListener('launch-emulator-app', ((e: CustomEvent) => {
    const appId = e.detail?.appId || 'arcade-app';
    launchAppInDevice(appId);
  }) as EventListener);

  // Left Panel Quick App Switcher
  document.querySelectorAll<HTMLElement>('.lab-app-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const appId = btn.getAttribute('data-lab-app');
      launchAppInDevice(appId);
    });
  });

  // Clear Logcat button
  document.getElementById('logcat-clear-btn')?.addEventListener('click', () => {
    const consoleEl = document.getElementById('emulator-logcat-body');
    if (consoleEl) consoleEl.innerHTML = '';
    appendLogcat('D', 'Logcat', 'Buffer cleared by developer');
    playTapSound(500, 0.02);
  });

  // Phone Theme Toggle
  document.getElementById('phone-theme-toggle')?.addEventListener('click', () => {
    isPhoneDarkMode = !isPhoneDarkMode;
    const btn = document.getElementById('phone-theme-toggle');
    if (btn) {
      btn.innerHTML = isPhoneDarkMode
        ? iconSvg('moon', { size: 12, color: '#93C5FD' })
        : iconSvg('sun', { size: 12, color: '#FBBF24' });
    }
    const frame = document.querySelector('.android-phone-frame');
    if (frame) {
      frame.classList.toggle('phone-dark', isPhoneDarkMode);
      frame.classList.toggle('phone-light', !isPhoneDarkMode);
    }
    showAndroidToast(`Theme switched to ${isPhoneDarkMode ? 'Dark' : 'Light'} Mode`);
    appendLogcat('D', 'UiModeManager', `NightMode changed -> ${isPhoneDarkMode ? 'YES' : 'NO'}`);
    playTapSound(500, 0.03);
  });

  // Punch hole Senzu Bean Easter Egg (6-Star Dragon Ball)
  document.getElementById('camera-punch-hole')?.addEventListener('click', () => {
    playSuccessSound();
    unlockEasterEgg('db_6_star');
    triggerEmojiShower('celebrate');
    showAndroidToast('🫛 Senzu Bean Consumed! 100% Battery & Heap Restored (6★ Ball)');
    appendLogcat('I', 'KorinTower', 'Senzu Bean recovery -> Memory Leaks = 0, FPS = 120Hz');
  });

  // Helper for 5-tap Android 14 -> Android 17 & 18 Awakening (1-Star Dragon Ball)
  let versionTapCount = 0;
  let versionTapTimer: any = null;
  function handleVersionBadgeTap() {
    versionTapCount++;
    clearTimeout(versionTapTimer);
    versionTapTimer = setTimeout(() => {
      versionTapCount = 0;
    }, 2000);

    const remaining = 5 - versionTapCount;
    if (remaining > 0 && remaining <= 3) {
      showAndroidToast(`⚡ Charging Infinite Ki Reactor... ${remaining} tap${remaining > 1 ? 's' : ''} left!`);
    } else if (versionTapCount >= 5) {
      versionTapCount = 0;
      unlockEasterEgg('db_1_star');
      triggerEmojiShower('android');
      showAndroidToast('🟠 1★ Dragon Ball Found! Android 17 & 18 Infinite Core Awakened!');
      appendLogcat('I', 'DrGeroLab', 'Android 17 & 18 Infinite Energy Engine ONLINE (1★ Ball)');
      setTimeout(() => {
        launchAppInDevice('arcade-app');
      }, 650);
    }
  }

  // Clock update
  function updateTime() {
    const now = new Date();
    const hrs = String(now.getHours()).padStart(2, '0');
    const mins = String(now.getMinutes()).padStart(2, '0');
    const timeStr = `${hrs}:${mins}`;
    if (clock) clock.textContent = timeStr;
    if (widgetTime) widgetTime.textContent = timeStr;
  }
  updateTime();
  setInterval(updateTime, 1000);

  // Power Button Screen Toggle
  powerBtn?.addEventListener('click', () => {
    isScreenOn = !isScreenOn;
    playTapSound(isScreenOn ? 800 : 300, 0.04);
    const frame = document.querySelector('.android-phone-frame');
    if (frame) {
      frame.classList.toggle('screen-active', isScreenOn);
      frame.classList.toggle('screen-off', !isScreenOn);
    }
    appendLogcat('I', 'PowerManager', `Display power state -> ${isScreenOn ? 'ON' : 'DOZE'}`);
  });

  // App Clicks inside Phone Home Screen
  function bindAppClicks() {
    const icons = document.querySelectorAll('.android-app-icon-item');
    icons.forEach(icon => {
      icon.addEventListener('click', () => {
        if (!isScreenOn) return;
        const appId = icon.getAttribute('data-app-id');
        if (appId) launchAppInDevice(appId);
      });
    });

    document.getElementById('home-version-badge')?.addEventListener('click', handleVersionBadgeTap);

    document.getElementById('dock-phone')?.addEventListener('click', () => {
      if (isScreenOn) launchAppInDevice('dialer-app');
    });

    document.getElementById('dock-chrome')?.addEventListener('click', () => {
      if (isScreenOn) launchAppInDevice('arcade-app');
    });

    ['dock-messages', 'dock-camera'].forEach(id => {
      document.getElementById(id)?.addEventListener('click', () => {
        playTapSound(700, 0.04);
        const appName = id.replace('dock-', '').toUpperCase();
        if (id === 'dock-camera') {
          unlockEasterEgg('punch_hole');
        }
        showAndroidToast(`Launching native Android ${appName}...`);
        appendLogcat('I', 'IntentResolver', `Dialing system package: com.google.android.${appName.toLowerCase()}`);
      });
    });
  }

  function bindInAppEvents(appId: string) {
    document.getElementById('in-app-close-btn')?.addEventListener('click', () => {
      launchAppInDevice('home');
    });

    if (appId === 'arcade-app') {
      initArcadeAppEvents('flappy', appendLogcat, showAndroidToast);
      return;
    }

    if (appId === 'dialer-app') {
      initDialerAppEvents(appendLogcat, showAndroidToast, launchAppInDevice);
      return;
    }

    if (appId === 'settings-app') {
      document.getElementById('settings-version-easter-egg')?.addEventListener('click', handleVersionBadgeTap);
      return;
    }

    if (appId === 'newspulse') {
      const headline = document.getElementById('np-news-headline');
      const src = document.getElementById('np-news-src');

      document.getElementById('np-filter-tech')?.addEventListener('click', () => {
        if (headline) headline.textContent = 'Kotlin 2.0 Released with K2 Compiler Architecture';
        if (src) src.textContent = 'TechPulse · 2m ago · Cached in Room';
        appendLogcat('D', 'NewsViewModel', 'MVI Intent -> FilterCategory(TECH)');
        playTapSound();
      });

      document.getElementById('np-filter-android')?.addEventListener('click', () => {
        if (headline) headline.textContent = 'Android 15 Developer Preview & Predictive Back APIs';
        if (src) src.textContent = 'Android Developers · 15m ago · Ktor Sync';
        appendLogcat('D', 'NewsViewModel', 'MVI Intent -> FilterCategory(ANDROID)');
        playTapSound();
      });

      document.getElementById('np-filter-ai')?.addEventListener('click', () => {
        if (headline) headline.textContent = 'On-Device Gemini Nano Integration with Jetpack Compose';
        if (src) src.textContent = 'Google AI Blog · 1h ago · Online Stream';
        appendLogcat('D', 'NewsViewModel', 'MVI Intent -> FilterCategory(AI)');
        playTapSound();
      });

      document.getElementById('np-refresh-btn')?.addEventListener('click', () => {
        playSuccessSound();
        showAndroidToast('KMP Feed refreshed via Ktor HTTP & Room DB!');
        appendLogcat('I', 'KtorHttpClient', 'GET /v2/top-headlines -> 200 OK (Room DB Upserted)');
      });
    }

    if (appId === 'tempsphere') {
      let unitC = true;
      let curCity = 'Cairo';

      const updateForecastDisplay = () => {
        const val = document.getElementById('demo-temp-val');
        const detail = document.getElementById('demo-temp-detail');
        if (curCity === 'Cairo') {
          if (val) val.innerHTML = unitC 
            ? `Cairo 28°C ${iconSvg('cloud-sun', { size: 22, color: '#FBBF24' })}` 
            : `Cairo 82.4°F ${iconSvg('cloud-sun', { size: 22, color: '#FBBF24' })}`;
          if (detail) detail.textContent = 'Humidity: 45% · Wind: 12 km/h';
        } else if (curCity === 'Alex') {
          if (val) val.innerHTML = unitC 
            ? `Alexandria 25°C ${iconSvg('waves', { size: 22, color: '#38BDF8' })}` 
            : `Alexandria 77°F ${iconSvg('waves', { size: 22, color: '#38BDF8' })}`;
          if (detail) detail.textContent = 'Humidity: 68% · Sea Breeze: 18 km/h';
        } else if (curCity === 'Tokyo') {
          if (val) val.innerHTML = unitC 
            ? `Tokyo 18°C ${iconSvg('cloud-rain', { size: 22, color: '#60A5FA' })}` 
            : `Tokyo 64.4°F ${iconSvg('cloud-rain', { size: 22, color: '#60A5FA' })}`;
          if (detail) detail.textContent = 'Humidity: 82% · Rain: 5mm/h';
        }
        appendLogcat('D', 'WeatherFlow', `StateFlow emitted forecast for ${curCity} (metric=${unitC})`);
      };

      document.getElementById('demo-city-cairo')?.addEventListener('click', () => { curCity = 'Cairo'; updateForecastDisplay(); playTapSound(); });
      document.getElementById('demo-city-alex')?.addEventListener('click', () => { curCity = 'Alex'; updateForecastDisplay(); playTapSound(); });
      document.getElementById('demo-city-tokyo')?.addEventListener('click', () => { curCity = 'Tokyo'; updateForecastDisplay(); playTapSound(); });
      document.getElementById('demo-unit-toggle')?.addEventListener('click', () => { unitC = !unitC; updateForecastDisplay(); playTapSound(); });
    }

    if (appId === 'piatto') {
      let fav = false;
      document.getElementById('piatto-fav-btn')?.addEventListener('click', (e) => {
        fav = !fav;
        const btn = e.currentTarget as HTMLElement;
        btn.innerHTML = fav 
          ? iconSvg('heart-filled', { size: 20, color: '#EF4444' }) 
          : iconSvg('heart', { size: 20, color: '#CBD5E1' });
        showAndroidToast(fav ? 'Added to favorites' : 'Removed from favorites');
        appendLogcat('D', 'RoomRecipeDao', `Favorite status updated -> ${fav}`);
        playTapSound(fav ? 900 : 400, 0.03);
      });
      document.getElementById('piatto-tab-all')?.addEventListener('click', () => {
        const name = document.getElementById('piatto-recipe-name');
        if (name) name.textContent = 'Tuscan Creamy Pasta';
        appendLogcat('D', 'RxJavaStream', 'Subscribed to Category(ALL)');
        playTapSound();
      });
      document.getElementById('piatto-tab-italian')?.addEventListener('click', () => {
        const name = document.getElementById('piatto-recipe-name');
        if (name) name.textContent = 'Authentic Neapolitan Pizza';
        appendLogcat('D', 'RxJavaStream', 'Subscribed to Category(PASTA)');
        playTapSound();
      });
      document.getElementById('piatto-tab-healthy')?.addEventListener('click', () => {
        const name = document.getElementById('piatto-recipe-name');
        if (name) name.textContent = 'Mediterranean Avocado Salad';
        appendLogcat('D', 'RxJavaStream', 'Subscribed to Category(SALAD)');
        playTapSound();
      });
    }

    if (appId === 'nile') {
      let qty = 1;
      const unitPrice = 29.99;
      const updateCart = () => {
        const qVal = document.getElementById('nile-qty-val');
        const price = document.getElementById('nile-price');
        const btn = document.getElementById('nile-checkout-btn');
        if (qVal) qVal.textContent = String(qty);
        if (price) price.textContent = `$${(unitPrice * qty).toFixed(2)}`;
        if (btn) btn.innerHTML = `Checkout ($${(unitPrice * qty).toFixed(2)}) ${iconSvg('shopping-cart', { size: 13 })}`;
        appendLogcat('D', 'CartCubit', `Emitted CartUpdated(qty=${qty}, total=$${(unitPrice * qty).toFixed(2)})`);
      };

      document.getElementById('nile-qty-plus')?.addEventListener('click', () => { qty++; updateCart(); playTapSound(); });
      document.getElementById('nile-qty-minus')?.addEventListener('click', () => { if (qty > 1) { qty--; updateCart(); playTapSound(); } });
      document.getElementById('nile-checkout-btn')?.addEventListener('click', () => {
        playSuccessSound();
        showAndroidToast(`Order Placed! Total: $${(unitPrice * qty).toFixed(2)}`);
        appendLogcat('I', 'FirestoreOrder', `Transaction committed ($${(unitPrice * qty).toFixed(2)})`);
      });
    }

    if (appId === 'summaquest') {
      document.getElementById('summa-p1')?.addEventListener('click', () => {
        const inp = document.getElementById('demo-ai-input') as HTMLInputElement | null;
        if (inp) inp.value = 'Summarize Jetpack Compose UI Engine';
        playTapSound();
      });
      document.getElementById('summa-p2')?.addEventListener('click', () => {
        const inp = document.getElementById('demo-ai-input') as HTMLInputElement | null;
        if (inp) inp.value = 'Summarize Kotlin Multiplatform Architecture';
        playTapSound();
      });
      document.getElementById('summa-p3')?.addEventListener('click', () => {
        const inp = document.getElementById('demo-ai-input') as HTMLInputElement | null;
        if (inp) inp.value = 'Summarize RxJava Reactive Streams';
        playTapSound();
      });
      document.getElementById('demo-ai-btn')?.addEventListener('click', () => {
        const res = document.getElementById('demo-ai-result');
        if (res) {
          res.style.display = 'block';
          playSuccessSound();
          showAndroidToast('AI Summary generated successfully!');
          appendLogcat('I', 'SummaQuestLLM', 'Tokenization & BART inference completed in 42ms');
        }
      });
    }
  }

  bindAppClicks();

  // Bottom Android Navigation Buttons
  document.getElementById('android-btn-home')?.addEventListener('click', () => {
    if (isScreenOn) launchAppInDevice('home');
  });

  document.getElementById('android-btn-back')?.addEventListener('click', () => {
    if (currentAppId && isScreenOn) launchAppInDevice('home');
  });

  document.getElementById('android-btn-recents')?.addEventListener('click', () => {
    if (isScreenOn) {
      showAndroidToast('Recent Apps Overview');
      appendLogcat('D', 'QuickStep', 'OverviewCommandHelper: Toggle Recents');
      playTapSound(550, 0.03);
    }
  });

  // Volume Controls
  function changeVolume(delta: number) {
    if (!isScreenOn) return;
    currentVolume = Math.min(100, Math.max(0, currentVolume + delta));
    playTapSound(400 + currentVolume * 4, 0.02);

    const toast = document.getElementById('vol-toast');
    const fill = document.getElementById('vol-fill');
    const pct = document.getElementById('vol-pct');
    const icon = document.getElementById('vol-icon');

    if (toast && fill && pct && icon) {
      fill.style.transform = `scaleX(${currentVolume / 100})`;
      pct.textContent = `${currentVolume}%`;
      icon.innerHTML = currentVolume === 0 
        ? iconSvg('volume-x', { size: 14 }) 
        : currentVolume < 50 
        ? iconSvg('volume-1', { size: 14 }) 
        : iconSvg('volume-2', { size: 14 });

      toast.classList.add('visible');
      clearTimeout(volumeTimeout);
      volumeTimeout = setTimeout(() => {
        toast.classList.remove('visible');
      }, 1800);
    }
    appendLogcat('D', 'AudioFlinger', `STREAM_MUSIC volume set to ${currentVolume}%`);
  }

  document.getElementById('hw-vol-up')?.addEventListener('click', () => changeVolume(10));
  document.getElementById('hw-vol-down')?.addEventListener('click', () => changeVolume(-10));
}
