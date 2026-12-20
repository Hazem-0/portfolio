import { iconSvg } from '../utils/icons';
import realGithubData from '../data/githubData.json';

// Code & Contributions Component — Real GitHub Live Profile Integration + Interactive Heatmap
export function renderContributionsSection(): string {
  const contributionsList = realGithubData.contributions || [];

  const squareData = contributionsList.map((sq: { date: string; count: number; level: number }) => {
    const curDate = new Date(sq.date);
    const dateStr = curDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    return {
      level: sq.level,
      count: sq.count,
      date: dateStr,
      isoDate: sq.date
    };
  });

  // Calculate month labels aligned to 52 weeks
  const monthLabels: { name: string; col: number }[] = [];
  let lastMonth = -1;
  const weeksCount = Math.floor(squareData.length / 7);

  for (let w = 0; w < weeksCount; w++) {
    const firstDayOfWeek = new Date(squareData[w * 7]?.isoDate || '');
    if (!isNaN(firstDayOfWeek.getTime())) {
      const m = firstDayOfWeek.getMonth();
      if (m !== lastMonth && (w === 0 || w - (monthLabels[monthLabels.length - 1]?.col || 0) >= 3)) {
        monthLabels.push({
          name: firstDayOfWeek.toLocaleDateString('en-US', { month: 'short' }),
          col: w
        });
        lastMonth = m;
      }
    }
  }

  const dayLabels = ['Mon', 'Wed', 'Fri'];
  const totalContribs = realGithubData.totalContributionsLastYear || 1424;
  const reposCount = realGithubData.publicRepos || 20;
  const followersCount = realGithubData.followers || 41;
  const streakDays = realGithubData.longestStreakDays || 26;

  return `
    <section id="contributions" class="section-wrapper container">
      <div class="section-header">
        <div class="section-header-top">
          <span class="pill-badge green">
            ${iconSvg('git-commit', { size: 13, className: 'badge-icon' })}
            OPEN SOURCE
          </span>
          <div class="section-header-rule" aria-hidden="true"></div>
        </div>
        <h2 class="section-title">Open Source &amp; GitHub Activity</h2>
        <p class="section-subtitle">Consistent daily engineering, public software repositories across mobile, desktop, AI, and systems on GitHub.</p>
      </div>

      <div class="contributions-container">
        <!-- GitHub Heatmap Card -->
        <div class="contrib-graph-card spotlight-card" id="heatmap-card">
          <div class="spotlight-overlay"></div>
          
          <div class="contrib-header-info">
            <div class="contrib-user">
              <img src="${realGithubData.avatarUrl}" alt="${realGithubData.name}" class="contrib-avatar-img" />
              <div class="contrib-user-text">
                <div class="contrib-user-name">${realGithubData.name}</div>
                <a href="${realGithubData.profileUrl}" target="_blank" rel="noopener" class="contrib-user-handle" style="display:inline-flex; align-items:center; gap:3px;">
                  @${realGithubData.username} ${iconSvg('arrow-up-right', { size: 12 })}
                </a>
              </div>
            </div>

            <div class="contrib-stat-number">
              <div class="contrib-count-val" id="gh-total-contribs" data-count-up="${totalContribs}">${totalContribs.toLocaleString()}</div>
              <div class="contrib-count-sub">contributions in the last year</div>
            </div>
          </div>

          <div class="heatmap-months-labels">
            <div style="width: 24px;"></div> <!-- Spacer for day labels -->
            ${monthLabels.map(m => `<span>${m.name}</span>`).join('')}
          </div>

          <div class="heatmap-body">
            <div class="heatmap-day-labels">
              ${dayLabels.map(d => `<span>${d}</span>`).join('')}
            </div>
            <div class="heatmap-squares-grid" id="heatmap-squares-grid">
              ${squareData.map(sq => `
                <div class="heat-sq l-${sq.level}" data-count="${sq.count}" data-date="${sq.date}" title="${sq.count === 0 ? 'No' : sq.count} contributions on ${sq.date}"></div>
              `).join('')}
            </div>
          </div>

          <div class="heatmap-legend">
            <div class="github-sync-indicator">
              <span class="sync-dot"></span>
              <span id="heatmap-hover-status">GitHub Verified Activity · Hover any day to inspect</span>
            </div>
            <div class="legend-squares">
              <span>Less</span>
              <div class="heat-sq l-0"></div>
              <div class="heat-sq l-1"></div>
              <div class="heat-sq l-2"></div>
              <div class="heat-sq l-3"></div>
              <div class="heat-sq l-4"></div>
              <span>More</span>
            </div>
          </div>
        </div>

        <!-- Mini Stats Stack -->
        <div class="contrib-stats-stack">
          <div class="mini-stat-card spotlight-card">
            <div class="spotlight-overlay"></div>
            <div class="mini-stat-icon blue" style="display:flex; align-items:center; justify-content:center;">
              ${iconSvg('package', { size: 20, color: '#38BDF8' })}
            </div>
            <div>
              <div class="mini-stat-val" id="gh-public-repos" data-count-up="${reposCount}">${reposCount}</div>
              <div class="mini-stat-lbl">Public Repositories</div>
            </div>
          </div>
          <div class="mini-stat-card spotlight-card">
            <div class="spotlight-overlay"></div>
            <div class="mini-stat-icon cyan" style="display:flex; align-items:center; justify-content:center;">
              ${iconSvg('users', { size: 20, color: '#22D3EE' })}
            </div>
            <div>
              <div class="mini-stat-val" id="gh-followers" data-count-up="${followersCount}">${followersCount}</div>
              <div class="mini-stat-lbl">GitHub Followers</div>
            </div>
          </div>
          <div class="mini-stat-card spotlight-card">
            <div class="spotlight-overlay"></div>
            <div class="mini-stat-icon amber" style="display:flex; align-items:center; justify-content:center;">
              ${iconSvg('flame', { size: 20, color: '#F59E0B' })}
            </div>
            <div>
              <div class="mini-stat-val" id="gh-longest-streak" data-count-up="${streakDays}">${streakDays}</div>
              <div class="mini-stat-lbl">Days Longest Streak</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function initContributionsEvents(): void {
  const grid = document.getElementById('heatmap-squares-grid');
  const statusEl = document.getElementById('heatmap-hover-status');

  if (grid && statusEl) {
    grid.addEventListener('mouseover', (e) => {
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>('.heat-sq[data-date]');
      if (!target) return;
      const count = target.getAttribute('data-count') || '0';
      const date = target.getAttribute('data-date') || '';
      statusEl.textContent = `${count === '0' ? 'No' : count} contribution${count === '1' ? '' : 's'} on ${date}`;
    });

    grid.addEventListener('mouseleave', () => {
      statusEl.textContent = 'GitHub Verified Activity · Hover any day to inspect';
    });
  }

  // Live real-time sync with GitHub API
  fetch('https://api.github.com/users/Hazem-0')
    .then(res => res.json())
    .then(data => {
      if (data && data.public_repos !== undefined) {
        const repoEl = document.getElementById('gh-public-repos');
        const followersEl = document.getElementById('gh-followers');
        if (repoEl) repoEl.textContent = String(data.public_repos);
        if (followersEl) followersEl.textContent = String(data.followers);
      }
    })
    .catch(() => {
      // Pre-rendered real data already displayed
    });

  fetch('https://github-contributions-api.jogruber.de/v4/Hazem-0')
    .then(res => res.json())
    .then(data => {
      if (data && Array.isArray(data.contributions)) {
        const sorted = [...data.contributions].sort((a: any, b: any) => a.date.localeCompare(b.date));
        const today = new Date();
        const upToToday = sorted.filter((x: any) => new Date(x.date) <= today);
        const last364 = upToToday.slice(-364);
        const total = last364.reduce((acc: number, cur: any) => acc + (cur.count || 0), 0);
        
        const totalEl = document.getElementById('gh-total-contribs');
        if (totalEl && total > 0) {
          totalEl.textContent = total.toLocaleString();
        }

        if (grid && last364.length > 0) {
          const squares = grid.querySelectorAll<HTMLElement>('.heat-sq');
          last364.forEach((c: any, idx: number) => {
            const sq = squares[idx];
            if (sq) {
              sq.className = `heat-sq l-${c.level}`;
              sq.setAttribute('data-count', String(c.count));
              const d = new Date(c.date);
              const dateStr = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
              sq.setAttribute('data-date', dateStr);
              sq.setAttribute('title', `${c.count === 0 ? 'No' : c.count} contributions on ${dateStr}`);
            }
          });
        }
      }
    })
    .catch(() => {
      // Pre-rendered real data already displayed
    });
}
