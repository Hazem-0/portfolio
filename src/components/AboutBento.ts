// Commercial & Engineering Profile Component — Bento Grid
import { renderClockDial, initClockDial } from './ClockDial';
import { initGlobe3D } from './Globe3D';
import { playSuccessSound } from '../utils/audio';
import { iconSvg } from '../utils/icons';

export function renderAboutBento(): string {
  return `
    <section id="about" class="section-wrapper bento-section container">
      <div class="section-header">
        <div class="section-header-top">
          <span class="pill-badge blue">
            ${iconSvg('user', { size: 13, className: 'badge-icon' })}
            ABOUT ME
          </span>
          <div class="section-header-rule" aria-hidden="true"></div>
        </div>
        <h2 class="section-title">Engineering Scalable Software Systems</h2>
        <p class="section-subtitle">Crafting apps, solving problems, and learning new skills across mobile, desktop, and AI.</p>
      </div>

      <div class="bento-grid">

        <!-- Row 1, Col 1: Profile (Card 1) -->
        <div class="bento-card bento-card-profile spotlight-card">
          <div class="spotlight-overlay"></div>
          <div>
            <div class="profile-avatar-row">
              <div class="avatar-badge">
                <span>HA</span>
                <div class="avatar-ring-glow"></div>
              </div>
              <div class="profile-heading-group">
                <div class="profile-name-verified">
                  <h3 class="profile-name">Hazem Abdelraouf</h3>
                  <span class="verified-badge" title="Verified Software Engineer">${iconSvg('check', { size: 11, strokeWidth: 3 })}</span>
                </div>
                <p class="profile-title">Software Engineer · Mobile, Cross-Platform &amp; Systems</p>
              </div>
            </div>
            <p class="profile-bio-text">
              Software developer crafting apps, solving problems, and learning new skills. I work across Kotlin, Flutter, Swift, C#/.NET, and C++ to build fast, reliable software.
            </p>
            <div class="profile-mini-tags">
              <span>Kotlin &amp; Jetpack Compose</span>
              <span>Flutter &amp; KMP</span>
              <span>Swift &amp; SwiftUI</span>
              <span>C# / .NET &amp; C++</span>
            </div>
          </div>

          <div class="profile-actions-row">
            <button class="copy-email-pill" id="bento-copy-email" title="Click to copy email">
              <span>hazemabdelraouf6@gmail.com</span>
              <span class="copy-icon" id="copy-email-icon" style="display:inline-flex; align-items:center; gap:3px;">${iconSvg('copy', { size: 13 })}</span>
            </button>
            <span class="location-tag" style="display:inline-flex; align-items:center; gap:4px;">
              ${iconSvg('map-pin', { size: 13, color: 'var(--accent-blue)' })}
              Cairo, Egypt
            </span>
          </div>
        </div>

        <!-- Row 1, Col 2: Timezone Globe (Card 2) -->
        <div class="bento-card bento-card-timezone spotlight-card">
          <div class="spotlight-overlay"></div>
          <div style="width: 100%;">
            <div class="card-header-row">
              <span class="card-eyebrow">REMOTE &amp; ON-SITE READY</span>
              <span class="timezone-utc-badge">UTC+3 · Remote Ready</span>
            </div>
            <h3 class="card-title">Available Worldwide, <span>working with teams across timezones</span></h3>
            <div class="globe-city-pills" role="group" aria-label="Rotate globe to region">
              <button type="button" class="globe-city-btn active" data-globe-region="global">Global</button>
              <button type="button" class="globe-city-btn" data-globe-region="emea">EMEA</button>
              <button type="button" class="globe-city-btn" data-globe-region="americas">Americas</button>
              <button type="button" class="globe-city-btn" data-globe-region="apac">Asia-Pacific</button>
            </div>
          </div>
          <div class="globe-canvas-wrapper">
            <canvas id="globe-canvas" width="240" height="200"></canvas>
          </div>
        </div>

        <!-- Row 1, Col 3: Education (Card 3) -->
        <div class="bento-card bento-card-education spotlight-card">
          <div class="spotlight-overlay"></div>
          <div class="card-header-row">
            <span class="card-header-icon" style="display:inline-flex; align-items:center;">${iconSvg('graduation-cap', { size: 16, color: 'var(--accent-blue)' })}</span>
            <span class="card-eyebrow">EDUCATION &amp; TRAINING</span>
          </div>
          <div class="edu-nested-card">
            <div class="edu-inst-name">Information Technology Institute (ITI)</div>
            <div class="edu-degree-text">9-Month Professional Diploma · Native Mobile Applications</div>
            <div class="edu-meta-row">
              <span class="edu-years">Oct 2024 — Jul 2025</span>
              <span class="status-pill active">Smart Village</span>
            </div>
          </div>
          <div class="edu-nested-card">
            <div class="edu-inst-name">Ain Shams University</div>
            <div class="edu-degree-text">B.Sc. Computer Science · Grade B+</div>
            <div class="edu-meta-row">
              <span class="edu-years">Sep 2021 — May 2025</span>
              <span class="status-pill done">AI Grad Project: Excellent</span>
            </div>
          </div>
        </div>

        <!-- Row 2, Col 1: Available CTA (Card 4) -->
        <div class="bento-card bento-card-cta spotlight-card">
          <div class="spotlight-overlay"></div>
          <div>
            <div class="cta-status-line">
              <span class="status-dot"></span>
              <span class="status-text">OPEN FOR PROJECTS &amp; ROLES</span>
            </div>
            <h3 class="cta-headline">HAVE A PRODUCT IDEA?<br/><span class="cta-highlight">LET'S ENGINEER IT</span> <em>together.</em></h3>
            <p class="cta-subtext">Available for full-time software engineering roles, startup MVPs, and freelance builds across mobile, desktop, and web.</p>
          </div>
          <div class="cta-buttons-group">
            <a href="#contact" class="pill-cta-btn shimmer-btn">
              <span>Start a Conversation</span>
              ${iconSvg('arrow-right', { size: 13 })}
            </a>
            <a href="/cv.pdf" download class="pill-cta-btn secondary">
              ${iconSvg('download', { size: 14 })}
              <span>Download CV</span>
            </a>
          </div>
        </div>

        <!-- Row 2, Col 2: Watch Dial Card (Card 5 - Dedicated Cell) -->
        <div class="bento-card bento-card-clock spotlight-card">
          <div class="spotlight-overlay"></div>
          <div class="card-header-row" style="width: 100%; margin-bottom: 4px;">
            <span class="card-eyebrow">CAIRO LOCAL TIME</span>
            <span class="clock-sync-tag">LIVE</span>
          </div>
          ${renderClockDial()}
        </div>

        <!-- Row 2, Col 3: Product Delivery Workflow Card (Card 6) -->
        <div class="bento-card bento-card-quote spotlight-card">
          <div class="spotlight-overlay"></div>
          <div class="quote-decorative-mark">“</div>
          <div class="card-header-row">
            <span class="card-eyebrow">HOW I DELIVER</span>
          </div>
          <div class="quote-body">
            <p class="quote-italic-text">Great software feels effortless to use — fast to respond, resilient offline, and architected cleanly enough to evolve without friction.</p>
            <div class="quote-author-tag">HAZEM ABDELRAOUF · SOFTWARE ENGINEER</div>
          </div>
        </div>

        <!-- Row 3: 3 Equal Stat Cards -->
        <div class="bento-stats-row">
          <div class="stat-card-item spotlight-card">
            <div class="spotlight-overlay"></div>
            <div class="stat-icon" style="display:flex; align-items:center; justify-content:center;">${iconSvg('code-2', { size: 22, color: 'var(--accent-blue)' })}</div>
            <div class="stat-number-bold" data-count-up="12" data-suffix="+">12+</div>
            <div class="stat-label">Shipped Projects</div>
          </div>

          <div class="stat-card-item spotlight-card">
            <div class="spotlight-overlay"></div>
            <div class="stat-icon" style="display:flex; align-items:center; justify-content:center;">${iconSvg('layers', { size: 22, color: 'var(--accent-cyan)' })}</div>
            <div class="stat-number-bold" data-count-up="5">5</div>
            <div class="stat-label">Target Platforms</div>
          </div>

          <div class="stat-card-item spotlight-card">
            <div class="spotlight-overlay"></div>
            <div class="stat-icon" style="display:flex; align-items:center; justify-content:center;">${iconSvg('graduation-cap', { size: 22, color: 'var(--accent-purple)' })}</div>
            <div class="stat-number-bold">CS + ITI</div>
            <div class="stat-label">B.Sc. CS &amp; 9-Month Diploma</div>
          </div>
        </div>

      </div>
    </section>
  `;
}

export function initAboutBentoEvents(): void {
  initClockDial();
  initGlobe3D('globe-canvas');

  // Copy Email Pill Handler
  const copyBtn = document.getElementById('bento-copy-email');
  const copyIcon = document.getElementById('copy-email-icon');
  copyBtn?.addEventListener('click', () => {
    navigator.clipboard.writeText('hazemabdelraouf6@gmail.com');
    playSuccessSound();
    if (copyIcon) copyIcon.innerHTML = `${iconSvg('check', { size: 13, color: '#34D399' })} Copied!`;
    setTimeout(() => {
      if (copyIcon) copyIcon.innerHTML = `${iconSvg('copy', { size: 13 })}`;
    }, 2000);
  });
}
