// Main Application Entry Point — Dual-Theme Apple Studio Portfolio
// 6 Cohesive Chapters + 3D Scroll Choreography (Command Palette & Emulator unmounted)
import './styles/tokens.css';
import './styles/global.css';
import './styles/navbar.css';
import './styles/hero.css';
import './styles/projects.css';
import './styles/skills.css';
import './styles/timeline.css';
import './styles/contributions.css';
import './styles/contact.css';
import './styles/components.css';
import './styles/footer.css';

import { renderNavbar, initNavbarEvents } from './components/Navbar';
import { renderHeroSection, renderKeynoteStatement, initHeroShowcaseEvents } from './components/HeroSection';
import { renderProjectsSection, initProjectsEvents } from './components/ProjectsSection';
import { renderSkillsSection, initSkillsCloudCanvas } from './components/SkillsSection';
import { renderExperienceTimeline } from './components/ExperienceTimeline';
import { renderContributionsSection, initContributionsEvents } from './components/ContributionsSection';
import { renderContactSection, initContactEvents } from './components/ContactSection';
import { renderProjectModal, initProjectModalEvents } from './components/ProjectModal';
import { initEasterEggs } from './utils/easterEggs';
import { initTheme } from './utils/theme';
import { iconSvg } from './utils/icons';
import profile from './content/profile.json';
import {
  initSmoothScroll,
  initHero3DStage,
  initSticky3DStack,
  initScrollLitWords,
  initAdaptiveChapterHeader,
  initScrollEntrances,
  initCountUps,
  initTimelineTracker,
  initLiveCairoClock,
} from './utils/animations';

function renderFooter(): string {
  const phoneHref = `tel:${profile.phone.replace(/\s+/g, '')}`;
  return `
    <footer class="studio-footer">
      <div class="studio-wrap">
        <div class="sf-inner">
          <span class="sf-copy">© 2026 ${profile.fullName} · ${profile.location}</span>
          <div class="sf-links">
            <a href="${phoneHref}" class="tabular sf-phone">${profile.phone}</a>
            <a href="mailto:${profile.email}">Email</a>
            <a href="${profile.github}" target="_blank" rel="noopener">GitHub</a>
            <a href="${profile.linkedin}" target="_blank" rel="noopener">LinkedIn</a>
            <a href="#hero" class="sf-top-btn" aria-label="Back to top" title="Back to top">${iconSvg('arrow-up', { size: 16 })}</a>
          </div>
        </div>
      </div>
    </footer>
  `;
}

let mounted = false;

function mountApp(): void {
  if (mounted) return;
  const app = document.getElementById('app');
  if (!app) return;
  mounted = true;

  app.innerHTML = `
    ${renderNavbar()}

    <main>
      ${renderHeroSection()}
      ${renderProjectsSection()}
      ${renderKeynoteStatement()}
      ${renderSkillsSection()}
      ${renderExperienceTimeline()}
      ${renderContributionsSection()}
      ${renderContactSection()}
    </main>

    ${renderFooter()}

    ${renderProjectModal()}
  `;

  // Sync theme toggle icon & attributes immediately after mounting
  initTheme();

  initNavbarEvents();
  initHeroShowcaseEvents();
  initProjectsEvents();
  initSkillsCloudCanvas();
  initContributionsEvents();
  initContactEvents();
  initProjectModalEvents();
  initEasterEggs();

  // Apple-Grade 3D Scroll Choreography & Motion Engine
  initSmoothScroll();
  initHero3DStage();
  initSticky3DStack();
  initScrollLitWords();
  initAdaptiveChapterHeader();
  initScrollEntrances();
  initCountUps();
  initTimelineTracker();
  initLiveCairoClock();
}

document.addEventListener('DOMContentLoaded', mountApp);
if (document.readyState === 'interactive' || document.readyState === 'complete') {
  mountApp();
}
