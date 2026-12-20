import projectsData from '../content/projects.json';
import { playTapSound } from '../utils/audio';
import { iconSvg, getProjectAppIcon } from '../utils/icons';

const EMULATOR_APP_IDS = new Set(['newspulse', 'tempsphere', 'piatto', 'summaquest', 'nile', 'weatherlens']);

let projectModalReturnFocus: HTMLElement | null = null;

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>(
    'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
  )).filter(element => !element.hasAttribute('hidden'));
}

function stopGalleryVideo(): void {
  const video = document.getElementById('modal-gallery-video') as HTMLVideoElement | null;
  if (!video) return;
  video.pause();
  try {
    video.currentTime = 0;
  } catch {
    // ignore if metadata not yet loaded
  }
}

export function renderProjectModal(): string {
  return `
    <div id="project-modal" class="project-modal-overlay" aria-hidden="true" aria-labelledby="modal-title" role="dialog" aria-modal="true" inert>
      <div class="project-modal-card spotlight-card">
        <div class="spotlight-overlay"></div>

        <!-- Modal Header -->
        <div class="modal-header">
          <div class="modal-title-group">
            <div class="modal-icon-badge" id="modal-icon-badge" style="display:flex; align-items:center; justify-content:center; width:40px; height:40px; border-radius:11px; background:var(--bg-surface-subtle); border:1px solid var(--border-light);">
              ${iconSvg('sparkles', { size: 20, color: 'var(--accent-blue)' })}
            </div>
            <div>
              <h2 class="modal-title" id="modal-title">Project Name</h2>
              <span class="modal-category" id="modal-category">Category</span>
            </div>
          </div>
          <button class="modal-close-btn" id="modal-close-btn" title="Close Modal" aria-label="Close modal" style="display:flex; align-items:center; justify-content:center;">
            ${iconSvg('x', { size: 18 })}
          </button>
        </div>

        <!-- Modal Body: Overview & Specs -->
        <div class="modal-body">
          <div class="modal-tab-page active" id="tab-page-overview">
            <div class="modal-gallery" id="modal-gallery-section" hidden>
              <div class="modal-gallery-stage">
                <img id="modal-gallery-main" class="modal-gallery-img" src="" alt="" />
                <video id="modal-gallery-video" class="modal-gallery-video" controls playsinline preload="metadata" hidden></video>
                <button type="button" id="modal-video-back-btn" class="modal-video-back-btn" hidden>
                  ${iconSvg('arrow-left', { size: 13 })} Screenshots
                </button>
                <div class="modal-gallery-bar" id="modal-gallery-bar">
                  <span id="modal-gallery-caption" class="modal-gallery-caption"></span>
                  <button type="button" id="modal-video-toggle" class="modal-video-pill" hidden>
                    ${iconSvg('play', { size: 12 })} Watch Gameplay
                  </button>
                </div>
              </div>
              <div class="modal-gallery-thumbs" id="modal-gallery-thumbs" role="group" aria-label="Project screenshots"></div>
            </div>

            <p class="modal-desc-full" id="modal-desc">Detailed description goes here...</p>

            <div class="modal-specs-grid">
              <div class="spec-box">
                <span class="spec-label">Target Platform</span>
                <span class="spec-value" id="modal-platform">Android &amp; iOS</span>
              </div>
              <div class="spec-box">
                <span class="spec-label">Primary Language</span>
                <span class="spec-value" id="modal-language">Kotlin 2.0</span>
              </div>
              <div class="spec-box">
                <span class="spec-label">UI / Engine</span>
                <span class="spec-value" id="modal-uiframework">Jetpack Compose</span>
              </div>
              <div class="spec-box">
                <span class="spec-label">Architecture</span>
                <span class="spec-value" id="modal-arch">Clean Architecture + MVVM/MVI</span>
              </div>
            </div>

            <div class="modal-tags-container" id="modal-tags">
              <!-- Tags injected dynamically -->
            </div>
          </div>
        </div>

        <!-- Modal Footer Actions -->
        <div class="modal-footer">
          <button class="modal-action-btn launch" id="modal-launch-emulator-btn">
            <span style="display:inline-flex; align-items:center; gap:6px;">${iconSvg('smartphone', { size: 16 })} Run Live in Android 14 Lab</span>
          </button>
          <a href="#" target="_blank" rel="noopener" class="modal-action-btn github" id="modal-gh-link">
            <span style="display:inline-flex; align-items:center; gap:6px;">GitHub Repository ${iconSvg('external-link', { size: 14 })}</span>
          </a>
        </div>
      </div>
    </div>
  `;
}

export function initProjectModalEvents(): void {
  const modal = document.getElementById('project-modal');
  const closeBtn = document.getElementById('modal-close-btn');

  if (!modal) return;

  function closeModal() {
    stopGalleryVideo();
    modal?.classList.remove('visible');
    modal?.setAttribute('aria-hidden', 'true');
    modal?.setAttribute('inert', '');
    document.body.classList.remove('modal-open');
    projectModalReturnFocus?.focus();
    projectModalReturnFocus = null;
  }

  closeBtn?.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  window.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('visible')) return;

    if (e.key === 'Escape') {
      closeModal();
      return;
    }

    if (e.key === 'Tab') {
      const focusable = getFocusableElements(modal);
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

  // Launch in emulator action
  document.getElementById('modal-launch-emulator-btn')?.addEventListener('click', () => {
    const currentAppId = modal.getAttribute('data-active-project');
    closeModal();

    const emulatorSec = document.getElementById('emulator');
    if (emulatorSec) {
      emulatorSec.scrollIntoView({ behavior: 'smooth' });
    }

    setTimeout(() => {
      const appIcon = document.querySelector(`.android-app-icon-item[data-app-id="${currentAppId}"], .lab-app-btn[data-lab-app="${currentAppId}"]`) as HTMLElement | null;
      if (appIcon) appIcon.click();
    }, 500);
  });
}

export function openProjectModal(projectId: string, options?: { autoplayVideo?: boolean }): void {
  const modal = document.getElementById('project-modal');
  const project = projectsData.find(p => p.id === projectId);
  if (!modal || !project) return;

  projectModalReturnFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  modal.setAttribute('data-active-project', projectId);
  modal.removeAttribute('inert');
  document.body.classList.add('modal-open');

  const iconBadge = document.getElementById('modal-icon-badge');
  if (iconBadge) {
    iconBadge.innerHTML = getProjectAppIcon(project.id, 22, project.accentColor);
  }

  (document.getElementById('modal-title') as HTMLElement).textContent = project.title;
  (document.getElementById('modal-category') as HTMLElement).textContent = project.category;
  (document.getElementById('modal-desc') as HTMLElement).textContent = project.description;

  const isDesktop = (project as { formFactor?: string }).formFactor === 'desktop';
  const specs = (() => {
    switch (project.id) {
      case 'career-pilot':
        return {
          platform: 'Android Native (API 26–37)',
          language: 'Kotlin 2.4',
          ui: 'Jetpack Compose + Nav 3',
          arch: 'Multi-Module Clean MVI',
        };
      case 'dukkan':
        return {
          platform: 'Android Native',
          language: 'Kotlin 2.0',
          ui: 'Jetpack Compose (M3)',
          arch: 'Multi-Module Clean MVVM',
        };
      case 'local-file-agent':
        return {
          platform: 'Windows Desktop (.NET 10)',
          language: 'C# 13',
          ui: 'WPF (XAML)',
          arch: 'Hybrid RAG + Clean MVVM',
        };
      case 'dooms-countdown':
        return {
          platform: 'Unity 3D / Windows',
          language: 'C#',
          ui: 'Unity Engine',
          arch: 'Component & State Machine',
        };
      default:
        return {
          platform: project.tags.includes('iOS')
            ? 'iOS Native'
            : project.tags.some(t => t.includes('Multiplatform') || t.includes('KMP'))
              ? 'Android & iOS (KMP Shared)'
              : project.tags.includes('Flutter')
                ? 'Flutter Cross-Platform'
                : 'Android Native (Kotlin)',
          language: project.tags[0],
          ui: project.tags[1] || 'Declarative UI',
          arch: project.tags.includes('MVI') ? 'MVI Clean Architecture' : project.tags.includes('MVP') ? 'MVP Architecture' : 'Clean Architecture + MVVM',
        };
    }
  })();

  (document.getElementById('modal-platform') as HTMLElement).textContent = specs.platform;
  (document.getElementById('modal-language') as HTMLElement).textContent = specs.language;
  (document.getElementById('modal-uiframework') as HTMLElement).textContent = specs.ui;
  (document.getElementById('modal-arch') as HTMLElement).textContent = specs.arch;

  const launchEmulatorBtn = document.getElementById('modal-launch-emulator-btn') as HTMLElement | null;
  if (launchEmulatorBtn) {
    launchEmulatorBtn.style.display = EMULATOR_APP_IDS.has(project.id) ? 'inline-flex' : 'none';
  }

  // Optional Screenshot Gallery & Inline Gameplay Video Player
  type ScreenshotItem = { src: string; caption: string };
  const projectMedia = project as { screenshots?: ScreenshotItem[]; videoUrl?: string };
  const gallerySection = document.getElementById('modal-gallery-section');
  const galleryStage = gallerySection?.querySelector<HTMLElement>('.modal-gallery-stage') ?? null;
  const galleryMain = document.getElementById('modal-gallery-main') as HTMLImageElement | null;
  const galleryVideo = document.getElementById('modal-gallery-video') as HTMLVideoElement | null;
  const galleryBar = document.getElementById('modal-gallery-bar');
  const galleryCaption = document.getElementById('modal-gallery-caption');
  const galleryThumbs = document.getElementById('modal-gallery-thumbs');
  const videoToggle = document.getElementById('modal-video-toggle') as HTMLButtonElement | null;
  const videoBackBtn = document.getElementById('modal-video-back-btn') as HTMLButtonElement | null;

  stopGalleryVideo();

  if (gallerySection && galleryMain && galleryCaption && galleryThumbs) {
    const shots = projectMedia.screenshots || [];
    const videoUrl = projectMedia.videoUrl || '';

    const showGalleryImage = (idx: number) => {
      const selected = shots[idx];
      if (!selected) return;
      stopGalleryVideo();
      if (galleryVideo) galleryVideo.hidden = true;
      if (videoBackBtn) videoBackBtn.hidden = true;
      galleryMain.hidden = false;
      if (galleryBar) galleryBar.hidden = false;
      galleryMain.src = selected.src;
      galleryMain.alt = `${project.title} — ${selected.caption}`;
      galleryCaption.textContent = selected.caption;
      galleryThumbs.querySelectorAll('.modal-gallery-thumb').forEach((el, i) => {
        el.classList.toggle('active', i === idx);
      });
    };

    const showGalleryVideo = (autoplay: boolean) => {
      if (!galleryVideo || !videoUrl) return;
      const desiredSrc = new URL(videoUrl, window.location.origin).href;
      if (galleryVideo.src !== desiredSrc || galleryVideo.error || galleryVideo.readyState === 0) {
        galleryVideo.src = videoUrl;
        galleryVideo.load();
      }
      galleryVideo.poster = shots[1]?.src || shots[0]?.src || '';
      galleryMain.hidden = true;
      if (galleryBar) galleryBar.hidden = true;
      galleryVideo.hidden = false;
      if (videoBackBtn) videoBackBtn.hidden = false;
      galleryThumbs.querySelectorAll('.modal-gallery-thumb').forEach(el => el.classList.remove('active'));
      if (autoplay) {
        galleryVideo.play().catch(() => {});
      }
    };

    if (shots.length > 0 || videoUrl) {
      gallerySection.hidden = false;
      const isPortrait = !isDesktop;
      galleryStage?.classList.toggle('is-portrait', isPortrait);
      galleryThumbs.classList.toggle('is-portrait', isPortrait);

      if (videoToggle) {
        videoToggle.hidden = !videoUrl;
        videoToggle.onclick = () => {
          showGalleryVideo(true);
          playTapSound(700, 0.04);
        };
      }

      if (videoBackBtn) {
        videoBackBtn.onclick = () => {
          showGalleryImage(0);
          playTapSound(600, 0.03);
        };
      }

      galleryThumbs.hidden = shots.length <= 1;
      galleryThumbs.innerHTML = shots.length > 1 ? shots.map((shot, idx) => `
        <button type="button" class="modal-gallery-thumb${idx === 0 ? ' active' : ''}" data-shot-idx="${idx}" aria-label="View screenshot: ${shot.caption}">
          <img src="${shot.src}" alt="${shot.caption}" loading="lazy" />
        </button>
      `).join('') : '';

      galleryThumbs.querySelectorAll<HTMLButtonElement>('.modal-gallery-thumb').forEach(thumb => {
        thumb.addEventListener('click', () => {
          const idx = Number(thumb.getAttribute('data-shot-idx') || '0');
          showGalleryImage(idx);
          playTapSound(640, 0.03);
        });
      });

      if (options?.autoplayVideo && videoUrl) {
        showGalleryVideo(true);
      } else if (shots.length > 0) {
        showGalleryImage(0);
      }
    } else {
      gallerySection.hidden = true;
      galleryThumbs.innerHTML = '';
      if (galleryVideo) {
        galleryVideo.hidden = true;
        galleryVideo.removeAttribute('src');
      }
      if (videoToggle) videoToggle.hidden = true;
      if (videoBackBtn) videoBackBtn.hidden = true;
    }
  }

  const tagsContainer = document.getElementById('modal-tags');
  if (tagsContainer) {
    tagsContainer.innerHTML = project.tags.map(t => `<span class="modal-tag-pill">${t}</span>`).join('');
  }

  const ghLink = document.getElementById('modal-gh-link') as HTMLAnchorElement | null;
  if (ghLink) ghLink.href = project.github;

  modal.classList.add('visible');
  modal.setAttribute('aria-hidden', 'false');
  requestAnimationFrame(() => document.getElementById('modal-close-btn')?.focus());
  playTapSound(750, 0.05);
}
