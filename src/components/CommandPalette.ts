// Command Palette & Developer Terminal (Ctrl+K / Cmd+K)
import { playTapSound, playTerminalBeep, playSuccessSound, toggleSound } from '../utils/audio';
import { toggleTheme } from '../utils/theme';
import { iconSvg } from '../utils/icons';
import {
  openEasterEggModal,
  triggerMatrixRain,
  triggerBarrelRoll,
  unlockEasterEgg,
} from '../utils/easterEggs';

export function renderCommandPalette(): string {
  return `
    <div id="command-palette" class="cmd-palette-overlay" aria-hidden="true" aria-label="Command palette" role="dialog" aria-modal="true" inert>
      <div class="cmd-palette-modal">
        <!-- Header Search Bar -->
        <div class="cmd-search-header">
          <span class="cmd-icon" style="display:inline-flex; align-items:center;">
            ${iconSvg('search', { size: 16, color: 'var(--accent-cyan)' })}
          </span>
          <input 
            type="text" 
            id="cmd-input" 
            class="cmd-input" 
            aria-label="Search commands"
            placeholder="Type a command or search (e.g. 'projects', 'skills', 'adb', 'theme')..." 
            autocomplete="off" 
            spellcheck="false"
          />
          <kbd class="cmd-esc-badge">ESC</kbd>
        </div>

        <!-- Terminal Output Screen (for typed commands) -->
        <div id="cmd-terminal-output" class="cmd-terminal-output" style="display: none;">
          <div class="cmd-terminal-line system">> Developer Console Initialized. Type 'help' for command list.</div>
        </div>

        <!-- Command Suggestions & Nav Options -->
        <div class="cmd-body" id="cmd-suggestions">
          <div class="cmd-group-label">QUICK NAVIGATION</div>
          
          <button type="button" class="cmd-item active" data-action="nav-hero">
            <span class="cmd-item-icon" style="display:inline-flex; align-items:center;">${iconSvg('home', { size: 16 })}</span>
            <div class="cmd-item-info">
              <div class="cmd-item-title">Go to Hero / Top</div>
              <div class="cmd-item-sub">Header & Overview</div>
            </div>
            <kbd class="cmd-kbd">Jump</kbd>
          </button>

          <button type="button" class="cmd-item" data-action="nav-about">
            <span class="cmd-item-icon" style="display:inline-flex; align-items:center;">${iconSvg('user', { size: 16 })}</span>
            <div class="cmd-item-info">
              <div class="cmd-item-title">About Hazem</div>
              <div class="cmd-item-sub">Bento Grid, Education & Stats</div>
            </div>
            <kbd class="cmd-kbd">Jump</kbd>
          </button>

          <button type="button" class="cmd-item" data-action="nav-experience">
            <span class="cmd-item-icon" style="display:inline-flex; align-items:center;">${iconSvg('briefcase', { size: 16 })}</span>
            <div class="cmd-item-info">
              <div class="cmd-item-title">Experience & Education</div>
              <div class="cmd-item-sub">Interactive Timeline</div>
            </div>
            <kbd class="cmd-kbd">Jump</kbd>
          </button>

          <button type="button" class="cmd-item" data-action="nav-projects">
            <span class="cmd-item-icon" style="display:inline-flex; align-items:center;">${iconSvg('layers', { size: 16 })}</span>
            <div class="cmd-item-info">
              <div class="cmd-item-title">Featured Projects</div>
              <div class="cmd-item-sub">Mobile, Desktop AI &amp; 3D Game Projects</div>
            </div>
            <kbd class="cmd-kbd">Jump</kbd>
          </button>

          <button type="button" class="cmd-item" data-action="nav-emulator">
            <span class="cmd-item-icon" style="display:inline-flex; align-items:center;">${iconSvg('smartphone', { size: 16 })}</span>
            <div class="cmd-item-info">
              <div class="cmd-item-title">Interactive Mobile Lab</div>
              <div class="cmd-item-sub">Test live mobile apps directly in device</div>
            </div>
            <kbd class="cmd-kbd">Jump</kbd>
          </button>

          <button type="button" class="cmd-item" data-action="nav-skills">
            <span class="cmd-item-icon" style="display:inline-flex; align-items:center;">${iconSvg('code-2', { size: 16 })}</span>
            <div class="cmd-item-info">
              <div class="cmd-item-title">Skills & Tech Stack</div>
              <div class="cmd-item-sub">Kotlin, C#/.NET, C++, Swift, Flutter, TS</div>
            </div>
            <kbd class="cmd-kbd">Jump</kbd>
          </button>

          <button type="button" class="cmd-item" data-action="nav-contact">
            <span class="cmd-item-icon" style="display:inline-flex; align-items:center;">${iconSvg('mail', { size: 16 })}</span>
            <div class="cmd-item-info">
              <div class="cmd-item-title">Contact & Social Links</div>
              <div class="cmd-item-sub">Email, GitHub, LinkedIn</div>
            </div>
            <kbd class="cmd-kbd">Jump</kbd>
          </button>

          <div class="cmd-group-label">DEVELOPER ACTIONS</div>

          <button type="button" class="cmd-item" data-action="toggle-theme">
            <span class="cmd-item-icon" style="display:inline-flex; align-items:center;">${iconSvg('moon', { size: 16 })}</span>
            <div class="cmd-item-info">
              <div class="cmd-item-title">Toggle Dark / Light Theme</div>
              <div class="cmd-item-sub">Switch UI visual theme</div>
            </div>
            <kbd class="cmd-kbd">Theme</kbd>
          </button>

          <button type="button" class="cmd-item" data-action="toggle-sound">
            <span class="cmd-item-icon" style="display:inline-flex; align-items:center;">${iconSvg('volume-2', { size: 16 })}</span>
            <div class="cmd-item-info">
              <div class="cmd-item-title">Toggle UI Sound Effects</div>
              <div class="cmd-item-sub">Web Audio synthesizer feedback</div>
            </div>
            <kbd class="cmd-kbd">Audio</kbd>
          </button>

          <button type="button" class="cmd-item" data-action="cmd-adb">
            <span class="cmd-item-icon" style="display:inline-flex; align-items:center;">${iconSvg('terminal', { size: 16 })}</span>
            <div class="cmd-item-info">
              <div class="cmd-item-title">adb devices</div>
              <div class="cmd-item-sub">Simulate Android ADB bridge</div>
            </div>
            <kbd class="cmd-kbd">Terminal</kbd>
          </button>

          <button type="button" class="cmd-item" data-action="cmd-hire">
            <span class="cmd-item-icon" style="display:inline-flex; align-items:center;">${iconSvg('sparkles', { size: 16, color: '#FBBF24' })}</span>
            <div class="cmd-item-info">
              <div class="cmd-item-title">sudo hire hazem</div>
              <div class="cmd-item-sub">Trigger celebratory recruitment particle blast!</div>
            </div>
            <kbd class="cmd-kbd">Easter Egg</kbd>
          </button>

          <button type="button" class="cmd-item" data-action="launch-arcade">
            <span class="cmd-item-icon" style="display:inline-flex; align-items:center;">${iconSvg('gamepad-2', { size: 16, color: '#F59E0B' })}</span>
            <div class="cmd-item-info">
              <div class="cmd-item-title">Launch Z-Fighter Arcade (3 Games)</div>
              <div class="cmd-item-sub">Play Nimbus Droid, Dragon Radar Blast &amp; Shenron Snake</div>
            </div>
            <kbd class="cmd-kbd">7★ Game</kbd>
          </button>

          <button type="button" class="cmd-item" data-action="open-secrets">
            <span class="cmd-item-icon" style="display:inline-flex; align-items:center;">${iconSvg('trophy', { size: 16, color: '#34D399' })}</span>
            <div class="cmd-item-info">
              <div class="cmd-item-title">Capsule Corp Dragon Radar (7 Dragon Balls)</div>
              <div class="cmd-item-sub">Track all 7 Dragon Balls &amp; Summon Eternal Dragon Shenron</div>
            </div>
            <kbd class="cmd-kbd">Radar</kbd>
          </button>

          <button type="button" class="cmd-item" data-action="cmd-matrix">
            <span class="cmd-item-icon" style="display:inline-flex; align-items:center;">${iconSvg('zap', { size: 16, color: '#38BDF8' })}</span>
            <div class="cmd-item-info">
              <div class="cmd-item-title">kamehameha</div>
              <div class="cmd-item-sub">Fire a Kamehameha Gradle Wave across the viewport</div>
            </div>
            <kbd class="cmd-kbd">3★ Ki</kbd>
          </button>
        </div>

        <!-- Footer Help -->
        <div class="cmd-footer">
          <div class="cmd-footer-tips">
            <span><kbd>↑</kbd> <kbd>↓</kbd> to navigate</span>
            <span><kbd>↵</kbd> to select</span>
            <span><kbd>ESC</kbd> to close</span>
          </div>
          <div class="cmd-footer-brand">hazem.dev/cli</div>
        </div>
      </div>
    </div>
  `;
}

export function initCommandPaletteEvents(): void {
  const palette = document.getElementById('command-palette');
  const input = document.getElementById('cmd-input') as HTMLInputElement | null;
  const suggestions = document.getElementById('cmd-suggestions');
  const terminalOut = document.getElementById('cmd-terminal-output');

  if (!palette || !input) return;

  let isOpen = false;
  let returnFocus: HTMLElement | null = null;

  function openPalette(trigger?: HTMLElement) {
    isOpen = true;
    returnFocus = trigger ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null);
    palette?.removeAttribute('inert');
    palette?.classList.add('visible');
    palette?.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    input?.focus();
    if (input) input.value = '';
    filterItems('');
    playTapSound(700, 0.05);
  }

  function closePalette() {
    isOpen = false;
    palette?.classList.remove('visible');
    palette?.setAttribute('aria-hidden', 'true');
    palette?.setAttribute('inert', '');
    document.body.classList.remove('modal-open');
    if (terminalOut) terminalOut.style.display = 'none';
    returnFocus?.focus();
    returnFocus = null;
  }

  // Toggle on Ctrl+K or Cmd+K
  document.addEventListener('keydown', (e: KeyboardEvent) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (isOpen) closePalette();
      else openPalette(document.activeElement instanceof HTMLElement ? document.activeElement : undefined);
    }
    if (e.key === 'Escape' && isOpen) {
      closePalette();
    }
    if (e.key === 'Tab' && isOpen) {
      const focusable = Array.from(palette.querySelectorAll<HTMLElement>('input, button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'));
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  // Click outside to close
  palette.addEventListener('click', (e) => {
    if (e.target === palette) closePalette();
  });

  // Filter items or run console commands
  input.addEventListener('input', () => {
    const val = input.value.trim().toLowerCase();
    filterItems(val);
  });

  input.addEventListener('keydown', (e: KeyboardEvent) => {
    if (e.key === 'Enter') {
      const active = suggestions?.querySelector('.cmd-item.active') as HTMLElement | null;
      const val = input.value.trim().toLowerCase();

      if (
        val.startsWith('adb') ||
        val.startsWith('sudo') ||
        val.startsWith('help') ||
        val.startsWith('clear') ||
        val.startsWith('cat') ||
        val === 'kamehameha' ||
        val === 'matrix' ||
        val === 'scouter' ||
        val === '9000' ||
        val === 'flip' ||
        val === 'barrel' ||
        val === 'secrets' ||
        val === 'easter' ||
        val === 'radar' ||
        val === 'shenron' ||
        val === 'play' ||
        val === 'arcade'
      ) {
        handleTerminalCommand(val);
        return;
      }

      if (active) {
        executeAction(active.getAttribute('data-action') || '');
      }
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const items = Array.from(suggestions?.querySelectorAll<HTMLElement>('.cmd-item:not([style*="display: none"])') || []);
      if (items.length === 0) return;

      const currentIdx = items.findIndex(item => item.classList.contains('active'));
      items.forEach(i => i.classList.remove('active'));

      let nextIdx = 0;
      if (e.key === 'ArrowDown') {
        nextIdx = currentIdx < items.length - 1 ? currentIdx + 1 : 0;
      } else {
        nextIdx = currentIdx > 0 ? currentIdx - 1 : items.length - 1;
      }

      items[nextIdx].classList.add('active');
      items[nextIdx].scrollIntoView({ block: 'nearest' });
      playTapSound(500, 0.02);
    }
  });

  function filterItems(query: string) {
    const items = suggestions?.querySelectorAll<HTMLElement>('.cmd-item') || [];
    let firstMatch: HTMLElement | null = null;

    items.forEach(item => {
      const text = item.textContent?.toLowerCase() || '';
      const action = item.getAttribute('data-action') || '';
      if (text.includes(query) || action.includes(query)) {
        item.style.display = 'flex';
        if (!firstMatch) firstMatch = item;
      } else {
        item.style.display = 'none';
      }
      item.classList.remove('active');
    });

    if (firstMatch) {
      (firstMatch as HTMLElement).classList.add('active');
    }
  }

  function handleTerminalCommand(cmd: string) {
    if (!terminalOut) return;
    terminalOut.style.display = 'block';
    playTerminalBeep();

    const line = document.createElement('div');
    line.className = 'cmd-terminal-line';

    if (cmd === 'help') {
      line.innerHTML = `
        <strong>Available Capsule Corp CLI Commands:</strong><br/>
        • <code>play</code> or <code>arcade</code> — launch Z-Fighter Arcade (Nimbus, Ki Radar, Shenron)<br/>
        • <code>radar</code> or <code>secrets</code> — open Bulma's Dragon Radar (7 Dragon Balls)<br/>
        • <code>kamehameha</code> — fire Kamehameha Gradle Wave (3★ Ball)<br/>
        • <code>scouter</code> or <code>9000</code> — scan Mobile Dev Power Level (2★ Ball)<br/>
        • <code>adb devices</code> — check emulator connection status<br/>
        • <code>sudo hire hazem</code> — recruit top-tier Android dev<br/>
        • <code>clear</code> — clear console screen
      `;
    } else if (cmd === 'matrix' || cmd === 'kamehameha') {
      unlockEasterEgg('db_3_star');
      triggerMatrixRain(4000);
      line.innerHTML = `<span style="color:#38BDF8; font-weight:800;">🌊 KA-ME-HA-ME-HAAA!! All Gradle Errors Vaporized (3★ Ball Found)</span>`;
    } else if (cmd === 'flip' || cmd === 'barrel' || cmd === 'scouter' || cmd === '9000') {
      unlockEasterEgg('db_2_star');
      triggerBarrelRoll();
      line.innerHTML = `<span style="color:#10B981; font-weight:800;">💥 SCOUTER READING: KOTLIN &amp; COMPOSE POWER OVER 9,000!! (2★ Ball Found)</span>`;
    } else if (cmd === 'secrets' || cmd === 'easter' || cmd === 'radar' || cmd === 'shenron') {
      closePalette();
      openEasterEggModal();
      return;
    } else if (cmd === 'play' || cmd === 'arcade') {
      closePalette();
      document.getElementById('emulator')?.scrollIntoView({ behavior: 'smooth' });
      window.dispatchEvent(new CustomEvent('launch-emulator-app', { detail: { appId: 'arcade-app' } }));
      return;
    } else if (cmd === 'github' || cmd === 'repos') {
      line.innerHTML = `
        <span style="color:#38BDF8;">$ gh repo list Hazem-0 --limit 12</span><br/>
        • <strong>CareerPilot</strong> (Android · Kotlin · Jetpack Compose · MediaPipe AI · Multi-Module MVI)<br/>
        • <strong>Dukkan</strong> (Android · Kotlin · Jetpack Compose · GraphQL / Apollo · AI Assistant)<br/>
        • <strong>Local-File-Agent</strong> (C# / .NET 10 · WPF · Offline Hybrid RAG &amp; Ollama AI)<br/>
        • <strong>Dooms-Countdown</strong> (Unity 3D · C# · Third-Person Action Game)<br/>
        • <strong>NewsPulse</strong> (Kotlin Multiplatform · CMP · Koin · Ktor · MVI)<br/>
        • <strong>TempSphere</strong> (Android · Kotlin · Jetpack Compose · Room · Retrofit)<br/>
        • <strong>Piatto</strong> (Android · Java · Clean Architecture · TheMealDB · RxJava)<br/>
        • <strong>Sportix</strong> (iOS · Swift · MVP · CoreData · Alamofire)<br/>
        • <strong>WeatherLens</strong> (iOS · SwiftUI · MVVM · Clean Architecture)<br/>
        • <strong>SummaQuest</strong> (Flutter · AI Document Summarization · Grad Project: Excellent)<br/>
        • <strong>Nile-e-Commerce-</strong> (Flutter · Firebase · Cart &amp; Auth)<br/>
        • <strong>CognoRise-Infotech</strong> (Flutter Mobile Utilities Suite)<br/>
        <a href="https://github.com/Hazem-0" target="_blank" style="color:#34D399; font-weight:800; margin-top:4px; display:inline-block;">Visit https://github.com/Hazem-0 (21 Public Repos) ↗</a>
      `;
    } else if (cmd.includes('adb')) {
      line.innerHTML = `
        <span style="color:#38BDF8;">$ adb devices</span><br/>
        List of devices attached:<br/>
        <span style="color:#34A853;">emulator-5554    device (hazem_pixel6_api34 - Android 14.0)</span><br/>
        Status: ONLINE · Latency: 1ms
      `;
    } else if (cmd.includes('sudo hire') || cmd.includes('hire')) {
      playSuccessSound();
      line.innerHTML = `
        <span style="color:#34A853; font-weight:900;">[SUCCESS] Offer Extended to Hazem Abdelraouf!</span><br/>
        Role: Software Engineer (Mobile, Desktop &amp; AI Systems) · Status: High Impact Guarantee!
      `;
      triggerConfetti();
    } else if (cmd === 'clear') {
      terminalOut.innerHTML = '';
      return;
    } else {
      line.innerHTML = `<span style="color:#EF4444;">Command not recognized: '${cmd}'. Type 'help' for options.</span>`;
    }

    terminalOut.appendChild(line);
    terminalOut.scrollTop = terminalOut.scrollHeight;
    if (input) input.value = '';
  }

  function executeAction(action: string) {
    closePalette();
    playTapSound(800, 0.05);

    if (action.startsWith('nav-')) {
      const targetId = action.replace('nav-', '');
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    } else if (action === 'toggle-theme') {
      toggleTheme();
    } else if (action === 'toggle-sound') {
      toggleSound();
    } else if (action === 'cmd-adb') {
      openPalette();
      if (input) input.value = 'adb devices';
      handleTerminalCommand('adb devices');
    } else if (action === 'cmd-hire') {
      openPalette();
      if (input) input.value = 'sudo hire hazem';
      handleTerminalCommand('sudo hire hazem');
    } else if (action === 'launch-arcade') {
      document.getElementById('emulator')?.scrollIntoView({ behavior: 'smooth' });
      window.dispatchEvent(new CustomEvent('launch-emulator-app', { detail: { appId: 'arcade-app' } }));
    } else if (action === 'open-secrets') {
      openEasterEggModal();
    } else if (action === 'cmd-matrix') {
      unlockEasterEgg('secret_word');
      triggerMatrixRain(6500);
    }
  }

  // Click handler for suggestion items
  suggestions?.addEventListener('click', (e) => {
    const item = (e.target as HTMLElement).closest('.cmd-item') as HTMLElement | null;
    if (item) {
      executeAction(item.getAttribute('data-action') || '');
    }
  });

  // Global trigger buttons
  document.querySelectorAll('[data-cmd-trigger]').forEach(btn => {
    btn.addEventListener('click', () => openPalette(btn as HTMLElement));
  });
}

function triggerConfetti(): void {
  for (let i = 0; i < 40; i++) {
    const p = document.createElement('div');
    p.className = 'click-spark-particle';
    const x = window.innerWidth / 2;
    const y = window.innerHeight / 2;
    const angle = Math.random() * Math.PI * 2;
    const dist = 100 + Math.random() * 200;
    const tx = Math.cos(angle) * dist;
    const ty = Math.sin(angle) * dist;
    const hue = Math.floor(Math.random() * 360);

    p.style.cssText = `
      position: fixed;
      left: ${x}px;
      top: ${y}px;
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: hsl(${hue}, 100%, 60%);
      pointer-events: none;
      z-index: 10000;
      transition: transform 0.8s cubic-bezier(0.1, 0.8, 0.3, 1), opacity 0.8s;
    `;

    document.body.appendChild(p);
    requestAnimationFrame(() => {
      p.style.transform = `translate(${tx}px, ${ty}px) scale(0)`;
      p.style.opacity = '0';
    });
    setTimeout(() => p.remove(), 900);
  }
}
