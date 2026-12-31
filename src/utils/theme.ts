import { getThemeIcon } from './icons';

export type ThemeMode = 'dark' | 'light';

export function initTheme(): ThemeMode {
  let preferredTheme: ThemeMode = 'dark';
  try {
    const saved = localStorage.getItem('portfolio_theme') as ThemeMode | null;
    if (saved === 'dark' || saved === 'light') preferredTheme = saved;
  } catch {
    preferredTheme = 'dark';
  }
  applyTheme(preferredTheme);
  return preferredTheme;
}

export function applyTheme(theme: ThemeMode): void {
  document.documentElement.setAttribute('data-theme', theme);
  try {
    localStorage.setItem('portfolio_theme', theme);
  } catch {
    // ignore storage quota errors
  }

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', theme === 'dark' ? '#000000' : '#FFFFFF');
  }

  const icon = document.getElementById('theme-toggle-icon');
  if (icon) icon.innerHTML = getThemeIcon(theme === 'dark', 16);

  const btn = document.getElementById('theme-toggle-btn');
  if (btn) {
    const label = theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode';
    btn.setAttribute('aria-label', label);
    btn.setAttribute('title', label);
  }
}

export function toggleTheme(): ThemeMode {
  const current = document.documentElement.getAttribute('data-theme') as ThemeMode;
  const next: ThemeMode = current === 'light' ? 'dark' : 'light';
  applyTheme(next);
  return next;
}
