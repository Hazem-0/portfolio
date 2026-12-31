// Chapter 5B — Compact Integrated Open Source & GitHub Heatmap Strip (inline KPI bar, zero sprawl)
import { iconSvg } from '../utils/icons';
import realGithubData from '../data/githubData.json';

export function renderContributionsSection(): string {
  const contributionsList = realGithubData.contributions || [];

  const squareData = contributionsList.map((sq: { date: string; count: number; level: number }) => {
    const curDate = new Date(sq.date);
    const dateStr = curDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    return { level: sq.level, count: sq.count, date: dateStr, isoDate: sq.date };
  });

  const monthLabels: { name: string; col: number }[] = [];
  let lastMonth = -1;
  const weeksCount = Math.floor(squareData.length / 7);

  for (let w = 0; w < weeksCount; w++) {
    const firstDay = new Date(squareData[w * 7]?.isoDate || '');
    if (!isNaN(firstDay.getTime())) {
      const m = firstDay.getMonth();
      if (m !== lastMonth && (w === 0 || w - (monthLabels[monthLabels.length - 1]?.col || 0) >= 3)) {
        monthLabels.push({ name: firstDay.toLocaleDateString('en-US', { month: 'short' }), col: w });
        lastMonth = m;
      }
    }
  }

  const totalContribs = realGithubData.totalContributionsLastYear || 1424;
  const reposCount = realGithubData.publicRepos || 20;
  const followersCount = realGithubData.followers || 41;
  const streakDays = realGithubData.longestStreakDays || 26;

  return `
    <section id="contributions" class="gh-strip-section">
      <div class="studio-wrap">
        <div class="gh-strip-card" id="heatmap-card" data-enter>
        <div class="gh-strip-top">
          <div class="contrib-user">
            <img src="${realGithubData.avatarUrl}" alt="${realGithubData.name}" class="contrib-avatar-img" loading="lazy" decoding="async" />
            <div>
              <div class="contrib-user-name">GitHub Activity · ${realGithubData.name}</div>
              <a href="${realGithubData.profileUrl}" target="_blank" rel="noopener" class="contrib-user-handle">
                @${realGithubData.username} ${iconSvg('arrow-up-right', { size: 12 })}
              </a>
            </div>
          </div>

          <div class="gh-kpi-row">
            <div class="gh-kpi">
              <strong class="gh-kpi-val" id="gh-total-contribs" data-count-up="${totalContribs}">${totalContribs.toLocaleString()}</strong>
              <span>Contributions</span>
            </div>
            <div class="gh-kpi">
              <strong class="gh-kpi-val" id="gh-public-repos" data-count-up="${reposCount}">${reposCount}</strong>
              <span>Repos</span>
            </div>
            <div class="gh-kpi">
              <strong class="gh-kpi-val" id="gh-followers" data-count-up="${followersCount}">${followersCount}</strong>
              <span>Followers</span>
            </div>
            <div class="gh-kpi">
              <strong class="gh-kpi-val" id="gh-longest-streak" data-count-up="${streakDays}">${streakDays}d</strong>
              <span>Best Streak</span>
            </div>
          </div>
        </div>

        <div class="heatmap-scroll" data-lenis-prevent>
          <div class="heatmap-months-labels">
            <span style="width:26px; flex-shrink:0;"></span>
            ${monthLabels.map((m) => `<span>${m.name}</span>`).join('')}
          </div>
          <div class="heatmap-body">
            <div class="heatmap-day-labels">
              <span>Mon</span>
              <span>Wed</span>
              <span>Fri</span>
            </div>
            <div class="heatmap-squares-grid" id="heatmap-squares-grid">
              ${squareData
                .map(
                  (sq) =>
                    `<div class="heat-sq l-${sq.level}" data-count="${sq.count}" data-date="${sq.date}" title="${sq.count === 0 ? 'No' : sq.count} contributions on ${sq.date}"></div>`
                )
                .join('')}
            </div>
          </div>
        </div>

        <div class="heatmap-legend">
          <div class="github-sync-indicator">
            <span class="sync-dot" aria-hidden="true"></span>
            <span id="heatmap-hover-status">Hover any day to inspect activity</span>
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
      statusEl.textContent = 'Hover any day to inspect activity';
    });
  }

  fetch('https://api.github.com/users/Hazem-0')
    .then((res) => (res.ok ? res.json() : null))
    .then((data) => {
      if (data && data.public_repos !== undefined) {
        const repoEl = document.getElementById('gh-public-repos');
        const followersEl = document.getElementById('gh-followers');
        if (repoEl) repoEl.textContent = String(data.public_repos);
        if (followersEl) followersEl.textContent = String(data.followers);
      }
    })
    .catch(() => {});

  fetch('https://github-contributions-api.jogruber.de/v4/Hazem-0')
    .then((res) => (res.ok ? res.json() : null))
    .then((data) => {
      if (data && Array.isArray(data.contributions)) {
        const sorted = [...data.contributions].sort((a: { date: string }, b: { date: string }) =>
          a.date.localeCompare(b.date)
        );
        const today = new Date();
        const last364 = sorted.filter((x: { date: string }) => new Date(x.date) <= today).slice(-364);
        const total = last364.reduce((acc: number, cur: { count?: number }) => acc + (cur.count || 0), 0);
        const totalEl = document.getElementById('gh-total-contribs');
        if (totalEl && total > 0) totalEl.textContent = total.toLocaleString();

        if (grid && last364.length > 0) {
          const squares = grid.querySelectorAll<HTMLElement>('.heat-sq');
          last364.forEach((c: { level: number; count: number; date: string }, idx: number) => {
            const sq = squares[idx];
            if (!sq) return;
            sq.className = `heat-sq l-${c.level}`;
            sq.setAttribute('data-count', String(c.count));
            const dateStr = new Date(c.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
            sq.setAttribute('data-date', dateStr);
            sq.setAttribute('title', `${c.count === 0 ? 'No' : c.count} contributions on ${dateStr}`);
          });
        }
      }
    })
    .catch(() => {});
}
