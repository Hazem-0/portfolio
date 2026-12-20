// Main Application Entry Point for Hazem Abdelraouf's Portfolio
import './styles/tokens.css';
import './styles/global.css';
import './styles/navbar.css';
import './styles/hero.css';
import './styles/bento.css';
import './styles/timeline.css';
import './styles/skills.css';
import './styles/projects.css';
import './styles/phone.css';
import './styles/contributions.css';
import './styles/contact.css';
import './styles/components.css';

import { renderNavbar, initNavbarEvents, renderHazemLogoSvg } from './components/Navbar';
import { renderHeroSection } from './components/HeroSection';
import { renderAboutBento, initAboutBentoEvents } from './components/AboutBento';
import { renderExperienceTimeline } from './components/ExperienceTimeline';
import { renderSkillsSection, initSkillsCloudCanvas } from './components/SkillsSection';
import { renderProjectsSection, initProjectsEvents } from './components/ProjectsSection';
import { renderAndroidEmulator, initAndroidEmulatorEvents } from './components/AndroidEmulator';
import { renderContributionsSection, initContributionsEvents } from './components/ContributionsSection';
import { renderContactSection, initContactEvents } from './components/ContactSection';
import { renderCommandPalette, initCommandPaletteEvents } from './components/CommandPalette';
import { renderProjectModal, initProjectModalEvents } from './components/ProjectModal';
import { initInteractiveCanvas } from './utils/canvasBg';
import { initEasterEggs } from './utils/easterEggs';
import {
  initScrollProgress,
  initScrollReveal,
  initCountUps,
  initStaggeredReveal,
  initTypewriterCycler,
  initSpotlightCards,
  initTimelineScrollSpine,
} from './utils/animations';

function mountApp(): void {
  const app = document.getElementById('app');
  if (!app) return;

  app.innerHTML = `
    ${renderNavbar()}

    <main>
      ${renderHeroSection()}
      ${renderAboutBento()}
      ${renderProjectsSection()}
      ${renderAndroidEmulator()}
      ${renderExperienceTimeline()}
      ${renderSkillsSection()}
      ${renderContributionsSection()}
      ${renderContactSection()}
    </main>

    <!-- Interactive Command Palette (Ctrl+K) -->
    ${renderCommandPalette()}

    <!-- Interactive Project Modal -->
    ${renderProjectModal()}

    <!-- Footer -->
    <footer class="site-footer">
      <div class="footer-inner container">
        <div class="footer-brand" style="display:inline-flex; align-items:center; gap:8px;">
          ${renderHazemLogoSvg(22, 'footer')}
          <span><strong>hazem.dev</strong> — Software Engineer</span>
        </div>
        <nav class="footer-links" aria-label="Footer Navigation">
          <a href="#about">About</a>
          <a href="#projects">Work</a>
          <a href="#emulator">Emulator</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
          <a href="https://github.com/Hazem-0" target="_blank" rel="noopener">GitHub</a>
        </nav>
        <p class="footer-copyright">© 2026 Hazem Abdelraouf Mohammed. All rights reserved.</p>
      </div>
    </footer>

    <!-- Interactive Background Canvas -->
    <canvas id="bg-canvas" class="bg-interactive-canvas"></canvas>
  `;

  // Component logic & event listeners
  initNavbarEvents();
  initAboutBentoEvents();
  initSkillsCloudCanvas();
  initProjectsEvents();
  initAndroidEmulatorEvents();
  initContributionsEvents();
  initContactEvents();
  initCommandPaletteEvents();
  initProjectModalEvents();
  initInteractiveCanvas('bg-canvas');
  initEasterEggs();

  // Global Animations & Interactive Motion
  initScrollProgress();
  initScrollReveal();
  initCountUps();

  // Hero typewriter phrases
  initTypewriterCycler('hero-typewriter', [
    'Software Engineer',
    'Mobile & Cross-Platform Engineer',
    'Desktop & Local AI Builder',
    'Clean Architecture Specialist',
    'Android, iOS & .NET Developer',
  ]);

  // Subtle card spotlight interaction
  initSpotlightCards('.spotlight-card');
  initSpotlightCards('.skill-category-card');

  // Staggered lists & scroll spine
  initTimelineScrollSpine();
  initStaggeredReveal('#timeline-container', '.tl-reveal');
  initStaggeredReveal('#projects-grid', '.beam-card');
  initStaggeredReveal('#skills-grid', '.skill-category-card', 40);
}

document.addEventListener('DOMContentLoaded', mountApp);
if (document.readyState === 'interactive' || document.readyState === 'complete') {
  mountApp();
}
