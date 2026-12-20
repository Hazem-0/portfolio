// Skills Section — Interactive Skills Explorer backed by real CV & GitHub projects
import projectsData from '../content/projects.json';
import { openProjectModal } from './ProjectModal';
import { playTapSound } from '../utils/audio';
import { iconSvg } from '../utils/icons';

interface SkillEntry {
  id: string;
  name: string;
  summary: string;
  core?: boolean;
  projects: string[];
  externalUrl?: string;
  externalLabel?: string;
}

interface SkillDomain {
  id: string;
  title: string;
  badge: string;
  badgeColor: string;
  accent: string;
  skills: SkillEntry[];
}

const SKILL_DOMAINS: SkillDomain[] = [
  {
    id: 'languages',
    title: 'Languages',
    badge: 'Languages',
    badgeColor: 'blue',
    accent: '#38BDF8',
    skills: [
      {
        id: 'kotlin',
        name: 'Kotlin',
        core: true,
        summary: 'Primary language for Native Android, Kotlin Multiplatform (KMP), and Coroutines/Flow.',
        projects: ['career-pilot', 'dukkan', 'newspulse', 'tempsphere'],
      },
      {
        id: 'java',
        name: 'Java',
        core: true,
        summary: 'OOP, Android SDK, RxJava, JavaFX, and concurrent socket-based desktop apps.',
        projects: ['piatto'],
      },
      {
        id: 'swift',
        name: 'Swift',
        core: true,
        summary: 'Native iOS development with SwiftUI, UIKit, Combine, and async/await networking.',
        projects: ['weatherlens', 'sportix'],
      },
      {
        id: 'dart',
        name: 'Dart',
        core: true,
        summary: 'Cross-platform Flutter apps with BLoC/Cubit state management and Firebase.',
        projects: ['summaquest', 'nile', 'cognorise'],
      },
      {
        id: 'csharp',
        name: 'C#',
        core: true,
        summary: '.NET 10 Windows desktop apps (WPF) and Unity 3D gameplay architecture.',
        projects: ['local-file-agent', 'dooms-countdown'],
      },
      {
        id: 'cpp',
        name: 'C++',
        summary: 'Data structures, algorithms, competitive problem solving, and SFML apps.',
        projects: [],
        externalUrl: 'https://github.com/Hazem-0/chicken-invaders',
        externalLabel: 'Chicken Invaders (SFML)',
      },
      {
        id: 'python',
        name: 'Python',
        summary: 'AI/NLP pipelines, scripting, and mentoring students at DEMI iSchool.',
        projects: ['summaquest'],
      },
      {
        id: 'typescript',
        name: 'TypeScript / JS',
        summary: 'Interactive web interfaces, Vite bundling, and type-safe tooling.',
        projects: [],
        externalUrl: 'https://github.com/Hazem-0/portfolio',
        externalLabel: 'This Portfolio (Vite + TS)',
      },
      {
        id: 'sql',
        name: 'SQL',
        summary: 'Schema design, relational queries, SQLite FTS5 indexing, and offline caches.',
        projects: ['local-file-agent', 'newspulse', 'tempsphere'],
      },
    ],
  },
  {
    id: 'mobile',
    title: 'Mobile & Cross-Platform',
    badge: 'Mobile',
    badgeColor: 'green',
    accent: '#10B981',
    skills: [
      {
        id: 'android-sdk',
        name: 'Android SDK',
        core: true,
        summary: 'Activity/Fragment lifecycle, permissions, location services, and background jobs.',
        projects: ['career-pilot', 'dukkan', 'tempsphere', 'piatto'],
      },
      {
        id: 'jetpack-compose',
        name: 'Jetpack Compose',
        core: true,
        summary: 'Declarative Android UI, state hoisting, Material 3, and custom animations.',
        projects: ['career-pilot', 'dukkan', 'newspulse', 'tempsphere'],
      },
      {
        id: 'kmp',
        name: 'Kotlin Multiplatform (KMP)',
        core: true,
        summary: 'Shared business logic, networking, persistence, and Compose Multiplatform across Android & iOS.',
        projects: ['newspulse'],
      },
      {
        id: 'flutter',
        name: 'Flutter',
        core: true,
        summary: 'Cross-platform UI architecture, responsive layouts, and Firebase integration.',
        projects: ['summaquest', 'nile', 'cognorise'],
      },
      {
        id: 'swiftui',
        name: 'SwiftUI',
        core: true,
        summary: 'Declarative iOS views, adaptive day/night themes, and CoreLocation integration.',
        projects: ['weatherlens'],
      },
      {
        id: 'uikit',
        name: 'UIKit',
        summary: 'Storyboards/XIBs, custom table/collection cells, and MVP navigation flows.',
        projects: ['sportix'],
      },
      {
        id: 'xml-navigation',
        name: 'XML Views & Navigation',
        summary: 'Classic Android View layouts and Jetpack Navigation Component.',
        projects: ['piatto'],
      },
      {
        id: 'workmanager',
        name: 'WorkManager & AlarmManager',
        summary: 'Reliable scheduled background sync and exact local weather alerts.',
        projects: ['tempsphere'],
      },
    ],
  },
  {
    id: 'systems',
    title: 'Desktop, AI & Interactive',
    badge: 'Systems & AI',
    badgeColor: 'cyan',
    accent: '#06B6D4',
    skills: [
      {
        id: 'dotnet-wpf',
        name: '.NET 10 & WPF',
        core: true,
        summary: 'Native RTL Windows desktop UI, MVVM command bindings, and two-process worker isolation.',
        projects: ['local-file-agent'],
      },
      {
        id: 'ollama-llms',
        name: 'Ollama & Local LLMs',
        core: true,
        summary: 'Air-gapped local model orchestration, document summarization, and grounded agent loops.',
        projects: ['local-file-agent', 'summaquest'],
      },
      {
        id: 'hybrid-rag',
        name: 'Hybrid RAG & Vector Search',
        core: true,
        summary: 'Reciprocal Rank Fusion combining SQLite FTS5 lexical search with BGE-M3 cosine embeddings.',
        projects: ['local-file-agent'],
      },
      {
        id: 'ocr-pipelines',
        name: 'OCR Pipelines',
        summary: 'Two-tier Windows Media OCR + neural GLM-OCR escalation with perceptual image deduplication.',
        projects: ['local-file-agent'],
      },
      {
        id: 'unity-3d',
        name: 'Unity 3D',
        summary: 'Third-person character controllers, enemy wave AI, cutscene sequencing, and shader VFX.',
        projects: ['dooms-countdown'],
      },
      {
        id: 'javafx-sockets',
        name: 'JavaFX & Sockets',
        summary: 'Multi-client TCP sockets, real-time state exchange, and JavaFX desktop UI.',
        projects: [],
        externalUrl: 'https://github.com/Hazem-0/TicTacToe-Client',
        externalLabel: 'Tic-Tac-Toe Multiplayer',
      },
      {
        id: 'godot',
        name: 'Godot Engine',
        summary: 'Interactive game projects and hands-on student mentoring at DEMI iSchool.',
        projects: [],
      },
    ],
  },
  {
    id: 'architecture',
    title: 'Architecture & Async',
    badge: 'Architecture',
    badgeColor: 'purple',
    accent: '#A78BFA',
    skills: [
      {
        id: 'clean-arch',
        name: 'Clean Architecture',
        core: true,
        summary: 'Strict Domain / Data / Presentation boundaries with framework-independent use cases.',
        projects: ['career-pilot', 'dukkan', 'newspulse', 'tempsphere', 'piatto'],
      },
      {
        id: 'multi-module',
        name: 'Multi-Module Architecture',
        summary: 'Feature and core module separation for scalable builds and isolated responsibilities.',
        projects: ['career-pilot', 'dukkan', 'newspulse', 'local-file-agent'],
      },
      {
        id: 'mvvm-mvi-mvp',
        name: 'MVVM / MVI / MVP',
        core: true,
        summary: 'Unidirectional state flows, ViewModels, and testable presenters across mobile and desktop.',
        projects: ['newspulse', 'tempsphere', 'piatto', 'weatherlens', 'sportix'],
      },
      {
        id: 'coroutines-flow',
        name: 'Coroutines & Flow',
        core: true,
        summary: 'Structured concurrency, StateFlow/SharedFlow, and reactive offline-first streams.',
        projects: ['newspulse', 'tempsphere'],
      },
      {
        id: 'hilt-koin',
        name: 'Hilt & Koin DI',
        core: true,
        summary: 'Compile-time Dagger-Hilt and KMP-friendly Koin dependency injection graphs.',
        projects: ['career-pilot', 'dukkan', 'newspulse', 'tempsphere'],
      },
      {
        id: 'bloc-cubit',
        name: 'BLoC / Cubit',
        summary: 'Predictable event-driven and cubit state management in Flutter applications.',
        projects: ['summaquest', 'nile'],
      },
      {
        id: 'rx',
        name: 'RxJava & RxSwift',
        summary: 'Reactive streams, scheduler threading, and disposable lifecycle management.',
        projects: ['piatto', 'sportix'],
      },
      {
        id: 'swift-concurrency',
        name: 'Swift Concurrency & Combine',
        summary: 'Modern Swift async/await networking and @Published reactive UI state.',
        projects: ['weatherlens'],
      },
    ],
  },
  {
    id: 'data',
    title: 'Data, APIs & Storage',
    badge: 'Data & APIs',
    badgeColor: 'amber',
    accent: '#F59E0B',
    skills: [
      {
        id: 'rest-json',
        name: 'REST APIs & JSON',
        core: true,
        summary: 'Resilient API consumption, DTO mapping, and offline fallback caching.',
        projects: ['newspulse', 'tempsphere', 'piatto', 'weatherlens', 'sportix'],
      },
      {
        id: 'graphql',
        name: 'GraphQL',
        summary: 'Typed GraphQL queries and Shopify Storefront integrations via Apollo Kotlin.',
        projects: ['dukkan'],
      },
      {
        id: 'ktor',
        name: 'Ktor',
        summary: 'Cross-platform HTTP client and serialization shared across Android and iOS.',
        projects: ['career-pilot', 'newspulse'],
      },
      {
        id: 'retrofit-alamofire',
        name: 'Retrofit & Alamofire',
        summary: 'Type-safe REST clients for native Android and iOS apps.',
        projects: ['tempsphere', 'piatto', 'sportix'],
      },
      {
        id: 'room-db',
        name: 'Room DB',
        core: true,
        summary: 'Offline-first SQLite DAO layer with reactive Flow queries.',
        projects: ['dukkan', 'newspulse', 'tempsphere', 'piatto'],
      },
      {
        id: 'sqlite-fts5',
        name: 'SQLite & FTS5',
        summary: 'WAL-mode full-text trigram indexing and embedded local vector tables.',
        projects: ['local-file-agent'],
      },
      {
        id: 'coredata',
        name: 'CoreData',
        summary: 'Native iOS object graph and offline favorites storage.',
        projects: ['sportix'],
      },
      {
        id: 'firebase',
        name: 'Firebase',
        summary: 'Authentication, Cloud Firestore realtime sync, and cloud messaging.',
        projects: ['dukkan', 'nile', 'piatto', 'summaquest'],
      },
    ],
  },
  {
    id: 'tools',
    title: 'CS Core, Testing & Workflow',
    badge: 'Core & Tools',
    badgeColor: 'blue',
    accent: '#60A5FA',
    skills: [
      {
        id: 'oop-solid',
        name: 'OOP & SOLID',
        core: true,
        summary: 'Modular, extensible object-oriented software design principles.',
        projects: ['local-file-agent', 'newspulse', 'tempsphere'],
      },
      {
        id: 'design-patterns',
        name: 'Design Patterns',
        summary: 'Repository, Observer, Strategy, Factory, and Dependency Injection patterns.',
        projects: ['local-file-agent', 'piatto', 'sportix'],
      },
      {
        id: 'dsa',
        name: 'Data Structures & Algorithms',
        summary: 'Complexity-aware indexing, retrieval fusion, and algorithmic problem solving.',
        projects: ['local-file-agent'],
      },
      {
        id: 'unit-testing',
        name: 'Unit Testing (JUnit / MockK / Mockito)',
        core: true,
        summary: 'Deterministic ViewModel, coroutine Flow, and business logic test suites.',
        projects: ['newspulse', 'tempsphere'],
      },
      {
        id: 'git-flow',
        name: 'Git & GitHub Flow',
        core: true,
        summary: 'Feature branches, clean commit history, pull requests, and collaborative workflows.',
        projects: ['local-file-agent', 'newspulse', 'dooms-countdown'],
      },
      {
        id: 'cicd-vercel',
        name: 'CI/CD & Vercel',
        summary: 'Automated builds, preview deployments, and zero-downtime production releases.',
        projects: [],
        externalUrl: 'https://github.com/Hazem-0/portfolio',
        externalLabel: 'Portfolio Pipeline',
      },
      {
        id: 'ides',
        name: 'Android Studio & Xcode',
        summary: 'Native profiling, layout inspection, emulators, and device debugging.',
        projects: ['newspulse', 'tempsphere', 'weatherlens', 'sportix'],
      },
      {
        id: 'postman-figma',
        name: 'Postman & Figma',
        summary: 'API verification, request collections, and accurate UI handoff.',
        projects: ['nile', 'piatto', 'tempsphere'],
      },
    ],
  },
];

interface FlattenedSkill extends SkillEntry {
  domainId: string;
  domainTitle: string;
  domainBadge: string;
  domainBadgeColor: string;
  accent: string;
}

const ALL_SKILLS: FlattenedSkill[] = SKILL_DOMAINS.flatMap(domain =>
  domain.skills.map(skill => ({
    ...skill,
    domainId: domain.id,
    domainTitle: domain.title,
    domainBadge: domain.badge,
    domainBadgeColor: domain.badgeColor,
    accent: domain.accent,
  }))
);

function renderSpotlightContent(skill: FlattenedSkill): string {
  const matchedProjects = skill.projects
    .map(id => projectsData.find(p => p.id === id))
    .filter((p): p is (typeof projectsData)[number] => Boolean(p));

  const projectLinksHtml = matchedProjects.map(p => `
    <button type="button" class="skill-project-pill" data-open-skill-project="${p.id}">
      <span>${p.title}</span>
      ${iconSvg('arrow-up-right', { size: 12 })}
    </button>
  `).join('');

  const externalHtml = skill.externalUrl ? `
    <a href="${skill.externalUrl}" target="_blank" rel="noopener" class="skill-project-pill external">
      <span>${skill.externalLabel || 'GitHub'}</span>
      ${iconSvg('external-link', { size: 12 })}
    </a>
  ` : '';

  const linksMarkup = (projectLinksHtml || externalHtml)
    ? `<span class="skill-spotlight-links-label">Applied in</span>${projectLinksHtml}${externalHtml}`
    : `<span class="skill-spotlight-links-label muted">Used in teaching &amp; hands-on mentoring</span>`;

  return `
    <div class="skill-spotlight-info">
      <div class="skill-spotlight-head">
        <span class="skill-spotlight-dot" style="background: ${skill.accent};" aria-hidden="true"></span>
        <h3 class="skill-spotlight-name">${skill.name}</h3>
        ${skill.core ? `<span class="skill-core-tag">Core</span>` : ''}
        <span class="pill-badge ${skill.domainBadgeColor}">${skill.domainBadge}</span>
      </div>
      <p class="skill-spotlight-summary">${skill.summary}</p>
    </div>
    <div class="skill-spotlight-links">
      ${linksMarkup}
    </div>
  `;
}

export function renderSkillsSection(): string {
  const defaultSkill = ALL_SKILLS[0];
  const totalCount = ALL_SKILLS.length;

  return `
    <section id="skills" class="section-wrapper container">
      <div class="section-header">
        <div class="section-header-top">
          <span class="pill-badge blue">
            ${iconSvg('wrench', { size: 13, className: 'badge-icon' })}
            TECHNICAL STACK
          </span>
          <div class="section-header-rule" aria-hidden="true"></div>
        </div>
        <h2 class="section-title">Tech Stack &amp; Capabilities</h2>
        <p class="section-subtitle">Browse or search by domain — click any skill to see how I use it and jump straight to the shipped projects behind it.</p>
      </div>

      <!-- Interactive Filter & Search Toolbar -->
      <div class="skills-toolbar">
        <div class="skills-filter-bar" role="tablist" aria-label="Filter skills by domain">
          <button type="button" class="skills-filter-btn active" data-skill-domain="all" role="tab" aria-selected="true">
            <span>All</span>
            <span class="filter-count-badge">${totalCount}</span>
          </button>
          ${SKILL_DOMAINS.map(domain => `
            <button type="button" class="skills-filter-btn" data-skill-domain="${domain.id}" role="tab" aria-selected="false">
              <span>${domain.badge}</span>
              <span class="filter-count-badge">${domain.skills.length}</span>
            </button>
          `).join('')}
        </div>

        <div class="skills-search-box">
          <span class="skills-search-icon" aria-hidden="true">${iconSvg('search', { size: 15 })}</span>
          <input
            id="skills-search-input"
            class="skills-search-input"
            type="search"
            placeholder="Search skills (e.g. Kotlin, RAG, SwiftUI)..."
            aria-label="Search skills"
            autocomplete="off"
          />
          <button type="button" id="skills-search-clear" class="skills-search-clear" aria-label="Clear search" hidden>
            ${iconSvg('x', { size: 14 })}
          </button>
        </div>
      </div>

      <!-- Live Skill Spotlight / Inspector Strip -->
      <div class="skill-spotlight-bar" id="skill-spotlight-bar" style="--skill-accent: ${defaultSkill.accent};" aria-live="polite">
        ${renderSpotlightContent(defaultSkill)}
      </div>

      <!-- Domain Cards Matrix -->
      <div class="skills-explorer-grid" id="skills-grid">
        ${SKILL_DOMAINS.map(domain => `
          <div class="skill-domain-card spotlight-card" data-domain-card="${domain.id}" style="--domain-accent: ${domain.accent};">
            <div class="spotlight-overlay"></div>
            <div class="skill-domain-header">
              <div class="skill-domain-title-group">
                <span class="skill-domain-dot" style="background: ${domain.accent};" aria-hidden="true"></span>
                <h3 class="skill-domain-title">${domain.title}</h3>
              </div>
              <span class="skill-domain-count" data-domain-count="${domain.id}">${domain.skills.length}</span>
            </div>
            <div class="skill-chips-wrap">
              ${domain.skills.map(skill => {
                const isSelected = skill.id === defaultSkill.id;
                const searchBlob = `${skill.name} ${skill.summary} ${domain.title} ${domain.badge}`.toLowerCase();
                return `
                  <button
                    type="button"
                    class="skill-chip${skill.core ? ' is-core' : ''}${isSelected ? ' active' : ''}"
                    data-skill-id="${skill.id}"
                    data-skill-search="${searchBlob.replace(/"/g, '&quot;')}"
                    style="--skill-accent: ${domain.accent};"
                    aria-pressed="${isSelected}"
                  >
                    <span class="skill-chip-dot" aria-hidden="true"></span>
                    <span>${skill.name}</span>
                  </button>
                `;
              }).join('')}
            </div>
          </div>
        `).join('')}
      </div>

      <!-- Empty Search State -->
      <div class="skills-empty-state" id="skills-empty-state" hidden>
        <p class="skills-empty-text">No skills match "<span id="skills-empty-query"></span>".</p>
        <button type="button" class="skills-reset-btn" id="skills-reset-btn">Reset Search</button>
      </div>
    </section>
  `;
}

export function initSkillsCloudCanvas(): void {
  const filterBtns = Array.from(document.querySelectorAll<HTMLButtonElement>('.skills-filter-btn'));
  const searchInput = document.getElementById('skills-search-input') as HTMLInputElement | null;
  const searchClear = document.getElementById('skills-search-clear') as HTMLButtonElement | null;
  const spotlightBar = document.getElementById('skill-spotlight-bar');
  const grid = document.getElementById('skills-grid');
  const domainCards = Array.from(document.querySelectorAll<HTMLElement>('.skill-domain-card'));
  const skillChips = Array.from(document.querySelectorAll<HTMLButtonElement>('.skill-chip'));
  const emptyState = document.getElementById('skills-empty-state');
  const emptyQuery = document.getElementById('skills-empty-query');
  const resetBtn = document.getElementById('skills-reset-btn');

  if (!spotlightBar || !grid) return;

  let activeDomain = 'all';
  let query = '';

  const bindSpotlightLinks = () => {
    spotlightBar.querySelectorAll<HTMLButtonElement>('[data-open-skill-project]').forEach(btn => {
      btn.addEventListener('click', () => {
        const projectId = btn.getAttribute('data-open-skill-project');
        if (projectId) openProjectModal(projectId);
      });
    });
  };

  const selectSkill = (skillId: string, sound = true) => {
    const skill = ALL_SKILLS.find(s => s.id === skillId);
    if (!skill) return;

    skillChips.forEach(chip => {
      const isMatch = chip.getAttribute('data-skill-id') === skillId;
      chip.classList.toggle('active', isMatch);
      chip.setAttribute('aria-pressed', String(isMatch));
    });

    spotlightBar.style.setProperty('--skill-accent', skill.accent);
    spotlightBar.innerHTML = renderSpotlightContent(skill);
    bindSpotlightLinks();

    if (sound) playTapSound(720, 0.03);
  };

  const applyFilters = () => {
    const q = query.trim().toLowerCase();
    if (searchClear) searchClear.hidden = q.length === 0;

    let totalVisible = 0;
    let firstVisibleSkillId: string | null = null;
    let currentSelectedVisible = false;

    domainCards.forEach(card => {
      const domainId = card.getAttribute('data-domain-card') || '';
      const domainAllowed = activeDomain === 'all' || activeDomain === domainId;
      const chips = Array.from(card.querySelectorAll<HTMLButtonElement>('.skill-chip'));
      let visibleInDomain = 0;

      chips.forEach(chip => {
        const blob = chip.getAttribute('data-skill-search') || '';
        const matches = domainAllowed && (q === '' || blob.includes(q));
        chip.hidden = !matches;
        if (matches) {
          visibleInDomain++;
          totalVisible++;
          if (!firstVisibleSkillId) firstVisibleSkillId = chip.getAttribute('data-skill-id');
          if (chip.classList.contains('active')) currentSelectedVisible = true;
        }
      });

      card.hidden = visibleInDomain === 0;
      const countEl = card.querySelector<HTMLElement>(`[data-domain-count="${domainId}"]`);
      if (countEl) countEl.textContent = String(visibleInDomain);
    });

    const visibleCardsCount = domainCards.filter(c => !c.hidden).length;
    grid.classList.toggle('is-single-col', visibleCardsCount === 1);

    if (emptyState) emptyState.hidden = totalVisible > 0;
    if (emptyQuery) emptyQuery.textContent = query.trim();

    if (!currentSelectedVisible && firstVisibleSkillId) {
      selectSkill(firstVisibleSkillId, false);
    }
  };

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      activeDomain = btn.getAttribute('data-skill-domain') || 'all';
      filterBtns.forEach(b => {
        const isMatch = b === btn;
        b.classList.toggle('active', isMatch);
        b.setAttribute('aria-selected', String(isMatch));
      });
      playTapSound(640, 0.03);
      applyFilters();
    });
  });

  skillChips.forEach(chip => {
    chip.addEventListener('click', () => {
      const id = chip.getAttribute('data-skill-id');
      if (id) selectSkill(id, true);
    });
  });

  searchInput?.addEventListener('input', () => {
    query = searchInput.value;
    applyFilters();
  });

  const resetAll = () => {
    query = '';
    activeDomain = 'all';
    if (searchInput) searchInput.value = '';
    filterBtns.forEach((b, idx) => {
      b.classList.toggle('active', idx === 0);
      b.setAttribute('aria-selected', String(idx === 0));
    });
    applyFilters();
  };

  searchClear?.addEventListener('click', () => {
    query = '';
    if (searchInput) {
      searchInput.value = '';
      searchInput.focus();
    }
    applyFilters();
  });

  resetBtn?.addEventListener('click', resetAll);

  bindSpotlightLinks();
}
