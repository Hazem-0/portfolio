// Navbar — Clean Capsule Navigation (No Sound Button) + Responsive Mobile Bar
import { toggleTheme, initTheme } from '../utils/theme';
import { iconSvg, getGreetingIcon, getThemeIcon } from '../utils/icons';

export function renderHazemLogoSvg(size = 50, idPrefix = 'nav'): string {
  return `
    <svg width="${size}" height="${size}" viewBox="48 8 144 144" fill="none" class="hazem-orbital-svg" aria-hidden="true">
      <defs>
        <linearGradient id="${idPrefix}-orb-grad" x1="50" y1="15" x2="190" y2="145" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="var(--logo-stroke-1, #38BDF8)"/>
          <stop offset="100%" stop-color="var(--logo-stroke-2, #2563EB)"/>
        </linearGradient>
      </defs>
      <!-- Outer Orbital Ring (Z & E top/bottom arcs) -->
      <path d="M 120 16 A 64 64 0 1 0 120 144" stroke="url(#${idPrefix}-orb-grad)" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Z Diagonal + H left chord -->
      <path d="M 88 25 L 74 124" stroke="url(#${idPrefix}-orb-grad)" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- H & E & A Horizontal Equator (Over left strokes, under center A) -->
      <path d="M 56 80 L 154 64" stroke="var(--logo-accent, #22D3EE)" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- H right chord + A Peak -->
      <path d="M 102 140 L 120 16" stroke="url(#${idPrefix}-orb-grad)" stroke-width="10.5" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- A right chord + M peaks inside right hemisphere -->
      <path d="M 120 16 L 150 96" stroke="url(#${idPrefix}-orb-grad)" stroke-width="10.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 150 96 L 174 46 A 64 64 0 0 1 168 122" stroke="url(#${idPrefix}-orb-grad)" stroke-width="10.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `;
}

export function renderNavbar(): string {
  const hour = new Date().getHours();
  const greetingText = hour < 12 ? 'Good Morning' : hour < 18 ? 'Good Afternoon' : 'Good Evening';
  const isDark = true;

  return `
    <!-- Fixed Logo (#5 Circular Orbital Coin) -->
    <a href="#hero" class="nav-logo-fixed" id="nav-logo" title="Hazem Abdelraouf — Software Engineer" aria-label="Hazem Abdelraouf — Go to Top">
      ${renderHazemLogoSvg(50, 'nav')}
      <div class="nav-logo-ring" aria-hidden="true"></div>
    </a>

    <!-- Capsule Navbar (Desktop & Tablet) -->
    <header class="navbar-fixed" id="main-navbar">
      <div class="nav-glow-beam" aria-hidden="true"></div>

      <!-- Greeting / Status Badge -->
      <a href="#contact" class="nav-greeting-state" id="nav-greeting" title="Available for Software Engineering Projects & Roles">
        <span class="nav-status-dot" aria-hidden="true"></span>
        <span class="nav-greeting-icon-box" style="display:inline-flex; align-items:center;">
          ${getGreetingIcon(hour, 14)}
        </span>
        <span class="nav-greeting-text">${greetingText}</span>
      </a>

      <!-- Main Navigation Links -->
      <nav class="nav-links-state" id="nav-links-state" aria-label="Main Navigation">
        <ul class="nav-links" role="list">
          <li class="nav-link-item"><a href="#about"      class="nav-link" data-section="about">About</a></li>
          <li class="nav-link-item"><a href="#projects"   class="nav-link" data-section="projects">Work</a></li>
          <li class="nav-link-item"><a href="#emulator"   class="nav-link" data-section="emulator">Live Lab</a></li>
          <li class="nav-link-item"><a href="#experience" class="nav-link" data-section="experience">Experience</a></li>
          <li class="nav-link-item"><a href="#skills"     class="nav-link" data-section="skills">Skills</a></li>
          <li class="nav-link-item"><a href="#contact"    class="nav-link" data-section="contact">Contact</a></li>
        </ul>
      </nav>

      <!-- Actions (Command Palette + Theme Toggle) -->
      <div class="nav-actions-group">
        <button class="nav-action-btn cmd-trigger-btn" id="nav-cmd-btn" title="Quick Navigation & Search (Ctrl+K)" data-cmd-trigger aria-label="Open Command Palette">
          <span style="font-size: 0.74rem; font-weight: 800; font-family: var(--font-mono);">⌘K</span>
        </button>

        <button class="nav-action-btn" id="theme-toggle-btn" title="Toggle Light/Dark Theme" aria-label="Toggle Light/Dark Theme">
          <span id="theme-toggle-icon" style="display:inline-flex; align-items:center;">${getThemeIcon(isDark, 16)}</span>
        </button>
      </div>
    </header>

    <!-- Mobile Bottom Navigation Bar (Screens <= 768px) -->
    <nav class="mobile-bottom-nav" id="mobile-bottom-nav" aria-label="Mobile Navigation">
      <a href="#about" class="mobile-nav-item" data-section="about" aria-label="About">
        <span class="mobile-nav-icon">${iconSvg('user', { size: 18 })}</span>
        <span class="mobile-nav-text">About</span>
      </a>
      <a href="#projects" class="mobile-nav-item" data-section="projects" aria-label="Work">
        <span class="mobile-nav-icon">${iconSvg('layers', { size: 18 })}</span>
        <span class="mobile-nav-text">Work</span>
      </a>
      <a href="#emulator" class="mobile-nav-item" data-section="emulator" aria-label="Live Lab">
        <span class="mobile-nav-icon">${iconSvg('smartphone', { size: 18 })}</span>
        <span class="mobile-nav-text">Live Lab</span>
      </a>
      <a href="#skills" class="mobile-nav-item" data-section="skills" aria-label="Skills">
        <span class="mobile-nav-icon">${iconSvg('code-2', { size: 18 })}</span>
        <span class="mobile-nav-text">Skills</span>
      </a>
      <a href="#contact" class="mobile-nav-item" data-section="contact" aria-label="Contact">
        <span class="mobile-nav-icon">${iconSvg('mail', { size: 18 })}</span>
        <span class="mobile-nav-text">Contact</span>
      </a>
    </nav>
  `;
}

export function initNavbarEvents(): void {
  initTheme();

  const navbar = document.getElementById('main-navbar');
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('.nav-link, .mobile-nav-item'));

  // Theme toggles
  const updateThemeIcons = () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const t1 = document.getElementById('theme-toggle-icon');
    if (t1) t1.innerHTML = getThemeIcon(isDark, 16);
  };

  const handleThemeToggle = () => {
    toggleTheme();
    updateThemeIcons();
  };

  document.getElementById('theme-toggle-btn')?.addEventListener('click', handleThemeToggle);
  updateThemeIcons();

  // Compact greeting on scroll while keeping links visible
  function updateNavbarState() {
    const scrollY = window.scrollY;
    if (scrollY > 48) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', updateNavbarState, { passive: true });
  window.addEventListener('resize', updateNavbarState, { passive: true });
  updateNavbarState();

  // Scroll Spy
  const sections = document.querySelectorAll<HTMLElement>('header[id], section[id]');
  window.addEventListener('scroll', () => {
    let current = 'hero';
    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - 220) current = section.id;
    });
    links.forEach(link => {
      const isActive = link.getAttribute('data-section') === current;
      link.classList.toggle('active', isActive);
    });
  }, { passive: true });
}
