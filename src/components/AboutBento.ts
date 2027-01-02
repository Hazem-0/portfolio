// Chapter 6A — Single Compact Human About Row (6-col Bio + 3-col Warm 3D Globe + 3-col Cairo Clock)
// Zero duplicate Education, Stats, or Contact CTA blocks!
import { renderClockDial, initClockDial } from './ClockDial';
import { initGlobe3D } from './Globe3D';
import { playSuccessSound } from '../utils/audio';
import { iconSvg } from '../utils/icons';
import profile from '../content/profile.json';

export function renderAboutBento(): string {
  return `
    <section id="about" class="section-wrapper container">
      <div class="section-header" data-enter>
        <div class="section-header-top">
          <span class="pill-badge">ABOUT &amp; CONTACT</span>
        </div>
        <h2 class="section-title">Let’s Build Something Reliable</h2>
        <p class="section-subtitle">Based in Cairo and collaborating cleanly across EMEA, Americas, and Asia-Pacific timezones.</p>
      </div>

      <div class="about-compact-row" data-enter>
        <!-- Left (6 cols): Human Bio & Philosophy -->
        <div class="bento-card about-bio-card">
          <div class="profile-avatar-row">
            <div class="avatar-badge">HA</div>
            <div>
              <h3 class="profile-name">Hazem Abdelraouf</h3>
              <p class="profile-title">Software Engineer · Mobile, Desktop &amp; AI</p>
            </div>
          </div>

          <p class="profile-bio-text">
            I care deeply about software that feels responsive on real hardware — resilient offline, cleanly architected so teams can ship faster, and easy to reason about under the hood.
          </p>

          <blockquote class="about-quote">
            “Great software feels effortless to use — fast to respond, resilient offline, and architected cleanly enough to evolve without friction.”
          </blockquote>

          <div class="profile-actions-row">
            <button type="button" class="copy-email-pill" id="bento-copy-email" title="Click to copy email">
              <span>${profile.email}</span>
              <span id="copy-email-icon">${iconSvg('copy', { size: 13 })}</span>
            </button>
            <a href="tel:${profile.phone.replace(/\s+/g, '')}" class="copy-email-pill tabular" title="Call ${profile.phone}">
              <span>${profile.phone}</span>
              <span>${iconSvg('phone', { size: 13 })}</span>
            </a>
            <span class="location-tag">${iconSvg('map-pin', { size: 13 })} ${profile.location}</span>
          </div>
        </div>

        <!-- Middle (3 cols): Dual-Theme Warm 3D Globe -->
        <div class="bento-card about-widget-card">
          <div class="card-header-row">
            <span class="card-eyebrow">TIMEZONES</span>
            <span class="timezone-utc-badge">UTC+3</span>
          </div>
          <div class="globe-canvas-wrapper">
            <canvas id="globe-canvas" width="170" height="170"></canvas>
          </div>
          <div class="globe-city-pills" role="group" aria-label="Rotate globe to region">
            <button type="button" class="globe-city-btn active" data-globe-region="global">Global</button>
            <button type="button" class="globe-city-btn" data-globe-region="emea">EMEA</button>
            <button type="button" class="globe-city-btn" data-globe-region="americas">Americas</button>
            <button type="button" class="globe-city-btn" data-globe-region="apac">APAC</button>
          </div>
        </div>

        <!-- Right (3 cols): Dual-Theme Cairo Watch Dial -->
        <div class="bento-card about-widget-card">
          <div class="card-header-row">
            <span class="card-eyebrow">CAIRO TIME</span>
            <span class="clock-sync-tag">LIVE</span>
          </div>
          ${renderClockDial()}
        </div>
      </div>
    </section>
  `;
}

export function initAboutBentoEvents(): void {
  initClockDial();
  initGlobe3D('globe-canvas');

  const copyBtn = document.getElementById('bento-copy-email');
  const copyIcon = document.getElementById('copy-email-icon');
  copyBtn?.addEventListener('click', () => {
    navigator.clipboard.writeText(profile.email).catch(() => {});
    playSuccessSound();
    if (copyIcon) copyIcon.innerHTML = iconSvg('check', { size: 13, color: 'var(--cat-emerald)', strokeWidth: 2.5 });
    window.setTimeout(() => {
      if (copyIcon) copyIcon.innerHTML = iconSvg('copy', { size: 13 });
    }, 1800);
  });
}
