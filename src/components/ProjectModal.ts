import projectsData from '../content/projects.json';
import { playTapSound } from '../utils/audio';
import { iconSvg, getProjectAppIcon } from '../utils/icons';
import { pauseSmoothScroll, resumeSmoothScroll } from '../utils/animations';

type ScreenshotItem = { src: string; caption: string; kind?: 'mockup' | 'screen' };

interface GalleryState {
  projectTitle: string;
  isDesktop: boolean;
  hasGroups: boolean;
  allShots: ScreenshotItem[];
  mockups: ScreenshotItem[];
  screens: ScreenshotItem[];
  activeGroup: 'mockup' | 'screen' | 'all';
  activeIndex: number;
  videoUrl: string;
  isVideoActive: boolean;
}

let projectModalReturnFocus: HTMLElement | null = null;
let lightboxReturnFocus: HTMLElement | null = null;
let galleryState: GalleryState | null = null;

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  return Array.from(
    container.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )
  ).filter((element) => !element.hasAttribute('hidden'));
}

function getActiveShots(state: GalleryState | null): ScreenshotItem[] {
  if (!state) return [];
  if (state.hasGroups) {
    return state.activeGroup === 'mockup' ? state.mockups : state.screens;
  }
  return state.allShots;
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

function isLightboxOpen(): boolean {
  const lb = document.getElementById('modal-lightbox');
  return Boolean(lb?.classList.contains('visible'));
}

function syncLightboxView(): void {
  const lbImg = document.getElementById('modal-lightbox-img') as HTMLImageElement | null;
  const lbCaption = document.getElementById('modal-lightbox-caption');
  const lbCounter = document.getElementById('modal-lightbox-counter');
  const lbPrev = document.getElementById('modal-lightbox-prev') as HTMLButtonElement | null;
  const lbNext = document.getElementById('modal-lightbox-next') as HTMLButtonElement | null;

  if (!galleryState || !lbImg || !lbCaption || !lbCounter) return;
  const shots = getActiveShots(galleryState);
  const current = shots[galleryState.activeIndex];
  if (!current) return;

  lbImg.src = current.src;
  lbImg.alt = `${galleryState.projectTitle} — ${current.caption}`;
  lbCaption.textContent = current.caption;
  lbCounter.textContent = `${galleryState.activeIndex + 1} / ${shots.length}`;

  const showNav = shots.length > 1;
  if (lbPrev) lbPrev.hidden = !showNav;
  if (lbNext) lbNext.hidden = !showNav;
}

function openLightbox(): void {
  const lb = document.getElementById('modal-lightbox');
  if (!lb || !galleryState || galleryState.isVideoActive) return;
  const shots = getActiveShots(galleryState);
  if (!shots[galleryState.activeIndex]) return;

  lightboxReturnFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  syncLightboxView();
  lb.removeAttribute('inert');
  lb.classList.add('visible');
  lb.setAttribute('aria-hidden', 'false');
  requestAnimationFrame(() => document.getElementById('modal-lightbox-close')?.focus());
}

function closeLightbox(): void {
  const lb = document.getElementById('modal-lightbox');
  if (!lb || !lb.classList.contains('visible')) return;
  lb.classList.remove('visible');
  lb.setAttribute('aria-hidden', 'true');
  lb.setAttribute('inert', '');
  lightboxReturnFocus?.focus();
  lightboxReturnFocus = null;
}

function renderGalleryView(): void {
  if (!galleryState) return;

  const gallerySection = document.getElementById('modal-gallery-section');
  const groupsBar = document.getElementById('modal-gallery-groups');
  const galleryStage = gallerySection?.querySelector<HTMLElement>('.modal-gallery-stage') ?? null;
  const galleryMain = document.getElementById('modal-gallery-main') as HTMLImageElement | null;
  const portraitSpread = document.getElementById('modal-portrait-spread');
  const portraitPrevBtn = document.getElementById('modal-portrait-prev') as HTMLButtonElement | null;
  const portraitPrevImg = document.getElementById('modal-portrait-prev-img') as HTMLImageElement | null;
  const portraitActiveBtn = document.getElementById('modal-portrait-active') as HTMLButtonElement | null;
  const portraitActiveImg = document.getElementById('modal-portrait-active-img') as HTMLImageElement | null;
  const portraitNextBtn = document.getElementById('modal-portrait-next') as HTMLButtonElement | null;
  const portraitNextImg = document.getElementById('modal-portrait-next-img') as HTMLImageElement | null;
  const galleryVideo = document.getElementById('modal-gallery-video') as HTMLVideoElement | null;
  const galleryMeta = document.getElementById('modal-gallery-meta');
  const galleryCaption = document.getElementById('modal-gallery-caption');
  const galleryCounter = document.getElementById('modal-gallery-counter');
  const galleryThumbs = document.getElementById('modal-gallery-thumbs');
  const prevBtn = document.getElementById('modal-gallery-prev') as HTMLButtonElement | null;
  const nextBtn = document.getElementById('modal-gallery-next') as HTMLButtonElement | null;
  const expandBtn = document.getElementById('modal-expand-btn') as HTMLButtonElement | null;
  const videoToggle = document.getElementById('modal-video-toggle') as HTMLButtonElement | null;
  const videoBackBtn = document.getElementById('modal-video-back-btn') as HTMLButtonElement | null;

  if (!gallerySection || !galleryStage || !galleryMain || !galleryCaption || !galleryCounter || !galleryThumbs) return;

  const activeShots = getActiveShots(galleryState);
  const total = activeShots.length;

  if (groupsBar) {
    groupsBar.hidden = !galleryState.hasGroups;
    if (galleryState.hasGroups) {
      groupsBar.innerHTML = `
        <button type="button" class="mg-group-btn${galleryState.activeGroup === 'mockup' ? ' active' : ''}" data-group="mockup" aria-pressed="${galleryState.activeGroup === 'mockup'}">
          Campaign Mockups <span>${galleryState.mockups.length}</span>
        </button>
        <button type="button" class="mg-group-btn${galleryState.activeGroup === 'screen' ? ' active' : ''}" data-group="screen" aria-pressed="${galleryState.activeGroup === 'screen'}">
          App Screens <span>${galleryState.screens.length}</span>
        </button>
      `;
      groupsBar.querySelectorAll<HTMLButtonElement>('.mg-group-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (!galleryState) return;
          const nextGroup = btn.getAttribute('data-group') === 'screen' ? 'screen' : 'mockup';
          if (galleryState.activeGroup === nextGroup && !galleryState.isVideoActive) return;
          galleryState.activeGroup = nextGroup;
          galleryState.activeIndex = 0;
          galleryState.isVideoActive = false;
          stopGalleryVideo();
          renderGalleryView();
          playTapSound(640, 0.03);
        });
      });
    } else {
      groupsBar.innerHTML = '';
    }
  }

  if (galleryState.isVideoActive && galleryState.videoUrl && galleryVideo) {
    galleryStage.classList.remove('is-portrait-carousel');
    galleryStage.classList.add('is-landscape');
    galleryMain.hidden = true;
    if (portraitSpread) portraitSpread.hidden = true;
    if (prevBtn) prevBtn.hidden = true;
    if (nextBtn) nextBtn.hidden = true;
    if (galleryMeta) galleryMeta.hidden = true;
    if (expandBtn) expandBtn.hidden = true;
    if (videoBackBtn) videoBackBtn.hidden = false;
    galleryVideo.hidden = false;
    galleryThumbs.querySelectorAll('.modal-gallery-thumb').forEach((el) => el.classList.remove('active'));
    return;
  }

  stopGalleryVideo();
  if (galleryVideo) galleryVideo.hidden = true;
  if (videoBackBtn) videoBackBtn.hidden = true;
  if (galleryMeta) galleryMeta.hidden = false;
  if (expandBtn) expandBtn.hidden = total === 0;
  if (videoToggle) videoToggle.hidden = !galleryState.videoUrl;

  if (total === 0) {
    gallerySection.hidden = true;
    return;
  }

  galleryState.activeIndex = ((galleryState.activeIndex % total) + total) % total;
  const idx = galleryState.activeIndex;
  const current = activeShots[idx];
  const isPortraitMode = !galleryState.isDesktop && !(galleryState.hasGroups && galleryState.activeGroup === 'mockup') && current.kind !== 'mockup';

  galleryStage.classList.toggle('is-portrait-carousel', isPortraitMode);
  galleryStage.classList.toggle('is-landscape', !isPortraitMode);

  if (isPortraitMode && portraitSpread && portraitActiveImg && portraitPrevBtn && portraitPrevImg && portraitNextBtn && portraitNextImg && portraitActiveBtn) {
    galleryMain.hidden = true;
    portraitSpread.hidden = false;
    portraitActiveImg.src = current.src;
    portraitActiveImg.alt = `${galleryState.projectTitle} — ${current.caption}`;
    portraitActiveBtn.setAttribute('aria-label', `Expand screenshot: ${current.caption}`);

    const showPeeks = total > 1;
    portraitPrevBtn.hidden = !showPeeks;
    portraitNextBtn.hidden = !showPeeks;
    if (showPeeks) {
      const prevIdx = (idx - 1 + total) % total;
      const nextIdx = (idx + 1) % total;
      portraitPrevImg.src = activeShots[prevIdx].src;
      portraitPrevImg.alt = `Previous: ${activeShots[prevIdx].caption}`;
      portraitPrevBtn.setAttribute('aria-label', `View previous screenshot: ${activeShots[prevIdx].caption}`);
      portraitNextImg.src = activeShots[nextIdx].src;
      portraitNextImg.alt = `Next: ${activeShots[nextIdx].caption}`;
      portraitNextBtn.setAttribute('aria-label', `View next screenshot: ${activeShots[nextIdx].caption}`);
    }
  } else {
    if (portraitSpread) portraitSpread.hidden = true;
    galleryMain.hidden = false;
    galleryMain.src = current.src;
    galleryMain.alt = `${galleryState.projectTitle} — ${current.caption}`;
  }

  if (prevBtn) prevBtn.hidden = total <= 1;
  if (nextBtn) nextBtn.hidden = total <= 1;
  galleryCounter.textContent = `${idx + 1} / ${total}`;
  galleryCaption.textContent = current.caption;

  galleryThumbs.hidden = total <= 1;
  galleryThumbs.classList.toggle('is-portrait-thumbs', isPortraitMode);
  galleryThumbs.classList.toggle('is-landscape-thumbs', !isPortraitMode);

  const renderedCount = galleryThumbs.querySelectorAll('.modal-gallery-thumb').length;
  const renderedMode = galleryThumbs.getAttribute('data-thumb-mode') || '';
  const desiredMode = isPortraitMode ? `p-${galleryState.activeGroup}` : `l-${galleryState.activeGroup}`;

  if (total > 1 && (renderedCount !== total || renderedMode !== desiredMode)) {
    galleryThumbs.setAttribute('data-thumb-mode', desiredMode);
    galleryThumbs.innerHTML = activeShots
      .map(
        (shot, i) => `
        <button
          type="button"
          class="modal-gallery-thumb${i === idx ? ' active' : ''}"
          data-shot-idx="${i}"
          aria-label="View screenshot ${i + 1}: ${shot.caption}"
        >
          <img src="${shot.src}" alt="${shot.caption}" loading="lazy" decoding="async" />
        </button>
      `
      )
      .join('');

    galleryThumbs.querySelectorAll<HTMLButtonElement>('.modal-gallery-thumb').forEach((thumb) => {
      thumb.addEventListener('click', () => {
        if (!galleryState) return;
        const shotIdx = Number(thumb.getAttribute('data-shot-idx') || '0');
        galleryState.activeIndex = shotIdx;
        galleryState.isVideoActive = false;
        renderGalleryView();
        playTapSound(640, 0.03);
      });
    });
  } else {
    galleryThumbs.querySelectorAll('.modal-gallery-thumb').forEach((el, i) => {
      el.classList.toggle('active', i === idx);
    });
  }

  const activeThumb = galleryThumbs.querySelector<HTMLElement>('.modal-gallery-thumb.active');
  if (activeThumb) {
    const targetLeft =
      activeThumb.offsetLeft - galleryThumbs.clientWidth / 2 + activeThumb.offsetWidth / 2;
    galleryThumbs.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
  }

  if (isLightboxOpen()) {
    syncLightboxView();
  }
}

function stepGallery(delta: number): void {
  if (!galleryState || galleryState.isVideoActive) return;
  const shots = getActiveShots(galleryState);
  if (shots.length <= 1) return;
  galleryState.activeIndex = (galleryState.activeIndex + delta + shots.length) % shots.length;
  renderGalleryView();
  playTapSound(640, 0.03);
}

export function renderProjectModal(): string {
  return `
    <div id="project-modal" class="project-modal-overlay" aria-hidden="true" aria-labelledby="modal-title" role="dialog" aria-modal="true" inert>
      <div class="project-modal-card spotlight-card">
        <div class="spotlight-overlay"></div>

        <!-- Modal Header -->
        <div class="modal-header">
          <div class="modal-title-group">
            <div class="modal-icon-badge" id="modal-icon-badge">
              ${iconSvg('sparkles', { size: 20, color: 'var(--accent-blue)' })}
            </div>
            <div>
              <h2 class="modal-title" id="modal-title">Project Name</h2>
              <span class="modal-category" id="modal-category">Category</span>
            </div>
          </div>
          <button type="button" class="modal-close-btn" id="modal-close-btn" title="Close Modal" aria-label="Close modal">
            ${iconSvg('x', { size: 18 })}
          </button>
        </div>

        <!-- Modal Body: Overview & Specs -->
        <div class="modal-body" data-lenis-prevent>
          <div class="modal-tab-page active" id="tab-page-overview">
            <div class="modal-gallery" id="modal-gallery-section" hidden>
              <div class="modal-gallery-groups" id="modal-gallery-groups" role="group" aria-label="Gallery view mode" hidden></div>

              <div class="modal-gallery-viewport">
                <button type="button" id="modal-gallery-prev" class="modal-stage-arrow" aria-label="Previous image">
                  ${iconSvg('chevron-left', { size: 20 })}
                </button>

                <div class="modal-gallery-stage">
                  <img id="modal-gallery-main" class="modal-gallery-img" src="" alt="" decoding="async" />

                  <div class="modal-portrait-spread" id="modal-portrait-spread" hidden>
                    <button type="button" class="mp-phone mp-phone-peek" id="modal-portrait-prev" aria-label="Previous screenshot">
                      <img id="modal-portrait-prev-img" src="" alt="" decoding="async" />
                    </button>
                    <button type="button" class="mp-phone mp-phone-active" id="modal-portrait-active" aria-label="Expand active screenshot">
                      <img id="modal-portrait-active-img" src="" alt="" decoding="async" />
                    </button>
                    <button type="button" class="mp-phone mp-phone-peek" id="modal-portrait-next" aria-label="Next screenshot">
                      <img id="modal-portrait-next-img" src="" alt="" decoding="async" />
                    </button>
                  </div>

                  <video id="modal-gallery-video" class="modal-gallery-video" controls playsinline preload="none" hidden></video>

                  <button type="button" id="modal-video-back-btn" class="modal-video-back-btn" hidden>
                    ${iconSvg('arrow-left', { size: 13 })} Screenshots
                  </button>
                </div>

                <button type="button" id="modal-gallery-next" class="modal-stage-arrow" aria-label="Next image">
                  ${iconSvg('chevron-right', { size: 20 })}
                </button>
              </div>

              <div class="modal-gallery-meta" id="modal-gallery-meta">
                <div class="mg-meta-left">
                  <span id="modal-gallery-counter" class="mg-counter">1 / 1</span>
                  <span id="modal-gallery-caption" class="modal-gallery-caption"></span>
                </div>
                <div class="mg-meta-actions">
                  <button type="button" id="modal-video-toggle" class="modal-video-pill" hidden>
                    ${iconSvg('play', { size: 12 })} Watch Gameplay
                  </button>
                  <button type="button" id="modal-expand-btn" class="modal-expand-btn" aria-label="Open full view">
                    ${iconSvg('maximize-2', { size: 13 })} Full View
                  </button>
                </div>
              </div>

              <div class="modal-gallery-thumbs" id="modal-gallery-thumbs" data-lenis-prevent role="group" aria-label="Project screenshots"></div>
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

            <div class="modal-tags-container" id="modal-tags"></div>
          </div>
        </div>

        <!-- Modal Footer Actions -->
        <div class="modal-footer">
          <button type="button" class="modal-action-btn launch" id="modal-launch-emulator-btn" hidden style="display:none;">
            <span style="display:inline-flex; align-items:center; gap:6px;">${iconSvg('smartphone', { size: 16 })} Run Live in Android 14 Lab</span>
          </button>
          <a href="#" target="_blank" rel="noopener" class="modal-action-btn github" id="modal-gh-link">
            <span style="display:inline-flex; align-items:center; gap:6px;">GitHub Repository ${iconSvg('external-link', { size: 14 })}</span>
          </a>
        </div>
      </div>
    </div>

    <!-- Fullscreen Lightbox Overlay -->
    <div id="modal-lightbox" class="modal-lightbox" aria-hidden="true" role="dialog" aria-modal="true" aria-label="Fullscreen screenshot viewer" inert>
      <button type="button" class="modal-lightbox-close" id="modal-lightbox-close" aria-label="Close full view">
        ${iconSvg('x', { size: 22 })}
      </button>
      <button type="button" class="modal-nav-arrow modal-lightbox-arrow modal-lightbox-prev" id="modal-lightbox-prev" aria-label="Previous image">
        ${iconSvg('chevron-left', { size: 24 })}
      </button>
      <div class="modal-lightbox-stage">
        <img id="modal-lightbox-img" class="modal-lightbox-img" src="" alt="" />
        <div class="modal-lightbox-bar">
          <span id="modal-lightbox-counter" class="mg-counter">1 / 1</span>
          <span id="modal-lightbox-caption" class="modal-lightbox-caption"></span>
        </div>
      </div>
      <button type="button" class="modal-nav-arrow modal-lightbox-arrow modal-lightbox-next" id="modal-lightbox-next" aria-label="Next image">
        ${iconSvg('chevron-right', { size: 24 })}
      </button>
    </div>
  `;
}

export function initProjectModalEvents(): void {
  const modal = document.getElementById('project-modal');
  const closeBtn = document.getElementById('modal-close-btn');
  const lightbox = document.getElementById('modal-lightbox');
  const lightboxClose = document.getElementById('modal-lightbox-close');
  const lightboxPrev = document.getElementById('modal-lightbox-prev');
  const lightboxNext = document.getElementById('modal-lightbox-next');

  if (!modal) return;

  function closeModal() {
    closeLightbox();
    stopGalleryVideo();
    modal?.classList.remove('visible');
    modal?.setAttribute('aria-hidden', 'true');
    modal?.setAttribute('inert', '');
    document.body.classList.remove('modal-open');
    resumeSmoothScroll();
    projectModalReturnFocus?.focus();
    projectModalReturnFocus = null;
  }

  closeBtn?.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.getElementById('modal-gallery-prev')?.addEventListener('click', () => stepGallery(-1));
  document.getElementById('modal-gallery-next')?.addEventListener('click', () => stepGallery(1));
  document.getElementById('modal-portrait-prev')?.addEventListener('click', () => stepGallery(-1));
  document.getElementById('modal-portrait-next')?.addEventListener('click', () => stepGallery(1));
  document.getElementById('modal-portrait-active')?.addEventListener('click', openLightbox);
  document.getElementById('modal-gallery-main')?.addEventListener('click', openLightbox);
  document.getElementById('modal-expand-btn')?.addEventListener('click', openLightbox);

  lightboxClose?.addEventListener('click', closeLightbox);
  lightboxPrev?.addEventListener('click', () => stepGallery(-1));
  lightboxNext?.addEventListener('click', () => stepGallery(1));
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  window.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('visible')) return;

    if (e.key === 'Escape') {
      if (isLightboxOpen()) {
        closeLightbox();
      } else {
        closeModal();
      }
      return;
    }

    if (e.key === 'ArrowLeft') {
      stepGallery(-1);
      return;
    }
    if (e.key === 'ArrowRight') {
      stepGallery(1);
      return;
    }

    if (e.key === 'Tab') {
      const container = isLightboxOpen() && lightbox ? lightbox : modal;
      const focusable = getFocusableElements(container);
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

  document.getElementById('modal-launch-emulator-btn')?.setAttribute('hidden', '');
}

export function openProjectModal(
  projectId: string,
  options?: { autoplayVideo?: boolean; initialIndex?: number }
): void {
  const modal = document.getElementById('project-modal');
  const project = projectsData.find((p) => p.id === projectId);
  if (!modal || !project) return;

  closeLightbox();
  projectModalReturnFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  modal.setAttribute('data-active-project', projectId);
  modal.removeAttribute('inert');
  document.body.classList.add('modal-open');
  pauseSmoothScroll();

  const iconBadge = document.getElementById('modal-icon-badge');
  if (iconBadge) {
    const logoSrc = (project as { logo?: string }).logo;
    const lightLogoIds = new Set(['dukkan', 'nile', 'summaquest', 'dooms-countdown', 'cognorise-bmi', 'cognorise-todo', 'cognorise-calculator', 'cargo-driver']);
    const darkLogoIds = new Set(['career-pilot', 'tic-tac-toe', 'sportix', 'local-file-agent']);
    iconBadge.classList.toggle('has-logo', Boolean(logoSrc));
    iconBadge.classList.toggle('is-light-plate', Boolean(logoSrc && lightLogoIds.has(project.id)));
    iconBadge.classList.toggle('is-dark-plate', Boolean(logoSrc && darkLogoIds.has(project.id)));
    if (logoSrc) {
      iconBadge.innerHTML = `<img class="modal-logo-img" src="${logoSrc}" alt="${project.title} logo" decoding="async" />`;
    } else {
      iconBadge.innerHTML = getProjectAppIcon(project.id, 22, project.accentColor);
    }
  }

  (document.getElementById('modal-title') as HTMLElement).textContent = project.title;
  (document.getElementById('modal-category') as HTMLElement).textContent = project.category;
  (document.getElementById('modal-desc') as HTMLElement).textContent = project.description;

  const isDesktop = (project as { formFactor?: string }).formFactor === 'desktop';
  const specs = (() => {
    switch (project.id) {
      case 'cargo-driver':
        return {
          platform: 'Android & iOS (KMP Shared)',
          language: 'Kotlin 2.3',
          ui: 'Compose Multiplatform (M3)',
          arch: 'Clean MVI · Ktor + Koin',
        };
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
      case 'tempsphere':
        return {
          platform: 'Android Native (API 24–35)',
          language: 'Kotlin',
          ui: 'Jetpack Compose (M3)',
          arch: 'Clean MVVM · Room + WorkManager',
        };
      case 'tic-tac-toe':
        return {
          platform: 'Desktop (JVM / Cross-Platform)',
          language: 'Java 21',
          ui: 'JavaFX + Custom CSS Themes',
          arch: 'Client-Server · TCP Sockets + Derby',
        };
      case 'cognorise-bmi':
        return {
          platform: 'Flutter Cross-Platform',
          language: 'Dart',
          ui: 'Flutter Material UI',
          arch: 'Provider State Management',
        };
      case 'cognorise-todo':
        return {
          platform: 'Flutter Cross-Platform',
          language: 'Dart',
          ui: 'Flutter Material 3',
          arch: 'BLoC / Cubit · Sqflite Storage',
        };
      case 'cognorise-calculator':
        return {
          platform: 'Flutter Cross-Platform',
          language: 'Dart',
          ui: 'Flutter + ScreenUtil',
          arch: 'Riverpod · SharedPreferences',
        };
      default:
        return {
          platform: project.tags.includes('iOS')
            ? 'iOS Native'
            : project.tags.some((t) => t.includes('Multiplatform') || t.includes('KMP'))
              ? 'Android & iOS (KMP Shared)'
              : project.tags.includes('Flutter')
                ? 'Flutter Cross-Platform'
                : 'Android Native (Kotlin)',
          language: project.tags[0],
          ui: project.tags[1] || 'Declarative UI',
          arch: project.tags.includes('MVI')
            ? 'MVI Clean Architecture'
            : project.tags.includes('MVP')
              ? 'MVP Architecture'
              : 'Clean Architecture + MVVM',
        };
    }
  })();

  (document.getElementById('modal-platform') as HTMLElement).textContent = specs.platform;
  (document.getElementById('modal-language') as HTMLElement).textContent = specs.language;
  (document.getElementById('modal-uiframework') as HTMLElement).textContent = specs.ui;
  (document.getElementById('modal-arch') as HTMLElement).textContent = specs.arch;

  const launchEmulatorBtn = document.getElementById('modal-launch-emulator-btn') as HTMLElement | null;
  if (launchEmulatorBtn) launchEmulatorBtn.style.display = 'none';

  const projectMedia = project as { screenshots?: ScreenshotItem[]; videoUrl?: string };
  const gallerySection = document.getElementById('modal-gallery-section');
  const galleryVideo = document.getElementById('modal-gallery-video') as HTMLVideoElement | null;
  const galleryThumbs = document.getElementById('modal-gallery-thumbs');
  const videoToggle = document.getElementById('modal-video-toggle') as HTMLButtonElement | null;
  const videoBackBtn = document.getElementById('modal-video-back-btn') as HTMLButtonElement | null;

  stopGalleryVideo();

  const modalBody = modal.querySelector<HTMLElement>('.modal-body');
  if (modalBody) modalBody.scrollTop = 0;

  if (galleryThumbs) {
    galleryThumbs.scrollLeft = 0;
    galleryThumbs.innerHTML = '';
    galleryThumbs.removeAttribute('data-thumb-mode');
  }

  const allShots = projectMedia.screenshots || [];
  const mockups = allShots.filter((s) => s.kind === 'mockup');
  const screens = allShots.filter((s) => s.kind === 'screen');
  const hasGroups = mockups.length > 0 && screens.length > 0;
  const videoUrl = projectMedia.videoUrl || '';

  let initialGroup: 'mockup' | 'screen' | 'all' = hasGroups ? 'mockup' : 'all';
  let initialIndex = 0;

  if (options?.initialIndex !== undefined && options.initialIndex >= 0 && options.initialIndex < allShots.length) {
    if (hasGroups) {
      const target = allShots[options.initialIndex];
      if (target.kind === 'screen') {
        initialGroup = 'screen';
        initialIndex = Math.max(0, screens.indexOf(target));
      } else {
        initialGroup = 'mockup';
        initialIndex = Math.max(0, mockups.indexOf(target));
      }
    } else {
      initialIndex = options.initialIndex;
    }
  }

  galleryState = {
    projectTitle: project.title,
    isDesktop,
    hasGroups,
    allShots,
    mockups,
    screens,
    activeGroup: initialGroup,
    activeIndex: initialIndex,
    videoUrl,
    isVideoActive: Boolean(options?.autoplayVideo && videoUrl),
  };

  if (videoToggle) {
    videoToggle.onclick = () => {
      if (!galleryState || !galleryState.videoUrl || !galleryVideo) return;
      const desiredSrc = new URL(galleryState.videoUrl, window.location.origin).href;
      if (galleryVideo.src !== desiredSrc || galleryVideo.error || galleryVideo.readyState === 0) {
        galleryVideo.src = galleryState.videoUrl;
        galleryVideo.load();
      }
      galleryVideo.poster = allShots[1]?.src || allShots[0]?.src || '';
      galleryState.isVideoActive = true;
      renderGalleryView();
      galleryVideo.play().catch(() => {});
      playTapSound(700, 0.04);
    };
  }

  if (videoBackBtn) {
    videoBackBtn.onclick = () => {
      if (!galleryState) return;
      galleryState.isVideoActive = false;
      renderGalleryView();
      playTapSound(600, 0.03);
    };
  }

  if (allShots.length > 0 || videoUrl) {
    if (gallerySection) gallerySection.hidden = false;
    if (galleryState.isVideoActive && galleryVideo && videoUrl) {
      galleryVideo.src = videoUrl;
      galleryVideo.load();
      galleryVideo.poster = allShots[1]?.src || allShots[0]?.src || '';
      galleryVideo.play().catch(() => {});
    }
    renderGalleryView();
  } else {
    if (gallerySection) gallerySection.hidden = true;
    if (galleryVideo) {
      galleryVideo.hidden = true;
      galleryVideo.removeAttribute('src');
    }
  }

  const tagsContainer = document.getElementById('modal-tags');
  if (tagsContainer) {
    tagsContainer.innerHTML = project.tags.map((t) => `<span class="modal-tag-pill">${t}</span>`).join('');
  }

  const ghLink = document.getElementById('modal-gh-link') as HTMLAnchorElement | null;
  if (ghLink) ghLink.href = project.github;

  modal.classList.add('visible');
  modal.setAttribute('aria-hidden', 'false');
  requestAnimationFrame(() => document.getElementById('modal-close-btn')?.focus());
  playTapSound(750, 0.05);
}
