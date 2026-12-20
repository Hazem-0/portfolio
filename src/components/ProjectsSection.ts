// Projects Section — Commercial App Showcase + Category Filter + Interactive Previews
import projectsData from '../content/projects.json';
import { openProjectModal } from './ProjectModal';
import { playTapSound } from '../utils/audio';
import { iconSvg, getProjectAppIcon } from '../utils/icons';

function renderMockupScreenPreview(projectId: string, accentColor: string, tags: string[]): string {
  switch (projectId) {
    case 'newspulse':
      return `
        <div class="mockup-mini-widget">
          <div class="mockup-widget-pill" style="color:${accentColor};">BREAKING NEWS</div>
          <div class="mockup-widget-headline">Android &amp; iOS News Feed</div>
          <div class="mockup-widget-meta">Offline Bookmarks · Live Sync</div>
        </div>
      `;
    case 'tempsphere':
      return `
        <div class="mockup-mini-widget center">
          <div class="mockup-widget-temp">28°C</div>
          <div class="mockup-widget-headline">Cairo · Clear Sky</div>
          <div class="mockup-widget-meta">7-Day Radar &amp; Storm Alerts</div>
        </div>
      `;
    case 'piatto':
      return `
        <div class="mockup-mini-widget">
          <div class="mockup-widget-pill" style="color:${accentColor};">WEEKLY PLANNER</div>
          <div class="mockup-widget-headline">Tuscan Creamy Pasta</div>
          <div class="mockup-widget-meta">25 mins · Saved Offline</div>
        </div>
      `;
    case 'sportix':
      return `
        <div class="mockup-mini-widget">
          <div class="mockup-widget-pill" style="color:#FB7185;">LIVE MATCHDAY</div>
          <div class="mockup-widget-headline">Champions League · QF</div>
          <div class="mockup-widget-meta">Live Scores &amp; Club Stats</div>
        </div>
      `;
    case 'weatherlens':
      return `
        <div class="mockup-mini-widget center">
          <div class="mockup-widget-temp">24°C</div>
          <div class="mockup-widget-headline">Cupertino · Sunny</div>
          <div class="mockup-widget-meta">Native iPhone SwiftUI</div>
        </div>
      `;
    case 'summaquest':
      return `
        <div class="mockup-mini-widget">
          <div class="mockup-widget-pill" style="color:#C4B5FD;">AI ASSISTANT</div>
          <div class="mockup-widget-headline">Instant PDF Summary</div>
          <div class="mockup-widget-meta">Smart Q&amp;A · Rated Excellent</div>
        </div>
      `;
    case 'nile':
      return `
        <div class="mockup-mini-widget">
          <div class="mockup-widget-pill" style="color:#C4B5FD;">FLASH SALE</div>
          <div class="mockup-widget-headline">Pixel 8 Pro Case · $29.99</div>
          <div class="mockup-widget-meta">Live Cart · Fast Checkout</div>
        </div>
      `;
    default:
      return `
        <div class="mockup-mini-widget">
          <div class="mockup-widget-pill" style="color:${accentColor};">DAILY SUITE</div>
          <div class="mockup-widget-headline">Health &amp; Task Tracker</div>
          <div class="mockup-widget-meta">${tags.slice(0, 2).join(' · ')}</div>
        </div>
      `;
  }
}

export function renderProjectsSection(): string {
  const filterCategories = [
    { label: 'All Apps', filter: 'all', count: projectsData.length },
    { label: 'Android', filter: 'android', count: projectsData.filter(p => p.category.toLowerCase().includes('android') || p.tags.some(t => t.toLowerCase().includes('android'))).length },
    { label: 'iOS', filter: 'ios', count: projectsData.filter(p => p.category.toLowerCase().includes('ios') || p.tags.some(t => t.toLowerCase().includes('ios') || t.toLowerCase().includes('swift'))).length },
    { label: 'Flutter & AI', filter: 'flutter', count: projectsData.filter(p => p.category.toLowerCase().includes('flutter') || p.tags.some(t => t.toLowerCase().includes('flutter'))).length },
    { label: 'Cross-Platform KMP', filter: 'kmp', count: projectsData.filter(p => p.category.toLowerCase().includes('kmp') || p.tags.some(t => t.toLowerCase().includes('multiplatform'))).length },
  ];

  return `
    <section id="projects" class="section-wrapper container">
      <div class="section-header">
        <div class="section-header-top">
          <span class="pill-badge cyan">
            ${iconSvg('sparkles', { size: 13, className: 'badge-icon' })}
            FEATURED WORK
          </span>
          <div class="section-header-rule" aria-hidden="true"></div>
        </div>
        <h2 class="section-title">Featured Mobile Apps</h2>
        <p class="section-subtitle">Explore real Android, iOS, and Cross-Platform applications — built for speed, offline reliability, and great everyday user experience.</p>
      </div>

      <!-- Interactive Category Filter Bar -->
      <div class="projects-filter-bar" role="group" aria-label="Filter projects by platform">
        ${filterCategories.map((cat, i) => `
          <button 
            class="project-filter-btn ${i === 0 ? 'active' : ''}" 
            data-filter="${cat.filter}" 
            aria-pressed="${i === 0}"
          >
            <span>${cat.label}</span>
            <span class="filter-count-badge">${cat.count}</span>
          </button>
        `).join('')}
      </div>

      <!-- Projects Grid -->
      <div class="projects-grid" id="projects-grid">
        ${projectsData.map((p, i) => {
          const isIOS = p.category.toLowerCase().includes('ios');
          const isFlagship = ['newspulse', 'tempsphere', 'summaquest'].includes(p.id);
          return `
          <article 
            class="project-card beam-card spotlight-card${i >= 6 ? ' project-archive-card' : ''}" 
            style="--accent: ${p.accentColor}; animation-delay: ${i * 0.06}s;" 
            data-project-id="${p.id}"
            data-category="${p.category.toLowerCase()}"
            data-tags="${p.tags.join(' ').toLowerCase()}"
            ${i >= 6 ? 'hidden' : ''}
          >
            <div class="spotlight-overlay"></div>
            <div class="border-beam-ring" aria-hidden="true"></div>

            <!-- Card Header -->
            <div class="project-card-header">
              <div class="project-index-badge">${p.indexBadge}</div>
              <div class="project-meta-inline">
                <span class="project-category">${p.category}</span>
                <span class="project-dot">·</span>
                <span class="project-year">${p.timeframe}</span>
              </div>
              ${isFlagship ? `<span class="project-flagship-pill">Featured</span>` : ''}
              <button class="project-modal-trigger-btn" data-open-modal="${p.id}" title="View App Case Study & Code" aria-label="View Case Study for ${p.title}">
                <span style="display:inline-flex; align-items:center; gap:4px;">Case Study ${iconSvg('arrow-up-right', { size: 12 })}</span>
              </button>
            </div>

            <!-- Title -->
            <h3 class="project-card-title">
              <span class="project-emoji" style="display:inline-flex; align-items:center;">${getProjectAppIcon(p.id, 20, p.accentColor)}</span>
              <span>${p.title}</span>
            </h3>

            <!-- Description -->
            <p class="project-card-desc">${p.description}</p>

            <!-- Platform-Authentic Device Mockup Frame -->
            <div class="iphone-mockup-wrapper" data-open-modal="${p.id}" style="--accent: ${p.accentColor};" title="Click to view ${p.title} details & code">
              <div class="iphone-frame ${isIOS ? 'ios-bezel' : 'android-bezel'}">
                ${isIOS ? `<div class="dynamic-island"></div>` : `<div class="device-punch-hole"></div>`}
                <div class="iphone-screen" style="background: ${p.mockupBg};">
                  <div class="iphone-app-header">
                    <div class="iphone-status-icons">
                      <span style="font-size: 0.52rem; opacity: 0.92; font-weight:800; font-family: var(--font-mono);">${isIOS ? '9:41' : '12:30'}</span>
                      <span style="display:inline-flex; align-items:center; gap:3px; opacity:0.92;">
                        ${iconSvg('wifi', { size: 9 })}
                        ${iconSvg('battery', { size: 10 })}
                      </span>
                    </div>
                  </div>
                  <div class="iphone-app-content">
                    <div class="iphone-app-top-row">
                      <div class="iphone-app-icon" style="background: ${p.accentColor}33; border: 1px solid ${p.accentColor}77; display:flex; align-items:center; justify-content:center;">
                        ${getProjectAppIcon(p.id, 17, '#FFF')}
                      </div>
                      <div class="iphone-app-name" style="color: #FFF;">${p.label}</div>
                    </div>
                    ${renderMockupScreenPreview(p.id, p.accentColor, p.tags)}
                  </div>
                </div>
                <div class="iphone-home-bar"></div>
              </div>
            </div>

            <!-- Tags -->
            <div class="project-tags-row">
              ${p.tags.map(t => `<span class="project-tag" style="--tag-color: ${p.accentColor};">${t}</span>`).join('')}
            </div>

            <!-- Card Bottom Interactive Quick Actions -->
            <div class="project-card-footer-actions">
              <button class="card-action-pill emulator-launch" data-launch-app="${p.id}">
                <span style="display:inline-flex; align-items:center; gap:5px;">Try Live Demo ${iconSvg('smartphone', { size: 13 })}</span>
              </button>
              <a href="${p.github}" target="_blank" rel="noopener" class="card-action-pill github">
                <span style="display:inline-flex; align-items:center; gap:5px;">GitHub ${iconSvg('external-link', { size: 12 })}</span>
              </a>
            </div>
          </article>
        `;
        }).join('')}
      </div>

      <div class="project-archive-control">
        <button class="project-archive-toggle" id="project-archive-toggle" type="button" aria-controls="projects-grid" aria-expanded="false">
          <span>Show all ${projectsData.length} mobile apps</span>
          ${iconSvg('arrow-right', { size: 14 })}
        </button>
      </div>
    </section>
  `;
}

export function initProjectsEvents(): void {
  const filterBtns = document.querySelectorAll<HTMLButtonElement>('.project-filter-btn');
  const cards = document.querySelectorAll<HTMLElement>('.project-card');
  const archiveToggle = document.getElementById('project-archive-toggle') as HTMLButtonElement | null;
  let archiveExpanded = false;

  archiveToggle?.addEventListener('click', () => {
    archiveExpanded = true;
    document.querySelectorAll<HTMLElement>('.project-archive-card').forEach(card => {
      card.hidden = false;
      card.style.display = 'flex';
      card.style.opacity = '1';
      card.style.transform = 'translateY(0) scale(1)';
    });
    archiveToggle.hidden = true;
    archiveToggle.setAttribute('aria-expanded', 'true');
    playTapSound(650, 0.03);
  });

  function applyProjectFilter(filter: string) {
    filterBtns.forEach(b => {
      const isMatch = (b.getAttribute('data-filter') || 'all').toLowerCase() === filter;
      b.classList.toggle('active', isMatch);
      b.setAttribute('aria-pressed', String(isMatch));
    });

    const isAllFilter = filter === 'all';
    playTapSound(650, 0.03);

    if (archiveToggle) archiveToggle.hidden = !isAllFilter || archiveExpanded;

    cards.forEach((card) => {
      const cat = card.getAttribute('data-category') || '';
      const tags = card.getAttribute('data-tags') || '';

      let match = false;
      if (filter === 'all') match = true;
      else if (filter === 'android' && (cat.includes('android') || tags.includes('android') || tags.includes('kotlin'))) match = true;
      else if (filter === 'kmp' && (cat.includes('kmp') || tags.includes('multiplatform'))) match = true;
      else if (filter === 'flutter' && (cat.includes('flutter') || tags.includes('flutter'))) match = true;
      else if (filter === 'ios' && (cat.includes('ios') || tags.includes('ios') || tags.includes('swift'))) match = true;

      const isArchived = card.classList.contains('project-archive-card');
      const shouldShow = match && (!isAllFilter || archiveExpanded || !isArchived);

      if (shouldShow) {
        card.hidden = false;
        card.style.display = 'flex';
        requestAnimationFrame(() => {
          card.style.opacity = '1';
          card.style.transform = 'translateY(0) scale(1)';
        });
      } else {
        card.style.opacity = '0';
        card.style.transform = 'translateY(16px) scale(0.96)';
        setTimeout(() => {
          if (card.style.opacity === '0') {
            card.style.display = 'none';
            card.hidden = true;
          }
        }, 250);
      }
    });
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = (btn.getAttribute('data-filter') || 'all').toLowerCase();
      applyProjectFilter(filter);
    });
  });

  document.querySelectorAll<HTMLElement>('[data-hero-filter]').forEach(pill => {
    pill.addEventListener('click', () => {
      const filter = pill.getAttribute('data-hero-filter');
      if (filter) {
        setTimeout(() => applyProjectFilter(filter), 250);
      }
    });
  });

  document.querySelectorAll('[data-open-modal]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.getAttribute('data-open-modal');
      if (id) openProjectModal(id);
    });
  });

  document.querySelectorAll('[data-launch-app]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.getAttribute('data-launch-app');
      const emulatorSec = document.getElementById('emulator');
      if (emulatorSec) {
        emulatorSec.scrollIntoView({ behavior: 'smooth' });
      }
      setTimeout(() => {
        const appIcon = document.querySelector(`.android-app-icon-item[data-app-id="${id}"], .lab-app-btn[data-lab-app="${id}"]`) as HTMLElement | null;
        if (appIcon) appIcon.click();
      }, 450);
      playTapSound(850, 0.05);
    });
  });
}
