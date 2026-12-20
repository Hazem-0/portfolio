import { iconSvg } from '../utils/icons';

// Misc / Visitor Wall Interactive Sticker Canvas Component
export function renderMiscVisitorWall(): string {
  const stickers = [
    { id: 's1', top: '10%', left: '8%', rotate: '-5deg', content: `<div style="font-size: 2.5rem; font-weight:900; color:var(--text-primary);">س</div>` },
    { id: 's2', top: '8%', left: '20%', rotate: '3deg', content: `<div style="background: #FFF; color:#111; padding: 6px 12px; border-radius: 12px; border: 2px solid #333; font-weight: 800; font-size: 1.1rem; display:inline-flex; align-items:center; gap:5px;">${iconSvg('flower-2', { size: 16, color: '#E11D48' })} Hu Tao</div>` },
    { id: 's3', top: '12%', left: '30%', rotate: '-8deg', content: `<div style="background: #111; color: #FFF; padding: 8px 14px; border-radius: 8px; font-weight: 800; font-size: 1.05rem; border: 2px solid #FFF; display:inline-flex; align-items:center; gap:5px;">${iconSvg('sword', { size: 16, color: '#FFF' })} Ichigo</div>` },
    { id: 's4', top: '8%', left: '46%', rotate: '4deg', content: `<div style="background:rgba(56,189,248,0.2); padding:10px; border-radius:50%; border:2px solid #38BDF8; display:inline-flex; align-items:center; justify-content:center;">${iconSvg('feather', { size: 24, color: '#38BDF8' })}</div>` },
    { id: 's5', top: '12%', left: '56%', rotate: '12deg', content: `<div style="background: #FFF; padding: 6px 14px; border-radius: 20px; font-weight: 800; border: 2px solid #EC4899; color: #EC4899; display:inline-flex; align-items:center; gap:5px;">${iconSvg('shield', { size: 15, color: '#EC4899' })} Spider-Gwen</div>` },
    { id: 's6', top: '10%', left: '74%', rotate: '-6deg', content: `<div style="background: #FEF3C7; padding: 8px 12px; border-radius: 10px; font-weight: 800; color: #92400E; border: 2px solid #F59E0B; display:inline-flex; align-items:center; gap:5px;">${iconSvg('crosshair', { size: 15, color: '#D97706' })} Stickman</div>` },
    
    { id: 's7', top: '42%', left: '18%', rotate: '4deg', content: `<div style="background: #000; color: #FFF; padding: 8px 14px; border-radius: 12px; font-weight: 800; display:inline-flex; align-items:center; gap:5px;">${iconSvg('sword', { size: 15, color: '#EF4444' })} Itachi</div>` },
    { id: 's8', top: '45%', left: '44%', rotate: '-3deg', content: `<div style="background: #ECFDF5; padding: 8px 12px; border-radius: 12px; font-weight: 800; color: #065F46; border: 2px solid #10B981; display:inline-flex; align-items:center; gap:5px;">${iconSvg('crosshair', { size: 15, color: '#10B981' })} Maki</div>` },
    { id: 's9', top: '48%', left: '58%', rotate: '6deg', content: `<div style="background:#991B1B; color:#FFF; padding:8px 14px; border-radius:12px; font-weight:800; display:inline-flex; align-items:center; gap:5px;">${iconSvg('heart', { size: 15, color: '#FCA5A5' })} Mikasa</div>` },
    { id: 's10', top: '44%', left: '70%', rotate: '-4deg', content: `<div style="background: #FFF; color:#111; padding: 8px 12px; border-radius: 10px; font-weight: 800; border: 2px solid #111; display:inline-flex; align-items:center; gap:5px;">${iconSvg('sparkle', { size: 15, color: '#F59E0B' })} Sawako</div>` },

    { id: 's11', top: '68%', left: '16%', rotate: '-7deg', content: `<div style="background: #FFF; color:#111; padding: 10px 16px; border-radius: 12px; font-weight: 800; border: 2px solid #000; display:inline-flex; align-items:center; gap:5px;">${iconSvg('zap', { size: 16, color: '#EAB308' })} Kurapika</div>` },
    { id: 's12', top: '70%', left: '33%', rotate: '5deg', content: `<div style="background: #10B981; color: #FFF; padding: 8px 14px; border-radius: 16px; font-weight: 900; font-size: 1.1rem; display:inline-flex; align-items:center; gap:6px;">${iconSvg('bot', { size: 18, color: '#FFF' })} Android</div>` },
    { id: 's13', top: '66%', left: '48%', rotate: '-2deg', content: `<div style="background: #EFF6FF; padding: 8px 14px; border-radius: 12px; font-weight: 800; color: #1E40AF; border: 2px solid #3B82F6; display:inline-flex; align-items:center; gap:5px;">${iconSvg('award', { size: 15, color: '#3B82F6' })} Mikey</div>` },
    { id: 's14', top: '68%', left: '62%', rotate: '8deg', content: `<div style="background: #FFF; color:#111; padding: 8px 14px; border-radius: 12px; font-weight: 800; border: 2px solid #333; display:inline-flex; align-items:center; gap:5px;">${iconSvg('sword', { size: 15, color: '#333' })} Yuta</div>` }
  ];

  return `
    <section id="misc" class="section-wrapper container">
      <div class="section-header">
        <h2 class="section-title">Misc</h2>
      </div>

      <div class="misc-canvas-box" id="misc-canvas">
        <!-- Speech Bubble Example -->
        <div class="sticker-speech-bubble" style="top: 48%; left: 32%;">
          痛みを知らぬ者に、 fortress の平和は分からん
        </div>

        ${stickers.map(s => `
          <div class="sticker-item" id="${s.id}" style="top: ${s.top}; left: ${s.left}; transform: rotate(${s.rotate});">
            ${s.content}
          </div>
        `).join('')}

        <!-- Bottom Action Pill -->
        <button class="misc-canvas-action-pill" id="open-visitor-modal-btn">
          <span style="display:inline-flex; align-items:center;">${iconSvg('pen-tool', { size: 14 })}</span> wanna leave your mark? <span class="accent-text" style="display:inline-flex; align-items:center; gap:4px;">pin something on the visitor wall ${iconSvg('arrow-right', { size: 12 })}</span>
        </button>
      </div>

      <!-- Visitor Wall Pin Modal Popup -->
      <div class="visitor-modal-overlay" id="visitor-modal">
        <div class="visitor-modal-card">
          <h3 class="visitor-modal-title" style="display:flex; align-items:center; gap:6px;">
            Pin Something on the Visitor Wall ${iconSvg('pin', { size: 18, color: '#E11D48' })}
          </h3>
          <p class="visitor-modal-subtitle">Leave a quick note, greeting, or sticker for Hazem!</p>

          <form id="visitor-wall-form">
            <div class="visitor-input-group">
              <label for="v-name">Your Name / Handle</label>
              <input type="text" id="v-name" placeholder="e.g. Alex" required />
            </div>

            <div class="visitor-input-group">
              <label for="v-note">Message / Sticker text</label>
              <textarea id="v-note" rows="3" placeholder="e.g. Awesome portfolio design and engineering craft!" required></textarea>
            </div>

            <div class="visitor-modal-actions">
              <button type="button" class="btn-cancel" id="close-visitor-modal-btn">Cancel</button>
              <button type="submit" class="btn-pin">Pin to Wall</button>
            </div>
          </form>
        </div>
      </div>
    </section>
  `;
}

export function initMiscVisitorWallEvents(): void {
  const modal = document.getElementById('visitor-modal');
  const openBtn = document.getElementById('open-visitor-modal-btn');
  const closeBtn = document.getElementById('close-visitor-modal-btn');
  const form = document.getElementById('visitor-wall-form');
  const canvas = document.getElementById('misc-canvas');

  openBtn?.addEventListener('click', () => modal?.classList.add('active'));
  closeBtn?.addEventListener('click', () => modal?.classList.remove('active'));

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameInput = document.getElementById('v-name') as HTMLInputElement;
    const noteInput = document.getElementById('v-note') as HTMLInputElement;

    if (nameInput && noteInput && canvas) {
      const newSticker = document.createElement('div');
      newSticker.className = 'sticker-item';
      newSticker.style.top = `${20 + Math.random() * 50}%`;
      newSticker.style.left = `${20 + Math.random() * 50}%`;
      newSticker.style.transform = `rotate(${(Math.random() - 0.5) * 20}deg)`;
      newSticker.innerHTML = `
        <div style="background: #FFF; color: #111; padding: 10px 14px; border-radius: 14px; border: 2px solid #E63956; font-weight: 800; font-size: 0.85rem; box-shadow: 0 4px 12px rgba(230, 57, 86, 0.2);">
          <strong>${nameInput.value}:</strong> ${noteInput.value}
        </div>
      `;
      canvas.appendChild(newSticker);
      makeStickerDraggable(newSticker);

      nameInput.value = '';
      noteInput.value = '';
      modal?.classList.remove('active');
    }
  });

  // Make all stickers draggable
  const stickerItems = document.querySelectorAll('.sticker-item');
  stickerItems.forEach((st) => makeStickerDraggable(st as HTMLElement));
}

function makeStickerDraggable(el: HTMLElement) {
  let isDragging = false;
  let startX = 0, startY = 0, initialLeft = 0, initialTop = 0;

  el.addEventListener('mousedown', (e) => {
    isDragging = true;
    startX = e.clientX;
    startY = e.clientY;
    initialLeft = el.offsetLeft;
    initialTop = el.offsetTop;
    el.style.zIndex = '100';
  });

  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    el.style.left = `${initialLeft + dx}px`;
    el.style.top = `${initialTop + dy}px`;
  });

  window.addEventListener('mouseup', () => {
    if (isDragging) {
      isDragging = false;
      el.style.zIndex = '20';
    }
  });
}
