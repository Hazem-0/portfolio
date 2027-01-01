// Chapter 5B — Compact Integrated Open Source & GitHub Heatmap Strip (inline KPI bar, zero sprawl)
import { iconSvg } from '../utils/icons';
import realGithubData from '../data/githubData.json';

interface ContributionItem {
  date: string;
  count: number;
  level: number;
}

interface SquareItem {
  level: number;
  count: number;
  date: string;
  isoDate: string;
}

interface CalendarView {
  squares: SquareItem[];
  monthLabels: { name: string; col: number }[];
  weeksCount: number;
  totalContributions: number;
  longestStreakDays: number;
}

function parseIsoDate(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

function toIsoDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function buildCalendarView(rawItems: ContributionItem[]): CalendarView {
  const byDate = new Map<string, ContributionItem>();
  const todayIso = toIsoDate(new Date());

  for (const item of rawItems) {
    if (!item || typeof item.date !== 'string') continue;
    if (item.date <= todayIso) {
      byDate.set(item.date, {
        date: item.date,
        count: Number(item.count) || 0,
        level: Number(item.level) || 0,
      });
    }
  }

  const sortedDates = Array.from(byDate.keys()).sort();
  if (sortedDates.length === 0) {
    return { squares: [], monthLabels: [], weeksCount: 0, totalContributions: 0, longestStreakDays: 0 };
  }

  const lastDate = parseIsoDate(sortedDates[sortedDates.length - 1]);
  const lastSunday = new Date(lastDate.getFullYear(), lastDate.getMonth(), lastDate.getDate() - lastDate.getDay());
  const startSunday = new Date(lastSunday.getFullYear(), lastSunday.getMonth(), lastSunday.getDate() - 52 * 7);

  const squares: SquareItem[] = [];
  let totalContributions = 0;
  let curStreak = 0;
  let longestStreakDays = 0;

  const cursor = new Date(startSunday.getFullYear(), startSunday.getMonth(), startSunday.getDate());
  while (cursor <= lastDate) {
    const iso = toIsoDate(cursor);
    const entry = byDate.get(iso);
    const count = entry ? entry.count : 0;
    const level = entry ? entry.level : 0;
    const dateStr = cursor.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

    squares.push({ level, count, date: dateStr, isoDate: iso });
    totalContributions += count;

    if (count > 0) {
      curStreak++;
      if (curStreak > longestStreakDays) longestStreakDays = curStreak;
    } else {
      curStreak = 0;
    }

    cursor.setDate(cursor.getDate() + 1);
  }

  const weeksCount = Math.ceil(squares.length / 7);
  const monthLabels: { name: string; col: number }[] = [];
  let lastMonth = -1;

  for (let w = 0; w < weeksCount; w++) {
    const weekItems = squares.slice(w * 7, w * 7 + 7);
    if (weekItems.length === 0) continue;

    // Prefer a week containing the 1st of a month, or column 0 for the starting month
    const firstOfMonth = weekItems.find((sq) => sq.isoDate.endsWith('-01'));
    const refDate = parseIsoDate(firstOfMonth ? firstOfMonth.isoDate : weekItems[0].isoDate);
    const m = refDate.getMonth();

    if (m !== lastMonth) {
      const prevCol = monthLabels.length > 0 ? monthLabels[monthLabels.length - 1].col : -99;
      if (w === 0 || w - prevCol >= 3) {
        monthLabels.push({
          name: refDate.toLocaleDateString('en-US', { month: 'short' }),
          col: w,
        });
        lastMonth = m;
      }
    }
  }

  return { squares, monthLabels, weeksCount, totalContributions, longestStreakDays };
}

function renderMonthSpans(view: CalendarView): string {
  return view.monthLabels
    .map((m) => `<span style="grid-column: ${m.col + 1};">${m.name}</span>`)
    .join('');
}

function renderSquareDivs(view: CalendarView): string {
  return view.squares
    .map(
      (sq) =>
        `<div class="heat-sq l-${sq.level}" data-count="${sq.count}" data-date="${sq.date}" data-iso="${sq.isoDate}" title="${sq.count === 0 ? 'No' : sq.count} contribution${sq.count === 1 ? '' : 's'} on ${sq.date}"></div>`
    )
    .join('');
}

export function renderContributionsSection(): string {
  const initialView = buildCalendarView((realGithubData.contributions || []) as ContributionItem[]);
  const totalContribs = realGithubData.totalContributionsLastYear || initialView.totalContributions;
  const reposCount = realGithubData.publicRepos;
  const followersCount = realGithubData.followers;
  const streakDays = realGithubData.longestStreakDays || initialView.longestStreakDays;
  const weeksStyle = `--weeks: ${initialView.weeksCount || 53};`;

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
            <span class="heatmap-months-spacer" aria-hidden="true"></span>
            <div class="heatmap-months-grid" id="heatmap-months-grid" style="${weeksStyle}">
              ${renderMonthSpans(initialView)}
            </div>
          </div>
          <div class="heatmap-body">
            <div class="heatmap-day-labels">
              <span>Mon</span>
              <span>Wed</span>
              <span>Fri</span>
            </div>
            <div class="heatmap-squares-grid" id="heatmap-squares-grid" style="${weeksStyle}">
              ${renderSquareDivs(initialView)}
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
  const monthsGrid = document.getElementById('heatmap-months-grid');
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
        const liveView = buildCalendarView(data.contributions as ContributionItem[]);
        if (liveView.squares.length === 0) return;

        const totalEl = document.getElementById('gh-total-contribs');
        const streakEl = document.getElementById('gh-longest-streak');
        if (totalEl && liveView.totalContributions > 0) {
          totalEl.textContent = liveView.totalContributions.toLocaleString();
        }
        if (streakEl && liveView.longestStreakDays > 0) {
          streakEl.textContent = `${liveView.longestStreakDays}d`;
        }

        if (monthsGrid) {
          monthsGrid.style.setProperty('--weeks', String(liveView.weeksCount));
          monthsGrid.innerHTML = renderMonthSpans(liveView);
        }
        if (grid) {
          grid.style.setProperty('--weeks', String(liveView.weeksCount));
          grid.innerHTML = renderSquareDivs(liveView);
        }
      }
    })
    .catch(() => {});
}
