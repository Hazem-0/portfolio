import { iconSvg } from '../utils/icons';

// Hero Section — Stable, Clean & Balanced Centered Layout
export function renderHeroSection(): string {
  const name1 = 'Hazem';
  const name2 = 'Abdelraouf';
  const renderChars = (word: string, offset = 0) =>
    word.split('').map((ch, i) =>
      `<span class="hero-char" style="animation-delay:${(i + offset) * 35}ms">${ch}</span>`
    ).join('');

  return `
    <header id="hero" class="hero-section">

      <!-- Scroll Progress Bar -->
      <div id="scroll-progress-bar" class="scroll-progress-bar"></div>

      <!-- Layered frosted glass top fade -->
      <div class="hero-top-blur" aria-hidden="true">
        <div class="blur-layer-1"></div>
        <div class="blur-layer-2"></div>
      </div>

      <!-- Ambient Radial Glow -->
      <div class="hero-ambient-spotlight" aria-hidden="true"></div>

      <!-- Animated Beam Background SVG -->
      <svg class="hero-beams-bg" viewBox="-380 -650 1470 1530" preserveAspectRatio="none" fill="none" aria-hidden="true">
        ${Array.from({length: 10}, (_, i) => {
          const offset = i * 36;
          return `<path class="beam-static" d="M${-380 + offset} ${-189 - offset}C${-380 + offset} ${-189 - offset} ${-312 + offset} ${216 - offset} ${152 + offset} ${343 - offset}C${616 + offset} ${470 - offset} ${684 + offset} ${875 - offset} ${684 + offset} ${875 - offset}" stroke="url(#beams-radial)" stroke-opacity="0.14" stroke-width="0.8"/>`;
        }).join('\n        ')}

        ${[0, 1, 2, 3, 4].map((i) => {
          const offset = i * 72;
          return `<path class="beam-path beam-${i + 1}" d="M${-352 + offset} ${-221 - offset}C${-352 + offset} ${-221 - offset} ${-284 + offset} ${184 - offset} ${180 + offset} ${311 - offset}C${644 + offset} ${438 - offset} ${712 + offset} ${843 - offset} ${712 + offset} ${843 - offset}" stroke="url(#beam-gradient)" stroke-width="2" stroke-dasharray="90 3000" stroke-dashoffset="3200"/>`;
        }).join('\n        ')}

        <defs>
          <radialGradient id="beams-radial" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(355 115) rotate(90) scale(765 735)">
            <stop offset="0%" stop-color="var(--accent-blue)"/>
            <stop offset="40%" stop-color="var(--accent-blue)"/>
            <stop offset="100%" stop-color="var(--accent-blue)" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="beam-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#22D3EE" stop-opacity="0"/>
            <stop offset="25%" stop-color="#22D3EE"/>
            <stop offset="65%" stop-color="#3B82F6"/>
            <stop offset="100%" stop-color="#38BDF8" stop-opacity="0"/>
          </linearGradient>
        </defs>
      </svg>

      <!-- Hero Content -->
      <div class="hero-main-box container">

        <!-- Live Status Pill -->
        <div class="hero-status-pill">
          <span class="hero-status-text">Available for Mobile Projects &amp; Roles · Cairo, EG</span>
        </div>

        <h1 class="hero-name-title" aria-label="Hazem Abdelraouf">
          <span class="hero-name-line">
            ${renderChars(name1, 0)}
          </span>
          <span class="hero-name-line hero-name-line-2">
            ${renderChars(name2, name1.length)}
          </span>
        </h1>

        <div class="hero-tagline-wrapper" aria-live="polite">
          <span class="hero-tagline-prefix">— </span>
          <span id="hero-typewriter" class="hero-tagline-text">Mobile App Developer</span>
          <span class="hero-typewriter-cursor" aria-hidden="true">|</span>
        </div>

        <p class="hero-summary-lead">
          I build fast, reliable mobile applications for <strong>Android</strong> and <strong>iOS</strong> using <strong>Kotlin &amp; Jetpack Compose</strong>, <strong>Flutter</strong>, <strong>Kotlin Multiplatform</strong>, and <strong>SwiftUI</strong>.
        </p>

        <div class="hero-cta-row">
          <a href="#projects" class="hero-cta-btn primary shimmer-btn" id="cta-projects">
            <span class="btn-text">View My Apps</span>
            <span class="btn-arrow">${iconSvg('arrow-right', { size: 15 })}</span>
          </a>
          <a href="#emulator" class="hero-cta-btn emulator-btn" id="cta-emulator">
            ${iconSvg('smartphone', { size: 15 })}
            <span class="btn-text">Try Live Emulator</span>
          </a>
          <a href="/cv.pdf" download class="hero-cta-btn secondary" id="cta-cv" title="Download Official CV (PDF)">
            ${iconSvg('download', { size: 15 })}
            <span class="btn-text">Download CV</span>
          </a>
        </div>

        <!-- Clean Social Links Row -->
        <div class="hero-socials-row" aria-label="Social Links">
          <a href="https://github.com/Hazem-0" target="_blank" rel="noopener" class="hero-social-pill" aria-label="GitHub">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
            <span>GitHub</span>
          </a>
          <a href="https://linkedin.com/in/hazem-abdelraouf" target="_blank" rel="noopener" class="hero-social-pill" aria-label="LinkedIn">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>
            <span>LinkedIn</span>
          </a>
          <a href="mailto:hazemabdelraouf6@gmail.com" class="hero-social-pill" aria-label="Email">
            ${iconSvg('mail', { size: 15 })}
            <span>Email Me</span>
          </a>
        </div>

      </div>
    </header>
  `;
}

export function initHeroEvents(): void {
  // Clean and stable
}
