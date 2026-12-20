import { getThemeIcon } from './icons';

// Theme Manager Utility (Light / Dark Mode)
export type ThemeMode = 'dark' | 'light';

export function initTheme(): ThemeMode {
  const savedTheme = localStorage.getItem('portfolio_theme') as ThemeMode | null;
  const preferredTheme: ThemeMode = savedTheme || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'dark'); // Default to dark for maximum wow factor!
  applyTheme(preferredTheme);
  return preferredTheme;
}

export function applyTheme(theme: ThemeMode): void {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('portfolio_theme', theme);
  
  const isDark = theme === 'dark';
  const icon = document.getElementById('theme-toggle-icon');
  const dockIcon = document.getElementById('dock-theme-icon');
  if (icon) {
    icon.innerHTML = getThemeIcon(isDark);
  }
  if (dockIcon) {
    dockIcon.innerHTML = getThemeIcon(isDark);
  }
}

export function toggleTheme(): ThemeMode {
  const current = document.documentElement.getAttribute('data-theme') as ThemeMode;
  const newTheme: ThemeMode = current === 'dark' ? 'light' : 'dark';
  applyTheme(newTheme);
  return newTheme;
}

