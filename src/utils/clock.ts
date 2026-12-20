export function initClock(timeEl: HTMLElement | null, dateEl: HTMLElement | null, lockClockEl: HTMLElement | null) {
  function update() {
    const now = new Date();
    
    // Time format: 09:41
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const timeStr = `${hours}:${minutes}`;
    
    // Date format: Mon, Aug 3
    const options: Intl.DateTimeFormatOptions = { weekday: 'short', month: 'short', day: 'numeric' };
    const dateStr = now.toLocaleDateString('en-US', options);

    if (timeEl) timeEl.textContent = timeStr;
    if (lockClockEl) lockClockEl.textContent = timeStr;
    if (dateEl) dateEl.textContent = dateStr;
  }

  update();
  setInterval(update, 1000);
}

export function initBattery(batteryEl: HTMLElement | null) {
  if (!batteryEl) return;
  
  if ('getBattery' in navigator) {
    (navigator as any).getBattery().then((battery: any) => {
      const updateLevel = () => {
        const pct = Math.round(battery.level * 100);
        batteryEl.textContent = `${pct}%`;
      };
      updateLevel();
      battery.addEventListener('levelchange', updateLevel);
    }).catch(() => {
      batteryEl.textContent = '98%';
    });
  } else {
    batteryEl.textContent = '98%';
  }
}
