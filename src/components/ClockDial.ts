// Dual-Theme Architectural Cairo Watch Dial (Africa/Cairo synced)
import { iconSvg } from '../utils/icons';

export function renderClockDial(): string {
  const dateNum = new Date().getDate();

  return `
    <div class="clock-card-content">
      <div class="standard-watch-frame">
        <div class="standard-watch-face">
          ${Array.from({ length: 12 }, (_, i) => {
            const angle = i * 30;
            const isMajor = i % 3 === 0;
            return `<div class="watch-marker ${isMajor ? 'major' : ''}" style="transform: rotate(${angle}deg) translateY(-58px);"></div>`;
          }).join('')}

          <div class="watch-subdial left-subdial" title="Night / Day">
            ${iconSvg('moon', { size: 11, color: 'var(--ink-muted)' })}
            <span class="subdial-label">CAI</span>
          </div>

          <div class="watch-subdial right-subdial" title="Day of month">
            <div class="date-window-box" id="clock-date-box">${dateNum}</div>
            <span class="subdial-label">DAY</span>
          </div>

          <div class="watch-city-label">CAIRO · EET</div>
          <div class="watch-hand hour-hand" id="watch-hour"></div>
          <div class="watch-hand minute-hand" id="watch-minute"></div>
          <div class="watch-hand second-hand" id="watch-second"></div>
          <div class="watch-center-cap"></div>
        </div>
      </div>

      <div class="clock-digital-pill" aria-label="Cairo Local Digital Time">
        <span class="clock-live-dot" aria-hidden="true"></span>
        <span class="clock-digits" id="clock-digital-readout">12:00:00</span>
        <span class="clock-tz-tag">UTC+3</span>
      </div>
    </div>
  `;
}

export function initClockDial(): void {
  const fmt = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Africa/Cairo',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    day: 'numeric',
    hour12: false,
  });

  function tick() {
    const now = new Date();
    const parts = fmt.formatToParts(now);
    const get = (t: string) => Number(parts.find((p) => p.type === t)?.value || '0');
    const hh = get('hour') % 24;
    const mm = get('minute');
    const ss = get('second');
    const day = get('day');

    const sec = ss + now.getMilliseconds() / 1000;
    const min = mm + sec / 60;
    const hour = (hh % 12) + min / 60;

    const hEl = document.getElementById('watch-hour');
    const mEl = document.getElementById('watch-minute');
    const sEl = document.getElementById('watch-second');
    const dEl = document.getElementById('clock-date-box');
    const digEl = document.getElementById('clock-digital-readout');

    if (hEl) hEl.style.transform = `translateX(-50%) rotate(${hour * 30}deg)`;
    if (mEl) mEl.style.transform = `translateX(-50%) rotate(${min * 6}deg)`;
    if (sEl) sEl.style.transform = `translateX(-50%) rotate(${sec * 6}deg)`;
    if (dEl) dEl.textContent = String(day);
    if (digEl) {
      digEl.textContent = `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`;
    }
    requestAnimationFrame(tick);
  }

  tick();
}
