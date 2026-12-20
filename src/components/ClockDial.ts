import { iconSvg } from '../utils/icons';

// Standard Flow Luxury Watch Dial Component + Live Digital Readout
export function renderClockDial(): string {
  const dateNum = new Date().getDate();

  return `
    <div class="clock-card-content">
      <div class="standard-watch-frame">
        <div class="standard-watch-face">
          <!-- 12 Markers -->
          ${Array.from({ length: 12 }, (_, i) => {
            const angle = i * 30;
            const isMajor = i % 3 === 0;
            return `<div class="watch-marker ${isMajor ? 'major' : ''}" style="transform: rotate(${angle}deg) translateY(-74px); opacity: ${isMajor ? '1' : '0.45'};"></div>`;
          }).join('')}

          <!-- Moonphase Subdial -->
          <div class="watch-subdial left-subdial" title="Moonphase">
            <div class="moonphase-icon" style="display:flex; align-items:center; justify-content:center;">
              ${iconSvg('moon', { size: 13, color: '#93C5FD' })}
            </div>
            <span class="subdial-label">MOON</span>
          </div>

          <!-- Date Window -->
          <div class="watch-subdial right-subdial" title="Date">
            <div class="date-window-box" id="clock-date-box">${dateNum}</div>
            <span class="subdial-label">DATE</span>
          </div>

          <!-- City Label -->
          <div class="watch-city-label">CAIRO · EET</div>

          <!-- Hands -->
          <div class="watch-hand hour-hand" id="watch-hour"></div>
          <div class="watch-hand minute-hand" id="watch-minute"></div>
          <div class="watch-hand second-hand" id="watch-second"></div>

          <!-- Center Cap -->
          <div class="watch-center-cap"></div>
        </div>
      </div>

      <div class="clock-digital-pill" aria-label="Cairo Local Digital Time">
        <span class="clock-live-dot"></span>
        <span class="clock-digits" id="clock-digital-readout">12:00:00</span>
        <span class="clock-tz-tag">UTC+3</span>
      </div>
    </div>
  `;
}

export function initClockDial(): void {
  function tick() {
    const now = new Date();
    const sec = now.getSeconds() + now.getMilliseconds() / 1000;
    const min = now.getMinutes() + sec / 60;
    const hour = (now.getHours() % 12) + min / 60;

    const secDeg = sec * 6;
    const minDeg = min * 6;
    const hourDeg = hour * 30;

    const hEl = document.getElementById('watch-hour');
    const mEl = document.getElementById('watch-minute');
    const sEl = document.getElementById('watch-second');
    const dEl = document.getElementById('clock-date-box');
    const digEl = document.getElementById('clock-digital-readout');

    if (hEl) hEl.style.transform = `translateX(-50%) rotate(${hourDeg}deg)`;
    if (mEl) mEl.style.transform = `translateX(-50%) rotate(${minDeg}deg)`;
    if (sEl) sEl.style.transform = `translateX(-50%) rotate(${secDeg}deg)`;
    if (dEl) dEl.textContent = `${now.getDate()}`;
    if (digEl) {
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      const ss = String(now.getSeconds()).padStart(2, '0');
      digEl.textContent = `${hh}:${mm}:${ss}`;
    }

    requestAnimationFrame(tick);
  }

  tick();
}
