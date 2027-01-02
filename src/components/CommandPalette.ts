// Command Palette & Developer Console (Ctrl+K / Cmd+K) — Apple Studio Edition
import { playTapSound, playTerminalBeep, playSuccessSound, toggleSound } from '../utils/audio';
import { iconSvg } from '../utils/icons';
import { pauseSmoothScroll, resumeSmoothScroll, scrollToTarget } from '../utils/animations';
import { triggerMatrixRain, unlockEasterEgg } from '../utils/easterEggs';
import realGithubData from '../data/githubData.json';
import profile from '../content/profile.json';

export function renderCommandPalette(): string {
  return `
    <div id="command-palette" class="cmd-palette-overlay" aria-hidden="true" aria-label="Command palette" role="dialog" aria-modal="true" inert>
      <div class="cmd-palette-modal">
        <div class="cmd-search-header">
          <span class="cmd-icon" style="display:inline-flex; align-items:center;">
            ${iconSvg('search', { size: 16, color: 'var(--apple-blue-dark)' })}
          </span>
          <input
            type="text"
            id="cmd-input"
            class="cmd-input"
            aria-label="Search commands"
            placeholder="Jump to a section or type a command (e.g. 'work', 'skills', 'cv', 'help')..."
            autocomplete="off"
            spellcheck="false"
          />
          <kbd class="cmd-esc-badge">ESC</kbd>
        </div>

        <div id="cmd-terminal-output" class="cmd-terminal-output" style="display: none;">
          <div class="cmd-terminal-line system">&gt; Console ready. Type 'help' for commands.</div>
        </div>

        <div class="cmd-body" id="cmd-suggestions" data-lenis-prevent>
          <div class="cmd-group-label">Chapters</div>

          <button type="button" class="cmd-item active" data-action="nav-hero">
            <span class="cmd-item-icon">${iconSvg('home', { size: 16 })}</span>
            <div class="cmd-item-info">
              <div class="cmd-item-title">Overview</div>
              <div class="cmd-item-sub">Hero &amp; 3D Showcase</div>
            </div>
            <kbd class="cmd-kbd">Jump</kbd>
          </button>

          <button type="button" class="cmd-item" data-action="nav-work-stack">
            <span class="cmd-item-icon">${iconSvg('layers', { size: 16 })}</span>
            <div class="cmd-item-info">
              <div class="cmd-item-title">Selected Work</div>
              <div class="cmd-item-sub">CareerPilot, Local File Agent &amp; Doom’s Countdown</div>
            </div>
            <kbd class="cmd-kbd">Jump</kbd>
          </button>

          <button type="button" class="cmd-item" data-action="nav-projects-gallery">
            <span class="cmd-item-icon">${iconSvg('sparkles', { size: 16 })}</span>
            <div class="cmd-item-info">
              <div class="cmd-item-title">More Shipped Work</div>
              <div class="cmd-item-sub">Filterable archive of mobile, desktop &amp; AI apps</div>
            </div>
            <kbd class="cmd-kbd">Jump</kbd>
          </button>

          <button type="button" class="cmd-item" data-action="nav-skills">
            <span class="cmd-item-icon">${iconSvg('code-2', { size: 16 })}</span>
            <div class="cmd-item-info">
              <div class="cmd-item-title">Skills &amp; Stack</div>
              <div class="cmd-item-sub">Kotlin, C#/.NET, SwiftUI, Flutter, AI &amp; Tooling</div>
            </div>
            <kbd class="cmd-kbd">Jump</kbd>
          </button>

          <button type="button" class="cmd-item" data-action="nav-experience">
            <span class="cmd-item-icon">${iconSvg('briefcase', { size: 16 })}</span>
            <div class="cmd-item-info">
              <div class="cmd-item-title">Background</div>
              <div class="cmd-item-sub">Experience, Training &amp; Education</div>
            </div>
            <kbd class="cmd-kbd">Jump</kbd>
          </button>

          <button type="button" class="cmd-item" data-action="nav-contributions">
            <span class="cmd-item-icon">${iconSvg('terminal', { size: 16 })}</span>
            <div class="cmd-item-info">
              <div class="cmd-item-title">GitHub Activity</div>
              <div class="cmd-item-sub">${realGithubData.totalContributionsLastYear.toLocaleString()} contributions &amp; repositories</div>
            </div>
            <kbd class="cmd-kbd">Jump</kbd>
          </button>

          <button type="button" class="cmd-item" data-action="nav-contact">
            <span class="cmd-item-icon">${iconSvg('mail', { size: 16 })}</span>
            <div class="cmd-item-info">
              <div class="cmd-item-title">Contact</div>
              <div class="cmd-item-sub">Direct email, phone, live Cairo time &amp; inquiry form</div>
            </div>
            <kbd class="cmd-kbd">Jump</kbd>
          </button>

          <div class="cmd-group-label">Actions</div>

          <button type="button" class="cmd-item" data-action="copy-phone">
            <span class="cmd-item-icon">${iconSvg('phone', { size: 16 })}</span>
            <div class="cmd-item-info">
              <div class="cmd-item-title">Copy Phone Number</div>
              <div class="cmd-item-sub">${profile.phone}</div>
            </div>
            <kbd class="cmd-kbd">Copy</kbd>
          </button>

          <button type="button" class="cmd-item" data-action="download-cv">
            <span class="cmd-item-icon">${iconSvg('download', { size: 16 })}</span>
            <div class="cmd-item-info">
              <div class="cmd-item-title">Download CV</div>
              <div class="cmd-item-sub">Hazem Abdelraouf — Resume PDF</div>
            </div>
            <kbd class="cmd-kbd">PDF</kbd>
          </button>

          <button type="button" class="cmd-item" data-action="open-github">
            <span class="cmd-item-icon">${iconSvg('external-link', { size: 16 })}</span>
            <div class="cmd-item-info">
              <div class="cmd-item-title">Open GitHub</div>
              <div class="cmd-item-sub">github.com/Hazem-0</div>
            </div>
            <kbd class="cmd-kbd">Link</kbd>
          </button>

          <button type="button" class="cmd-item" data-action="open-linkedin">
            <span class="cmd-item-icon">${iconSvg('external-link', { size: 16 })}</span>
            <div class="cmd-item-info">
              <div class="cmd-item-title">Open LinkedIn</div>
              <div class="cmd-item-sub">linkedin.com/in/hazem-abdelraouf</div>
            </div>
            <kbd class="cmd-kbd">Link</kbd>
          </button>

          <button type="button" class="cmd-item" data-action="toggle-sound">
            <span class="cmd-item-icon">${iconSvg('volume-2', { size: 16 })}</span>
            <div class="cmd-item-info">
              <div class="cmd-item-title">Toggle UI Sound Effects</div>
              <div class="cmd-item-sub">Web Audio subtle tap feedback</div>
            </div>
            <kbd class="cmd-kbd">Audio</kbd>
          </button>

          <button type="button" class="cmd-item" data-action="cmd-hire">
            <span class="cmd-item-icon">${iconSvg('sparkles', { size: 16, color: 'var(--apple-blue-dark)' })}</span>
            <div class="cmd-item-info">
              <div class="cmd-item-title">sudo hire hazem</div>
              <div class="cmd-item-sub">Celebrate good hiring decisions</div>
            </div>
            <kbd class="cmd-kbd">CLI</kbd>
          </button>
        </div>

        <div class="cmd-footer">
          <div class="cmd-footer-tips">
            <span><kbd>↑</kbd> <kbd>↓</kbd> navigate</span>
            <span><kbd>↵</kbd> select</span>
            <span><kbd>ESC</kbd> close</span>
          </div>
          <div class="cmd-footer-brand">Hazem.dev</div>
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
    pauseSmoothScroll();
    input?.focus();
    if (input) input.value = '';
    filterItems('');
    playTapSound(700, 0.04);
  }

  function closePalette() {
    isOpen = false;
    palette?.classList.remove('visible');
    palette?.setAttribute('aria-hidden', 'true');
    palette?.setAttribute('inert', '');
    document.body.classList.remove('modal-open');
    resumeSmoothScroll();
    if (terminalOut) terminalOut.style.display = 'none';
    returnFocus?.focus();
    returnFocus = null;
  }

  document.addEventListener('keydown', (e: KeyboardEvent) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (isOpen) closePalette();
      else openPalette(document.activeElement instanceof HTMLElement ? document.activeElement : undefined);
    }
    if (e.key === 'Escape' && isOpen) closePalette();
    if (e.key === 'Tab' && isOpen) {
      const focusable = Array.from(
        palette.querySelectorAll<HTMLElement>('input, button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])')
      );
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

  palette.addEventListener('click', (e) => {
    if (e.target === palette) closePalette();
  });

  input.addEventListener('input', () => {
    filterItems(input.value.trim().toLowerCase());
  });

  input.addEventListener('keydown', (e: KeyboardEvent) => {
    if (e.key === 'Enter') {
      const active = suggestions?.querySelector('.cmd-item.active') as HTMLElement | null;
      const val = input.value.trim().toLowerCase();

      if (
        val.startsWith('sudo') ||
        val.startsWith('help') ||
        val.startsWith('clear') ||
        val.startsWith('github') ||
        val === 'repos' ||
        val === 'kamehameha' ||
        val === 'matrix'
      ) {
        handleTerminalCommand(val);
        return;
      }

      if (active) executeAction(active.getAttribute('data-action') || '');
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const items = Array.from(suggestions?.querySelectorAll<HTMLElement>('.cmd-item:not([style*="display: none"])') || []);
      if (items.length === 0) return;

      const currentIdx = items.findIndex((item) => item.classList.contains('active'));
      items.forEach((i) => i.classList.remove('active'));
      const nextIdx = e.key === 'ArrowDown'
        ? (currentIdx < items.length - 1 ? currentIdx + 1 : 0)
        : (currentIdx > 0 ? currentIdx - 1 : items.length - 1);

      items[nextIdx].classList.add('active');
      items[nextIdx].scrollIntoView({ block: 'nearest' });
      playTapSound(500, 0.02);
    }
  });

  function filterItems(query: string) {
    const items = suggestions?.querySelectorAll<HTMLElement>('.cmd-item') || [];
    let firstMatch: HTMLElement | null = null;

    items.forEach((item) => {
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

    if (firstMatch) (firstMatch as HTMLElement).classList.add('active');
  }

  function handleTerminalCommand(cmd: string) {
    if (!terminalOut) return;
    terminalOut.style.display = 'block';
    playTerminalBeep();

    const line = document.createElement('div');
    line.className = 'cmd-terminal-line';

    if (cmd === 'help') {
      line.innerHTML = `
        <strong>Commands:</strong><br/>
        • <code>github</code> / <code>repos</code> — key shipped repositories<br/>
        • <code>sudo hire hazem</code> — trigger confetti<br/>
        • <code>kamehameha</code> — subtle code rain<br/>
        • <code>clear</code> — clear console
      `;
    } else if (cmd === 'matrix' || cmd === 'kamehameha') {
      unlockEasterEgg('db_3_star');
      triggerMatrixRain(4000);
      line.innerHTML = `<span style="color:var(--apple-blue-dark); font-weight:600;">Build green. All Gradle errors cleared.</span>`;
    } else if (cmd === 'github' || cmd === 'repos') {
      line.innerHTML = `
        <span style="color:var(--apple-blue-dark);">$ gh repo list Hazem-0</span><br/>
        • <strong>CareerPilot</strong> — Android · Kotlin · Compose · MediaPipe AI<br/>
        • <strong>Local-File-Agent</strong> — C# / .NET 10 · WPF · Offline Hybrid RAG<br/>
        • <strong>Dooms-Countdown</strong> — Unity 3D · C#<br/>
        • <strong>Dukkan</strong> — Android · GraphQL / Apollo · AI<br/>
        • <strong>SummaQuest</strong> — Flutter · AI Document Summarization (Excellent)<br/>
        <a href="https://github.com/Hazem-0" target="_blank" rel="noopener" style="color:var(--apple-blue-dark);">github.com/Hazem-0 ↗</a>
      `;
    } else if (cmd.includes('sudo hire') || cmd.includes('hire')) {
      playSuccessSound();
      line.innerHTML = `
        <span style="color:var(--live-green); font-weight:600;">[OK] Offer drafted for Hazem Abdelraouf.</span><br/>
        Software Engineer — Mobile, Desktop &amp; AI Systems.
      `;
      triggerConfetti();
    } else if (cmd === 'clear') {
      terminalOut.innerHTML = '';
      return;
    } else {
      line.innerHTML = `<span style="color:#FF453A;">Command not recognized: '${cmd}'. Type 'help'.</span>`;
    }

    terminalOut.appendChild(line);
    terminalOut.scrollTop = terminalOut.scrollHeight;
    if (input) input.value = '';
  }

  function executeAction(action: string) {
    closePalette();
    playTapSound(760, 0.04);

    if (action.startsWith('nav-')) {
      const targetId = action.replace('nav-', '');
      scrollToTarget(`#${targetId}`, targetId === 'hero' ? 0 : -48);
    } else if (action === 'copy-phone') {
      navigator.clipboard.writeText(profile.phone).catch(() => {});
    } else if (action === 'download-cv') {
      const a = document.createElement('a');
      a.href = '/cv.pdf';
      a.download = '';
      a.click();
    } else if (action === 'open-github') {
      window.open('https://github.com/Hazem-0', '_blank', 'noopener');
    } else if (action === 'open-linkedin') {
      window.open('https://linkedin.com/in/hazem-abdelraouf', '_blank', 'noopener');
    } else if (action === 'toggle-sound') {
      toggleSound();
    } else if (action === 'cmd-hire') {
      openPalette();
      if (input) input.value = 'sudo hire hazem';
      handleTerminalCommand('sudo hire hazem');
    }
  }

  suggestions?.addEventListener('click', (e) => {
    const item = (e.target as HTMLElement).closest('.cmd-item') as HTMLElement | null;
    if (item) executeAction(item.getAttribute('data-action') || '');
  });

  document.querySelectorAll('[data-cmd-trigger]').forEach((btn) => {
    btn.addEventListener('click', () => openPalette(btn as HTMLElement));
  });
}

function triggerConfetti(): void {
  const colors = ['#0071E3', '#2997FF', '#F5F5F7', '#30D158', '#86868B'];
  for (let i = 0; i < 36; i++) {
    const p = document.createElement('div');
    const x = window.innerWidth / 2;
    const y = window.innerHeight / 2;
    const angle = Math.random() * Math.PI * 2;
    const dist = 100 + Math.random() * 200;
    const tx = Math.cos(angle) * dist;
    const ty = Math.sin(angle) * dist;
    const color = colors[i % colors.length];

    p.style.cssText = `
      position: fixed;
      left: ${x}px;
      top: ${y}px;
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: ${color};
      pointer-events: none;
      z-index: 10000;
      transition: transform 0.8s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.8s;
    `;

    document.body.appendChild(p);
    requestAnimationFrame(() => {
      p.style.transform = `translate(${tx}px, ${ty}px) scale(0)`;
      p.style.opacity = '0';
    });
    setTimeout(() => p.remove(), 900);
  }
}
