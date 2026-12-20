// Skills Section — Clean, Searchable Skills Matrix (display-only, backed by CV & GitHub)
import { playTapSound } from '../utils/audio';
import { iconSvg } from '../utils/icons';

interface SkillEntry {
  id: string;
  name: string;
  summary: string;
  core?: boolean;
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
      { id: 'kotlin', name: 'Kotlin', core: true, summary: 'Native Android, Kotlin Multiplatform (KMP), and Coroutines/Flow.' },
      { id: 'java', name: 'Java', core: true, summary: 'OOP, Android SDK, RxJava, JavaFX, and concurrent socket apps.' },
      { id: 'swift', name: 'Swift', core: true, summary: 'Native iOS with SwiftUI, UIKit, Combine, and async/await.' },
      { id: 'dart', name: 'Dart', core: true, summary: 'Cross-platform Flutter apps with BLoC/Cubit and Firebase.' },
      { id: 'csharp', name: 'C#', core: true, summary: '.NET 10 Windows desktop (WPF) and Unity 3D gameplay systems.' },
      { id: 'cpp', name: 'C++', summary: 'Data structures, algorithms, problem solving, and SFML.' },
      { id: 'python', name: 'Python', summary: 'AI/NLP pipelines, scripting, and mentoring.' },
      { id: 'typescript', name: 'TypeScript / JS', summary: 'Interactive web UIs, Vite bundling, and type-safe tooling.' },
      { id: 'sql', name: 'SQL', summary: 'Schema design, relational queries, SQLite FTS5, and offline caches.' },
    ],
  },
  {
    id: 'mobile',
    title: 'Mobile & Cross-Platform',
    badge: 'Mobile',
    badgeColor: 'green',
    accent: '#10B981',
    skills: [
      { id: 'android-sdk', name: 'Android SDK', core: true, summary: 'Activity/Fragment lifecycle, permissions, location, and background work.' },
      { id: 'jetpack-compose', name: 'Jetpack Compose', core: true, summary: 'Declarative Android UI, state hoisting, Material 3, and animations.' },
      { id: 'kmp', name: 'Kotlin Multiplatform (KMP)', core: true, summary: 'Shared logic, networking, persistence, and Compose Multiplatform.' },
      { id: 'flutter', name: 'Flutter', core: true, summary: 'Cross-platform UI architecture, responsive layouts, and Firebase.' },
      { id: 'swiftui', name: 'SwiftUI', core: true, summary: 'Declarative iOS views, adaptive themes, and CoreLocation.' },
      { id: 'uikit', name: 'UIKit', summary: 'Storyboards/XIBs, custom cells, and MVP navigation.' },
      { id: 'xml-navigation', name: 'XML Views & Navigation', summary: 'Classic Android View layouts and Navigation Component.' },
      { id: 'workmanager', name: 'WorkManager & AlarmManager', summary: 'Scheduled background sync and exact local alerts.' },
    ],
  },
  {
    id: 'systems',
    title: 'Desktop, AI & Interactive',
    badge: 'Systems & AI',
    badgeColor: 'cyan',
    accent: '#06B6D4',
    skills: [
      { id: 'dotnet-wpf', name: '.NET 10 & WPF', core: true, summary: 'Native RTL Windows desktop UI and two-process isolation.' },
      { id: 'ollama-llms', name: 'Ollama & Local LLMs', core: true, summary: 'Air-gapped local model orchestration and grounded agent loops.' },
      { id: 'hybrid-rag', name: 'Hybrid RAG & Vector Search', core: true, summary: 'Reciprocal Rank Fusion over SQLite FTS5 and BGE-M3 embeddings.' },
      { id: 'ocr-pipelines', name: 'OCR Pipelines', summary: 'Two-tier Windows Media OCR and neural GLM-OCR escalation.' },
      { id: 'unity-3d', name: 'Unity 3D', summary: 'Third-person combat controllers, wave AI, cutscenes, and shaders.' },
      { id: 'javafx-sockets', name: 'JavaFX & Sockets', summary: 'Multi-client TCP sockets and JavaFX desktop UI.' },
      { id: 'godot', name: 'Godot Engine', summary: 'Interactive game projects and student mentoring.' },
    ],
  },
  {
    id: 'architecture',
    title: 'Architecture & Async',
    badge: 'Architecture',
    badgeColor: 'purple',
    accent: '#A78BFA',
    skills: [
      { id: 'clean-arch', name: 'Clean Architecture', core: true, summary: 'Domain / Data / Presentation boundaries.' },
      { id: 'multi-module', name: 'Multi-Module Architecture', summary: 'Feature and core module separation for scalable builds.' },
      { id: 'mvvm-mvi-mvp', name: 'MVVM / MVI / MVP', core: true, summary: 'Unidirectional state flows and testable presenters.' },
      { id: 'coroutines-flow', name: 'Coroutines & Flow', core: true, summary: 'Structured concurrency and reactive StateFlow/SharedFlow.' },
      { id: 'hilt-koin', name: 'Hilt & Koin DI', core: true, summary: 'Dagger-Hilt and KMP-friendly Koin dependency injection.' },
      { id: 'bloc-cubit', name: 'BLoC / Cubit', summary: 'Predictable state management in Flutter.' },
      { id: 'rx', name: 'RxJava & RxSwift', summary: 'Reactive streams and scheduler threading.' },
      { id: 'swift-concurrency', name: 'Swift Concurrency & Combine', summary: 'Modern Swift async/await and @Published state.' },
    ],
  },
  {
    id: 'data',
    title: 'Data, APIs & Storage',
    badge: 'Data & APIs',
    badgeColor: 'amber',
    accent: '#F59E0B',
    skills: [
      { id: 'rest-json', name: 'REST APIs & JSON', core: true, summary: 'Resilient API consumption and DTO mapping.' },
      { id: 'graphql', name: 'GraphQL', summary: 'Typed Shopify Storefront GraphQL queries via Apollo Kotlin.' },
      { id: 'ktor', name: 'Ktor', summary: 'Cross-platform HTTP client and serialization.' },
      { id: 'retrofit-alamofire', name: 'Retrofit & Alamofire', summary: 'Type-safe REST clients for Android and iOS.' },
      { id: 'room-db', name: 'Room DB', core: true, summary: 'Offline-first SQLite DAO layer with reactive Flow.' },
      { id: 'sqlite-fts5', name: 'SQLite & FTS5', summary: 'WAL-mode trigram indexing and embedded vector tables.' },
      { id: 'coredata', name: 'CoreData', summary: 'Native iOS object graph and offline persistence.' },
      { id: 'firebase', name: 'Firebase', summary: 'Auth, Cloud Firestore, and Cloud Messaging.' },
    ],
  },
  {
    id: 'tools',
    title: 'CS Core, Testing & Workflow',
    badge: 'Core & Tools',
    badgeColor: 'blue',
    accent: '#60A5FA',
    skills: [
      { id: 'oop-solid', name: 'OOP & SOLID', core: true, summary: 'Modular, extensible object-oriented design.' },
      { id: 'design-patterns', name: 'Design Patterns', summary: 'Repository, Observer, Strategy, Factory, and DI.' },
      { id: 'dsa', name: 'Data Structures & Algorithms', summary: 'Complexity-aware indexing and problem solving.' },
      { id: 'unit-testing', name: 'Unit Testing (JUnit / MockK / Mockito)', core: true, summary: 'Deterministic ViewModel, Flow, and logic tests.' },
      { id: 'git-flow', name: 'Git & GitHub Flow', core: true, summary: 'Feature branches, clean history, and pull requests.' },
      { id: 'cicd-vercel', name: 'CI/CD & Vercel', summary: 'Automated builds, previews, and production deploys.' },
      { id: 'ides', name: 'Android Studio & Xcode', summary: 'Native profiling, layout inspection, and debugging.' },
      { id: 'postman-figma', name: 'Postman & Figma', summary: 'API verification and accurate UI handoff.' },
    ],
  },
];

const TOTAL_SKILLS_COUNT = SKILL_DOMAINS.reduce((acc, domain) => acc + domain.skills.length, 0);

export function renderSkillsSection(): string {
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
        <p class="section-subtitle">Languages, frameworks, architectures, and tools I work with — filter by domain or search to explore.</p>
      </div>

      <!-- Interactive Filter & Search Toolbar -->
      <div class="skills-toolbar">
        <div class="skills-filter-bar" role="tablist" aria-label="Filter skills by domain">
          <button type="button" class="skills-filter-btn active" data-skill-domain="all" role="tab" aria-selected="true">
            <span>All</span>
            <span class="filter-count-badge">${TOTAL_SKILLS_COUNT}</span>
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
                const searchBlob = `${skill.name} ${skill.summary} ${domain.title} ${domain.badge}`.toLowerCase();
                return `
                  <span
                    class="skill-chip${skill.core ? ' is-core' : ''}"
                    data-skill-search="${searchBlob.replace(/"/g, '&quot;')}"
                    style="--skill-accent: ${domain.accent};"
                  >
                    <span class="skill-chip-dot" aria-hidden="true"></span>
                    <span>${skill.name}</span>
                  </span>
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
  const grid = document.getElementById('skills-grid');
  const domainCards = Array.from(document.querySelectorAll<HTMLElement>('.skill-domain-card'));
  const emptyState = document.getElementById('skills-empty-state');
  const emptyQuery = document.getElementById('skills-empty-query');
  const resetBtn = document.getElementById('skills-reset-btn');

  if (!grid) return;

  let activeDomain = 'all';
  let query = '';

  const applyFilters = () => {
    const q = query.trim().toLowerCase();
    if (searchClear) searchClear.hidden = q.length === 0;

    let totalVisible = 0;

    domainCards.forEach(card => {
      const domainId = card.getAttribute('data-domain-card') || '';
      const domainAllowed = activeDomain === 'all' || activeDomain === domainId;
      const chips = Array.from(card.querySelectorAll<HTMLElement>('.skill-chip'));
      let visibleInDomain = 0;

      chips.forEach(chip => {
        const blob = chip.getAttribute('data-skill-search') || '';
        const matches = domainAllowed && (q === '' || blob.includes(q));
        chip.hidden = !matches;
        if (matches) {
          visibleInDomain++;
          totalVisible++;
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
}
