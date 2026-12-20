// Skills Section — SVG Vector Icon Cards (Display-Only)
import { iconSvg } from '../utils/icons';

export function renderSkillsSection(): string {
  const categories = [
    {
      id: 'core',
      title: 'Programming Languages',
      badge: 'Languages',
      badgeColor: 'blue',
      skills: [
        {
          name: 'Kotlin',
          desc: 'Primary Android & KMP',
          color: '#7F52FF',
          svg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M24 24H0V0h24L12 12l12 12z" fill="url(#kt-grad)"/><defs><linearGradient id="kt-grad" x1="24" y1="0" x2="0" y2="24" gradientUnits="userSpaceOnUse"><stop stop-color="#E4485D"/><stop offset=".4" stop-color="#C711E1"/><stop offset="1" stop-color="#7F52FF"/></linearGradient></defs></svg>`
        },
        {
          name: 'C#',
          desc: '.NET 10, WPF & Unity',
          color: '#68217A',
          svg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><rect x="2" y="2" width="20" height="20" rx="5" fill="#68217A" fill-opacity="0.2" stroke="#9B4F96" stroke-width="1.8"/><text x="12" y="15.5" text-anchor="middle" fill="#C084FC" font-family="monospace" font-size="10" font-weight="800">C#</text></svg>`
        },
        {
          name: 'C++',
          desc: 'Systems, DSA & SFML',
          color: '#00599C',
          svg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="#00599C" fill-opacity="0.25" stroke="#38BDF8" stroke-width="1.7"/><text x="12" y="15.2" text-anchor="middle" fill="#7DD3FC" font-family="monospace" font-size="8.2" font-weight="800">C++</text></svg>`
        },
        {
          name: 'Swift',
          desc: 'iOS Native Engineering',
          color: '#F05138',
          svg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="#F05138"><path d="M20.9 14.8c-.3.4-.6.8-.9 1.2-1.9 2.5-4.6 4.1-7.8 4.7 4.1-2.4 5.9-6.4 4.5-10.2 0 0 1.2 2.6-1.5 5.8-2.6 3.1-6.1 4.5-9.8 4.7 4.5-3.3 6.6-7.8 4.9-12.7 0 0 2.2 3.8-2.2 8.7-2.6 2.9-5.7 4.7-7.7 5.2 0 0 5-1.9 8.2-6.5C11.9 11 13 4.9 8.7 1c4.9 3.5 8 9 6.2 14.5.8-.8 1.5-1.7 2.1-2.7 2.6 3.5 4.5 4.5 4.5 4.5-.2-.8-.4-1.7-.6-2.5z"/></svg>`
        },
        {
          name: 'Java',
          desc: 'OOP, Android SDK & RxJava',
          color: '#E51F24',
          svg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="#E51F24"><path d="M7.8 19.3s-1.2.1-1.7.3c-.5.2-.6.4-.3.6 1 .5 3.7.6 6.3.6 2.2 0 4.9-.1 5.9-.6.4-.2.2-.4-.3-.6-.5-.2-1.7-.3-1.7-.3s1.5-.9 3.5-.7c2 .2 2.1.8 1.1 1.4-2.1 1.1-6.9 1.3-10.4 1.3-3.6 0-7.8-.3-9.5-1.4-.9-.6-.2-1.2 1.3-1.4 1.7-.2 3.5-.1 3.5-.1zm-1-3.6s-1.4.1-2 .3c-.6.2-.7.4-.4.6 1.1.5 4.2.7 7.2.7 2.5 0 5.6-.2 6.7-.7.5-.2.3-.4-.4-.6-.6-.2-2-.3-2-.3s1.7-.8 4-.6c2.3.2 2.4.8 1.2 1.5-2.4 1.2-7.8 1.4-11.8 1.4-4.1 0-8.9-.3-10.8-1.5-1-.7-.2-1.3 1.5-1.5 2-.2 4.1-.2 4.1-.2zM12 1.5c-2.3 2.9.8 4.6 1.7 6.4.7 1.5.3 2.8-.7 3.9 2-1.7 2.5-3.6 1.7-5.1-1-1.8-3.4-2.6-2.7-5.2zm-2.8 3.8C8 7 9.8 8.6 10.4 9.9c.7 1.4.2 2.6-.9 3.6 1.8-1.5 2.1-3.2 1.5-4.6-.9-1.6-2.9-2.3-1.8-3.6z"/></svg>`
        },
        {
          name: 'Dart',
          desc: 'Flutter 3 Engine',
          color: '#0175C2',
          svg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="#0175C2"><path d="M4.1 12.8L12.8 4.1 21.5 12.8 12.8 21.5z" opacity=".2"/><path d="M12.8 4.1L4.1 12.8l2.9 2.9L15.7 7z" fill="#0175C2"/><path d="M12.8 4.1l8.7 8.7-2.9 2.9L9.9 7z" fill="#02569B"/><path d="M4.1 12.8l8.7 8.7 2.9-2.9L7 9.9z" fill="#29B6F6"/><path d="M21.5 12.8l-8.7 8.7-2.9-2.9L18.6 9.9z" fill="#01579B"/></svg>`
        },
        {
          name: 'Python',
          desc: 'AI, NLP & Scripting',
          color: '#3776AB',
          svg: `<svg width="20" height="20" viewBox="0 0 24 24"><path d="M11.9 1.1c-5 0-4.7 2.2-4.7 2.2l.1 2.3h4.8v.7H4.4S1.1 5.9 1.1 11c0 5 2.9 4.8 2.9 4.8h1.7v-2.4c0-2.8 2.4-2.7 2.4-2.7h4.7c2.3 0 2.2-2.1 2.2-2.1V3.2s.3-2.1-3.1-2.1zm-2.6 1.5c.5 0 .9.4.9.9s-.4.9-.9.9-.9-.4-.9-.9.4-.9.9-.9z" fill="#3776AB"/><path d="M12.1 22.9c5 0 4.7-2.2 4.7-2.2l-.1-2.3H11.9v-.7h7.7s3.3.4 3.3-4.7c0-5-2.9-4.8-2.9-4.8h-1.7v2.4c0 2.8-2.4 2.7-2.4 2.7H11.2c-2.3 0-2.2 2.1-2.2 2.1v4.4s-.3 2.1 3.1 2.1zm2.6-1.5c-.5 0-.9-.4-.9-.9s.4-.9.9-.9.9.4.9.9-.4.9-.9.9z" fill="#FFD43B"/></svg>`
        },
        {
          name: 'TypeScript / JS',
          desc: 'Web, Vite & Tooling',
          color: '#F7DF1E',
          svg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="#F7DF1E"><rect width="24" height="24" rx="4" fill="#F7DF1E"/><path d="M7 17.5c.8.5 1.7.8 2.6.8 1.4 0 2.3-.7 2.3-2.1v-6.4h-2.1v6.4c0 .6-.4.9-.9.9-.4 0-.8-.1-1.1-.3l-.8.7zm7.5.3c1 .6 2.1.9 3.2.9 2.5 0 3.8-1.3 3.8-3.1 0-1.8-1.2-2.5-2.8-3.2-.9-.4-1.4-.7-1.4-1.3 0-.5.4-.9 1.3-.9.7 0 1.4.2 2 .5l.7-1.3c-.7-.4-1.6-.7-2.7-.7-2.3 0-3.5 1.3-3.5 2.9 0 1.6 1.1 2.4 2.7 3.1.9.4 1.5.7 1.5 1.4 0 .6-.5 1-1.6 1-.9 0-1.8-.3-2.5-.7l-.7 1.3z" fill="#000"/></svg>`
        }
      ]
    },
    {
      id: 'ui',
      title: 'Frameworks & Platforms',
      badge: 'Platforms',
      badgeColor: 'cyan',
      skills: [
        {
          name: 'Jetpack Compose',
          desc: 'Modern Declarative Android UI',
          color: '#4285F4',
          svg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 2L2 7l10 5 10-5-10-5z" fill="#4285F4"/><path d="M2 17l10 5 10-5M2 12l10 5 10-5" stroke="#34A853" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`
        },
        {
          name: 'KMP',
          desc: 'Kotlin Multiplatform Shared',
          color: '#7F52FF',
          svg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9.5" stroke="#7F52FF" stroke-width="2"/><ellipse cx="12" cy="12" rx="4.5" ry="9.5" stroke="#22D3EE" stroke-width="1.5"/><line x1="2.5" y1="12" x2="21.5" y2="12" stroke="#7F52FF" stroke-width="1.5"/></svg>`
        },
        {
          name: 'Flutter',
          desc: 'Cross-Platform UI & BLoC',
          color: '#02569B',
          svg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="#02569B"><path d="M14.3 2.5L3.8 13l3.2 3.2L17.5 5.7z" fill="#42A5F5"/><path d="M14.3 21.5l-5.3-5.3 3.2-3.2 8.5 8.5z" fill="#01579B"/><path d="M9 16.2l3.2-3.2 3.2 3.2-3.2 3.2z" fill="#29B6F6"/></svg>`
        },
        {
          name: 'SwiftUI',
          desc: 'Declarative iOS Views',
          color: '#007AFF',
          svg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="5" fill="#007AFF"/><path d="M8 8h8M8 12h8M8 16h5" stroke="#FFF" stroke-width="2" stroke-linecap="round"/></svg>`
        },
        {
          name: '.NET & WPF',
          desc: 'Desktop Apps & Local AI',
          color: '#512BD4',
          svg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><rect x="2" y="3" width="20" height="15" rx="2.5" stroke="#8B5CF6" stroke-width="2"/><line x1="8" y1="21" x2="16" y2="21" stroke="#8B5CF6" stroke-width="2" stroke-linecap="round"/><line x1="12" y1="18" x2="12" y2="21" stroke="#8B5CF6" stroke-width="2"/><circle cx="12" cy="10.5" r="2.2" fill="#A78BFA"/></svg>`
        },
        {
          name: 'Unity 3D',
          desc: 'C# Game & Interactive Systems',
          color: '#94A3B8',
          svg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><polygon points="12,3 20,7.5 20,16.5 12,21 4,16.5 4,7.5" stroke="#CBD5E1" stroke-width="1.9" stroke-linejoin="round"/><path d="M12 12l8-4.5M12 12l-8-4.5M12 12v9" stroke="#94A3B8" stroke-width="1.6"/></svg>`
        }
      ]
    },
    {
      id: 'arch',
      title: 'Architecture, Data & AI',
      badge: 'Architecture',
      badgeColor: 'green',
      skills: [
        {
          name: 'Clean Architecture',
          desc: 'Domain / Data / Presentation',
          color: '#10B981',
          svg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="#10B981" stroke-width="1.5"/><circle cx="12" cy="12" r="6" stroke="#38BDF8" stroke-width="1.5"/><circle cx="12" cy="12" r="3" fill="#10B981"/></svg>`
        },
        {
          name: 'Coroutines & Flow',
          desc: 'Reactive Async Streams',
          color: '#7F52FF',
          svg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M3 12c3-4 6-4 9 0s6 4 9 0M3 17c3-4 6-4 9 0s6 4 9 0M3 7c3-4 6-4 9 0s6 4 9 0" stroke="#7F52FF" stroke-width="2" stroke-linecap="round"/></svg>`
        },
        {
          name: 'Room DB',
          desc: 'SQLite & Offline-First Data',
          color: '#3DDC84',
          svg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><ellipse cx="12" cy="5" rx="8" ry="3" fill="#3DDC84"/><path d="M4 5v6c0 1.66 3.58 3 8 3s8-1.34 8-3V5M4 11v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" stroke="#3DDC84" stroke-width="2"/></svg>`
        },
        {
          name: 'Retrofit & Ktor',
          desc: 'REST, HTTP & API Design',
          color: '#48B5A9',
          svg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1v12z" stroke="#48B5A9" stroke-width="2"/><line x1="4" y1="22" x2="4" y2="15" stroke="#48B5A9" stroke-width="2" stroke-linecap="round"/></svg>`
        },
        {
          name: 'Hilt / DI',
          desc: 'Dependency Injection',
          color: '#0F9D58',
          svg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><rect x="4" y="4" width="16" height="16" rx="4" stroke="#0F9D58" stroke-width="2"/><path d="M12 8v8M8 12h8" stroke="#0F9D58" stroke-width="2" stroke-linecap="round"/></svg>`
        },
        {
          name: 'Local LLMs / RAG',
          desc: 'Ollama, Hybrid & Vector Search',
          color: '#06B6D4',
          svg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="3" stroke="#22D3EE" stroke-width="2"/><circle cx="5" cy="6" r="2" fill="#06B6D4"/><circle cx="19" cy="6" r="2" fill="#06B6D4"/><circle cx="5" cy="18" r="2" fill="#06B6D4"/><circle cx="19" cy="18" r="2" fill="#06B6D4"/><path d="M6.6 7.4L9.8 10M17.4 7.4L14.2 10M6.6 16.6L9.8 14M17.4 16.6L14.2 14" stroke="#22D3EE" stroke-width="1.6"/></svg>`
        },
        {
          name: 'Firebase',
          desc: 'Auth, Firestore & FCM',
          color: '#FFCA28',
          svg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M4.5 18L10 3.5l3.5 6.5-9 8z" fill="#FFA000"/><path d="M19.5 18L15 8l-1.5 2 6 8z" fill="#FFCA28"/><path d="M12 21.5c-4.5 0-8-2.5-8-6.5l.5-1 9 5 5-5 .5 1c0 4-3.5 6.5-7 6.5z" fill="#FF8F00"/></svg>`
        }
      ]
    },
    {
      id: 'tools',
      title: 'Quality, Testing & DevOps',
      badge: 'Workflow',
      badgeColor: 'amber',
      skills: [
        {
          name: 'Unit Testing',
          desc: 'JUnit5, MockK & Turbine',
          color: '#10B981',
          svg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M9 11l3 3L22 4" stroke="#10B981" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" stroke="#38BDF8" stroke-width="2" stroke-linecap="round"/></svg>`
        },
        {
          name: 'Git & CI/CD',
          desc: 'GitHub Flow, Actions & Vercel',
          color: '#F97316',
          svg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="18" cy="18" r="3" stroke="#F97316" stroke-width="2"/><circle cx="6" cy="6" r="3" stroke="#F97316" stroke-width="2"/><path d="M13 6h3a2 2 0 012 2v7M6 9v12" stroke="#F97316" stroke-width="2" stroke-linecap="round"/></svg>`
        },
        {
          name: 'Docker',
          desc: 'Containerized Build Envs',
          color: '#2496ED',
          svg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="#2496ED"><path d="M13 8h2v2h-2zm-3 0h2v2h-2zm-3 0h2v2H7zm6-3h2v2h-2zm-3 0h2v2h-2zm-3 0h2v2H7zm14.5 6.5c-.4-.3-1.3-.4-2-.1-.1-.8-.5-1.5-1.1-2.1l-.8.6c.4.4.7.9.8 1.5-.5.2-1.3.5-1.8 1.1H1v2.5c0 4.7 3.8 8.5 8.5 8.5 5.5 0 10-3.5 10.9-8.5 1.1 0 2.1-.5 2.6-1.5l-.5-.5z"/></svg>`
        },
        {
          name: 'Figma',
          desc: 'Design Systems & Material 3',
          color: '#F24E1E',
          svg: `<svg width="20" height="20" viewBox="0 0 24 24"><path d="M8 24c2.2 0 4-1.8 4-4v-4H8c-2.2 0-4 1.8-4 4s1.8 4 4 4z" fill="#0ACF83"/><path d="M4 12c0-2.2 1.8-4 4-4h4v8H8c-2.2 0-4-1.8-4-4z" fill="#A259FF"/><path d="M4 4c0-2.2 1.8-4 4-4h4v8H8C5.8 8 4 6.2 4 4z" fill="#F24E1E"/><path d="M12 0h4c2.2 0 4 1.8 4 4s-1.8 4-4 4h-4V0z" fill="#FF7262"/><path d="M20 12c0 2.2-1.8 4-4 4s-4-1.8-4-4 1.8-4 4-4 4 1.8 4 4z" fill="#1ABCFE"/></svg>`
        }
      ]
    }
  ];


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
        <p class="section-subtitle">Languages, frameworks, and architectural tools I use to engineer reliable software.</p>
      </div>

      <!-- Skills Grid -->
      <div class="skills-categorized-grid" id="skills-grid">
        ${categories.map(cat => `
          <div class="skill-category-card spotlight-card">
            <div class="spotlight-overlay"></div>
            <div class="category-card-header">
              <div style="display:flex; align-items:center; gap:10px;">
                <span class="pill-badge ${cat.badgeColor}">${cat.badge}</span>
                <h3 class="category-card-title">${cat.title}</h3>
              </div>
              <span class="category-skill-count">${cat.skills.length} modules</span>
            </div>
            <div class="category-skills-list">
              ${cat.skills.map(s => `
                <div class="skill-item-row" style="--accent: ${s.color};">
                  <div class="skill-item-icon">${s.svg}</div>
                  <div class="skill-item-text">
                    <div class="skill-item-name">${s.name}</div>
                    <div class="skill-item-desc">${s.desc}</div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        `).join('')}
      </div>
    </section>
  `;
}

export function initSkillsCloudCanvas(): void {
  // Display-only skill cards (no click modal)
}