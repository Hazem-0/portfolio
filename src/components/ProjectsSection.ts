// Chapter 2 — Focal Moment 2: Sticky 3D Stacking Flagship Chapters + Open Titanium Gallery
import projectsData from '../content/projects.json';
import { openProjectModal } from './ProjectModal';
import { iconSvg, getProjectAppIcon } from '../utils/icons';

const LIGHT_LOGO_IDS = new Set(['dukkan', 'nile', 'summaquest', 'dooms-countdown', 'cognorise-bmi', 'cognorise-todo', 'cognorise-calculator', 'cargo-driver']);
const DARK_LOGO_IDS = new Set(['career-pilot', 'tic-tac-toe', 'sportix', 'local-file-agent']);

function renderProjectLogo(projectId: string, logoSrc: string | undefined, title: string, cls: string): string {
  if (!logoSrc) return getProjectAppIcon(projectId, 20, 'currentColor');
  const plateClass = LIGHT_LOGO_IDS.has(projectId)
    ? ' is-light-plate'
    : DARK_LOGO_IDS.has(projectId)
      ? ' is-dark-plate'
      : '';
  return `<span class="${cls}${plateClass}"><img src="${logoSrc}" alt="${title} logo" loading="lazy" decoding="async" /></span>`;
}

export function renderProjectsSection(): string {
  const isDesktopItem = (p: (typeof projectsData)[number]) =>
    (p as { formFactor?: string }).formFactor === 'desktop';

  const matchesFilter = (p: (typeof projectsData)[number], filter: string) => {
    const cat = p.category.toLowerCase();
    const tags = p.tags.join(' ').toLowerCase();
    if (filter === 'systems') return isDesktopItem(p) || cat.includes('desktop') || cat.includes('game');
    if (filter === 'android') return cat.includes('android') || cat.includes('kmp') || tags.includes('android') || tags.includes('multiplatform');
    if (filter === 'ios-flutter') {
      const isKmp = cat.includes('kmp') || tags.includes('multiplatform');
      return !isKmp && (cat.includes('ios') || cat.includes('flutter') || tags.includes('ios') || tags.includes('swift') || tags.includes('flutter'));
    }
    return false;
  };

  const filters = [
    { label: 'Android & KMP', filter: 'android', count: projectsData.filter((p) => matchesFilter(p, 'android')).length },
    { label: 'iOS & Flutter', filter: 'ios-flutter', count: projectsData.filter((p) => matchesFilter(p, 'ios-flutter')).length },
    { label: 'Desktop & 3D', filter: 'systems', count: projectsData.filter((p) => matchesFilter(p, 'systems')).length },
  ];
  const defaultFilter = filters[0].filter;
  const careerPilotMockups = [
    { idx: 0, label: 'Hero', src: '/assets/career-pilot/mockups/mockup-01-hero-showcase.webp', alt: 'CareerPilot Hero Campaign — 3-phone studio showcase' },
    { idx: 1, label: 'AI Interview', src: '/assets/career-pilot/mockups/mockup-02-interview-coaching.webp', alt: 'CareerPilot AI Interview & Speech Radar mockup' },
    { idx: 2, label: 'ATS & Arena', src: '/assets/career-pilot/mockups/mockup-03-ats-arena.webp', alt: 'CareerPilot ATS Resume Studio & Coding Arena mockup' },
    { idx: 3, label: 'Full Suite', src: '/assets/career-pilot/mockups/mockup-04-complete-suite.webp', alt: 'CareerPilot Dual-Theme Complete Feature Suite mockup' },
    { idx: 4, label: 'Video & QR', src: '/assets/career-pilot/mockups/mockup-05-video-qr-suite.webp', alt: 'CareerPilot Video Body Language AI & Instant QR Sharing mockup' },
  ];
  const localFileAgentMockups = [
    { idx: 0, label: 'Hero', src: '/assets/local-file-agent/mockups/mockup-01-hero-showcase.webp', alt: 'Local File Agent Hero Campaign — Windows Desktop AI Search' },
    { idx: 1, label: 'RAG & OCR', src: '/assets/local-file-agent/mockups/mockup-02-rag-ocr-workspace.webp', alt: 'Local File Agent Hybrid Semantic Search & RTL Workspace mockup' },
  ];
  const doomsCountdownMockups = [
    { idx: 0, label: 'Hero', src: '/assets/dooms-countdown/mockups/mockup-01-hero-showcase.webp', alt: "Doom's Countdown Hero Campaign — 3D Action Game Showcase" },
    { idx: 1, label: 'Combat', src: '/assets/dooms-countdown/mockups/mockup-02-combat-arena.webp', alt: "Doom's Countdown Combat, Dungeon Arena & Boss Encounters mockup" },
  ];
  const ticTacToeMockups = [
    { idx: 0, label: 'Hero', src: '/assets/tic-tac-toe/mockups/mockup-01-hero-showcase.webp', alt: 'Tic-Tac-Toe Neon Hero Campaign — Client & Server Showcase' },
    { idx: 1, label: 'AI & Arena', src: '/assets/tic-tac-toe/mockups/mockup-02-ai-multiplayer.webp', alt: 'Tic-Tac-Toe Minimax AI & Real-Time Online Arena mockup' },
    { idx: 2, label: 'Server Ops', src: '/assets/tic-tac-toe/mockups/mockup-03-themes-server.webp', alt: 'Tic-Tac-Toe Live Server Telemetry, Replays & Neon Themes mockup' },
  ];

  return `
    <!-- Part A: Sticky 3D Stacking Flagship Chapters -->
    <section id="work-stack" class="stack-section" aria-label="Flagship projects">
      <div class="studio-wrap stack-head" data-enter>
        <h2 class="stack-heading">Selected work.</h2>
        <p class="stack-lead">Four flagship builds across native mobile, offline desktop AI, real-time 3D, and multiplayer sockets.</p>
      </div>

      <div class="studio-wrap stack-deck">
        <!-- Sheet 1: CareerPilot (Deep Obsidian) -->
        <article class="stack-sheet sheet-dark">
          <div class="sheet-copy">
            <div class="sheet-title-row">
              ${renderProjectLogo('career-pilot', '/assets/logos/projects/career-pilot.webp', 'CareerPilot', 'sheet-logo')}
              <h3>CareerPilot</h3>
            </div>
            <p class="sheet-cat">Android Native · Kotlin · Jetpack Compose · MediaPipe AI</p>
            <p class="sheet-desc">On-device video body language coaching, Gemini Flash mock interviews, ATS resume optimization, and multiplayer coding arenas in a multi-module MVI architecture.</p>
            <div class="sheet-actions">
              <button type="button" class="ap-btn ap-btn-primary" data-open-modal="career-pilot">View Case Study</button>
              <a href="https://github.com/Career-Pilot-ITI/Career-Pilot-Android" target="_blank" rel="noopener" class="ap-link">GitHub ${iconSvg('arrow-up-right', { size: 15 })}</a>
            </div>
          </div>

          <div class="sheet-media sheet-media-mockup" data-mockup-switcher>
            <div
              class="sheet-mockup-frame"
              id="cp-sheet-mockup-frame"
              data-open-modal="career-pilot"
              data-initial-index="0"
              role="button"
              tabindex="0"
              aria-label="Inspect CareerPilot showcase mockups"
            >
              <img
                class="sheet-mockup-img"
                id="cp-sheet-mockup-img"
                src="${careerPilotMockups[0].src}"
                alt="${careerPilotMockups[0].alt}"
                loading="lazy"
                decoding="async"
              />
              <span class="sheet-mockup-badge" aria-hidden="true">
                Inspect all 35 screens &amp; mockups ${iconSvg('arrow-up-right', { size: 13 })}
              </span>
            </div>
            <div class="sheet-mockup-tabs" role="tablist" aria-label="CareerPilot showcase mockups">
              ${careerPilotMockups
                .map(
                  (m, i) => `
                  <button
                    type="button"
                    role="tab"
                    class="sheet-mockup-tab${i === 0 ? ' active' : ''}"
                    aria-selected="${i === 0}"
                    data-mockup-idx="${m.idx}"
                    data-mockup-src="${m.src}"
                    data-mockup-alt="${m.alt}"
                  >${m.label}</button>
                `
                )
                .join('')}
            </div>
          </div>
        </article>

        <!-- Sheet 2: Local File Agent (Soft Titanium Light) -->
        <article class="stack-sheet sheet-light">
          <div class="sheet-copy">
            <div class="sheet-title-row">
              ${renderProjectLogo('local-file-agent', '/assets/logos/projects/local-file-agent.svg', 'Local File Agent', 'sheet-logo')}
              <h3>Local File Agent</h3>
            </div>
            <p class="sheet-cat">Windows Desktop · C# / .NET 10 · WPF · Ollama</p>
            <p class="sheet-desc">Air-gapped, Arabic-first semantic and visual OCR search agent over local PDFs, DOCX files, and scanned archives — powered by hybrid RAG with zero cloud dependency.</p>
            <div class="sheet-actions">
              <button type="button" class="ap-btn ap-btn-primary" data-open-modal="local-file-agent">View Case Study</button>
              <a href="https://github.com/Hazem-0/Local-File-Agent" target="_blank" rel="noopener" class="ap-link">GitHub ${iconSvg('arrow-up-right', { size: 15 })}</a>
            </div>
          </div>

          <div class="sheet-media sheet-media-mockup" data-mockup-switcher>
            <div
              class="sheet-mockup-frame"
              id="lfa-sheet-mockup-frame"
              data-open-modal="local-file-agent"
              data-initial-index="0"
              role="button"
              tabindex="0"
              aria-label="Inspect Local File Agent showcase mockups"
            >
              <img
                class="sheet-mockup-img"
                id="lfa-sheet-mockup-img"
                src="${localFileAgentMockups[0].src}"
                alt="${localFileAgentMockups[0].alt}"
                loading="lazy"
                decoding="async"
              />
              <span class="sheet-mockup-badge" aria-hidden="true">
                Inspect all 4 screens &amp; mockups ${iconSvg('arrow-up-right', { size: 13 })}
              </span>
            </div>
            <div class="sheet-mockup-tabs" role="tablist" aria-label="Local File Agent showcase mockups">
              ${localFileAgentMockups
                .map(
                  (m, i) => `
                  <button
                    type="button"
                    role="tab"
                    class="sheet-mockup-tab${i === 0 ? ' active' : ''}"
                    aria-selected="${i === 0}"
                    data-mockup-idx="${m.idx}"
                    data-mockup-src="${m.src}"
                    data-mockup-alt="${m.alt}"
                  >${m.label}</button>
                `
                )
                .join('')}
            </div>
          </div>
        </article>

        <!-- Sheet 3: Doom's Countdown (3D Action Game) -->
        <article class="stack-sheet sheet-dark sheet-game">
          <div class="sheet-copy">
            <div class="sheet-title-row">
              ${renderProjectLogo('dooms-countdown', '/assets/logos/projects/dooms-countdown.webp', "Doom's Countdown", 'sheet-logo')}
              <h3>Doom’s Countdown</h3>
            </div>
            <p class="sheet-cat">3D Action Game · Unity · C# · Shader VFX</p>
            <p class="sheet-desc">Third-person combat game built with custom melee controllers, enemy wave AI state machines, cutscene sequencing, and real-time dungeon slash shaders.</p>
            <div class="sheet-actions">
              <button type="button" class="ap-btn ap-btn-primary" data-open-video="dooms-countdown">${iconSvg('play', { size: 14 })} Watch Gameplay</button>
              <button type="button" class="ap-btn ap-btn-outline" data-open-modal="dooms-countdown">Screenshots</button>
              <a href="https://github.com/Hazem-0/Dooms-Countdown" target="_blank" rel="noopener" class="ap-link">GitHub ${iconSvg('arrow-up-right', { size: 15 })}</a>
            </div>
          </div>

          <div class="sheet-media sheet-media-mockup" data-mockup-switcher>
            <div
              class="sheet-mockup-frame"
              id="dc-sheet-mockup-frame"
              data-open-modal="dooms-countdown"
              data-initial-index="0"
              role="button"
              tabindex="0"
              aria-label="Inspect Doom's Countdown showcase mockups"
            >
              <img
                class="sheet-mockup-img"
                id="dc-sheet-mockup-img"
                src="${doomsCountdownMockups[0].src}"
                alt="${doomsCountdownMockups[0].alt}"
                loading="lazy"
                decoding="async"
              />
              <span class="sheet-mockup-badge" aria-hidden="true">
                Inspect all 6 screens &amp; mockups ${iconSvg('arrow-up-right', { size: 13 })}
              </span>
            </div>
            <div class="sheet-mockup-tabs" role="tablist" aria-label="Doom's Countdown showcase mockups">
              ${doomsCountdownMockups
                .map(
                  (m, i) => `
                  <button
                    type="button"
                    role="tab"
                    class="sheet-mockup-tab${i === 0 ? ' active' : ''}"
                    aria-selected="${i === 0}"
                    data-mockup-idx="${m.idx}"
                    data-mockup-src="${m.src}"
                    data-mockup-alt="${m.alt}"
                  >${m.label}</button>
                `
                )
                .join('')}
            </div>
          </div>
        </article>

        <!-- Sheet 4: Tic-Tac-Toe Neon Arena (Desktop & Sockets) -->
        <article class="stack-sheet sheet-dark sheet-neon">
          <div class="sheet-copy">
            <div class="sheet-title-row">
              ${renderProjectLogo('tic-tac-toe', '/assets/logos/projects/tic-tac-toe.webp', 'Tic-Tac-Toe Neon Arena', 'sheet-logo')}
              <h3>Tic-Tac-Toe Neon Arena</h3>
            </div>
            <p class="sheet-cat">Desktop &amp; Sockets · Java · JavaFX · Apache Derby</p>
            <p class="sheet-desc">Client-server desktop arena featuring an unbeatable Minimax AI across 3 tiers, live TCP matchmaking &amp; leaderboard, binary match replay recordings, 3 neon themes, and a real-time Server Admin Dashboard.</p>
            <div class="sheet-actions">
              <button type="button" class="ap-btn ap-btn-primary" data-open-modal="tic-tac-toe">View Case Study</button>
              <a href="https://github.com/Hazem-0/TicTacToe-Client" target="_blank" rel="noopener" class="ap-link">GitHub ${iconSvg('arrow-up-right', { size: 15 })}</a>
            </div>
          </div>

          <div class="sheet-media sheet-media-mockup" data-mockup-switcher>
            <div
              class="sheet-mockup-frame"
              id="ttt-sheet-mockup-frame"
              data-open-modal="tic-tac-toe"
              data-initial-index="0"
              role="button"
              tabindex="0"
              aria-label="Inspect Tic-Tac-Toe Neon Arena showcase mockups"
            >
              <img
                class="sheet-mockup-img"
                id="ttt-sheet-mockup-img"
                src="${ticTacToeMockups[0].src}"
                alt="${ticTacToeMockups[0].alt}"
                loading="lazy"
                decoding="async"
              />
              <span class="sheet-mockup-badge" aria-hidden="true">
                Inspect all 14 screens &amp; mockups ${iconSvg('arrow-up-right', { size: 13 })}
              </span>
            </div>
            <div class="sheet-mockup-tabs" role="tablist" aria-label="Tic-Tac-Toe showcase mockups">
              ${ticTacToeMockups
                .map(
                  (m, i) => `
                  <button
                    type="button"
                    role="tab"
                    class="sheet-mockup-tab${i === 0 ? ' active' : ''}"
                    aria-selected="${i === 0}"
                    data-mockup-idx="${m.idx}"
                    data-mockup-src="${m.src}"
                    data-mockup-alt="${m.alt}"
                  >${m.label}</button>
                `
                )
                .join('')}
            </div>
          </div>
        </article>
      </div>
    </section>

    <!-- Part B: 3-Col Shipped Work Gallery -->
    <section id="projects-gallery" class="gallery-section">
      <div class="studio-wrap">
        <div class="gallery-head" data-enter>
          <h2>More shipped work.</h2>
          <div class="gallery-filters" role="group" aria-label="Filter projects by domain">
            ${filters
              .map(
                (f, i) => `
                <button
                  type="button"
                  class="gf-btn${i === 0 ? ' active' : ''}"
                  data-filter="${f.filter}"
                  aria-pressed="${i === 0}"
                >${f.label} <span>${f.count}</span></button>
              `
              )
              .join('')}
          </div>
        </div>

        <div class="gallery-grid" id="projects-grid" data-enter>
          ${projectsData
            .map((p) => {
              const formFactor = (p as { formFactor?: string }).formFactor === 'desktop' ? 'desktop' : 'mobile';

              return `
                <article
                  class="gal-tile"
                  data-project-id="${p.id}"
                  data-category="${p.category.toLowerCase()}"
                  data-tags="${p.tags.join(' ').toLowerCase()}"
                  data-form-factor="${formFactor}"
                  data-open-modal="${p.id}"
                  role="button"
                  tabindex="0"
                  ${!matchesFilter(p, defaultFilter) ? 'hidden' : ''}
                >
                  <div class="gal-top">
                    ${renderProjectLogo(p.id, (p as { logo?: string }).logo, p.title, 'gal-logo')}
                    <span class="gal-year">${p.timeframe}</span>
                  </div>
                  <h3>${p.title}</h3>
                  <p class="gal-cat">${p.category}</p>
                  <p class="gal-desc">${p.description}</p>
                  <div class="gal-tags">
                    ${p.tags.slice(0, 3).map((t) => `<span>${t}</span>`).join('')}
                  </div>
                  <div class="gal-foot">
                    <span class="gal-more">Case study ${iconSvg('arrow-right', { size: 13 })}</span>
                    <a href="${p.github}" target="_blank" rel="noopener" class="gal-gh" onclick="event.stopPropagation()">GitHub ↗</a>
                  </div>
                </article>
              `;
            })
            .join('')}
        </div>
      </div>
    </section>
  `;
}

export function initProjectsEvents(): void {
  const filterBtns = document.querySelectorAll<HTMLButtonElement>('.gf-btn');
  const tiles = document.querySelectorAll<HTMLElement>('.gal-tile');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = (btn.getAttribute('data-filter') || 'android').toLowerCase();
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', String(active));
      });

      tiles.forEach((tile) => {
        const cat = tile.getAttribute('data-category') || '';
        const tags = tile.getAttribute('data-tags') || '';
        const formFactor = tile.getAttribute('data-form-factor') || 'mobile';

        let match = false;
        if (filter === 'systems') match = formFactor === 'desktop' || cat.includes('desktop') || cat.includes('game');
        else if (filter === 'android') match = cat.includes('android') || cat.includes('kmp') || tags.includes('android') || tags.includes('multiplatform');
        else if (filter === 'ios-flutter') {
          const isKmp = cat.includes('kmp') || tags.includes('multiplatform');
          match = !isKmp && (cat.includes('ios') || cat.includes('flutter') || tags.includes('ios') || tags.includes('swift') || tags.includes('flutter'));
        }

        tile.hidden = !match;
      });
    });
  });

  document.querySelectorAll<HTMLElement>('[data-mockup-switcher]').forEach((switcher) => {
    const mockupTabs = switcher.querySelectorAll<HTMLButtonElement>('.sheet-mockup-tab');
    const mockupFrame = switcher.querySelector<HTMLElement>('.sheet-mockup-frame');
    const mockupImg = switcher.querySelector<HTMLImageElement>('.sheet-mockup-img');

    mockupTabs.forEach((tab) => {
      tab.addEventListener('click', (e) => {
        e.stopPropagation();
        const idx = tab.getAttribute('data-mockup-idx') || '0';
        const src = tab.getAttribute('data-mockup-src') || '';
        const alt = tab.getAttribute('data-mockup-alt') || '';
        if (mockupImg && src) {
          mockupImg.src = src;
          mockupImg.alt = alt;
        }
        if (mockupFrame) {
          mockupFrame.setAttribute('data-initial-index', idx);
        }
        mockupTabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle('active', active);
          t.setAttribute('aria-selected', String(active));
        });
      });
    });
  });

  document.querySelectorAll<HTMLElement>('[data-open-modal]').forEach((el) => {
    el.addEventListener('click', (e) => {
      if ((e.target as HTMLElement)?.closest('a')) return;
      e.stopPropagation();
      const id = el.getAttribute('data-open-modal');
      const idxAttr = el.getAttribute('data-initial-index');
      const initialIndex = idxAttr !== null ? Number(idxAttr) : undefined;
      if (id) openProjectModal(id, initialIndex !== undefined ? { initialIndex } : undefined);
    });
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const id = el.getAttribute('data-open-modal');
        const idxAttr = el.getAttribute('data-initial-index');
        const initialIndex = idxAttr !== null ? Number(idxAttr) : undefined;
        if (id) openProjectModal(id, initialIndex !== undefined ? { initialIndex } : undefined);
      }
    });
  });

  document.querySelectorAll<HTMLElement>('[data-open-video]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = el.getAttribute('data-open-video');
      if (id) openProjectModal(id, { autoplayVideo: true });
    });
  });
}
