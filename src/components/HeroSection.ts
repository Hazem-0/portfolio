// Chapter 1 — Dual-Theme Studio Hero + Interactive Multi-Project 3D Showcase
// + Chapter 3 — Scroll-Illuminated Apple Keynote Typography Band
import { iconSvg } from '../utils/icons';
import githubData from '../data/githubData.json';
import profile from '../content/profile.json';

interface HeroShowcaseApp {
  id: string;
  img: string;
  alt: string;
  title: string;
  sub: string;
  stack: string;
}

interface HeroShowcaseSet {
  key: string;
  label: string;
  defaultTitle: string;
  defaultStack: string;
  slots: [HeroShowcaseApp, HeroShowcaseApp, HeroShowcaseApp];
}

const HERO_SHOWCASE_SETS: HeroShowcaseSet[] = [
  {
    key: 'featured',
    label: 'Featured Builds',
    defaultTitle: 'Selected Mobile Builds',
    defaultStack: 'Kotlin · Compose · Flutter · AI',
    slots: [
      {
        id: 'dukkan',
        img: '/assets/dukkan/screens/01-home-storefront.webp',
        alt: 'Dukkan latest Android e-commerce storefront with AI chat assistant',
        title: 'Dukkan',
        sub: 'Shopify E-Commerce',
        stack: 'Kotlin · GraphQL',
      },
      {
        id: 'career-pilot',
        img: '/assets/career-pilot/screens/01-home-dark.webp',
        alt: 'CareerPilot AI interview coaching dashboard',
        title: 'CareerPilot',
        sub: 'AI Interview Coach',
        stack: 'Kotlin · Compose · MediaPipe',
      },
      {
        id: 'summaquest',
        img: '/assets/summaquest/screens/01-home-light.webp',
        alt: 'SummaQuest AI study dashboard and quick summarizer actions',
        title: 'SummaQuest AI',
        sub: 'AI Study Assistant',
        stack: 'Flutter · LLM · Firebase',
      },
    ],
  },
  {
    key: 'more-mobile',
    label: 'More Mobile',
    defaultTitle: 'Android & Flutter Builds',
    defaultStack: 'Kotlin · Compose · Room · Flutter',
    slots: [
      {
        id: 'piatto',
        img: '/assets/piatto/screens/04-home-meal-of-day.webp',
        alt: 'Piatto recipe and meal planner home dashboard',
        title: 'Piatto',
        sub: 'Meal of the Day',
        stack: 'Android · Room · RxJava',
      },
      {
        id: 'tempsphere',
        img: '/assets/tempsphere/screens/01-home-morning-hourly.webp',
        alt: 'TempSphere live weather forecast app',
        title: 'TempSphere',
        sub: 'Live Weather',
        stack: 'Kotlin · WorkManager',
      },
      {
        id: 'nile',
        img: '/assets/nile/nile-1.webp',
        alt: 'Nile Flutter e-commerce storefront home screen',
        title: 'Nile',
        sub: 'Flutter E-Commerce',
        stack: 'Flutter · Firebase · BLoC',
      },
    ],
  },
];

function renderHeroSlot(app: HeroShowcaseApp, position: 'left' | 'main' | 'right'): string {
  return `
    <button
      type="button"
      class="h3d-slot h3d-slot-${position}"
      data-open-modal="${app.id}"
      data-app-title="${app.title}"
      data-app-sub="${app.sub}"
      data-app-stack="${app.stack}"
      aria-label="Inspect ${app.title} case study"
    >
      <div class="h3d-phone">
        <img src="${app.img}" alt="${app.alt}" decoding="async" />
      </div>
      <span class="h3d-chip">
        <strong>${app.title}</strong>
        <small>${app.sub}</small>
      </span>
    </button>
  `;
}

export function renderHeroSection(): string {
  const initialSet = HERO_SHOWCASE_SETS[0];

  return `
    <header id="hero" class="ap-hero">
      <div class="ap-hero-light" aria-hidden="true"></div>

      <div class="ap-hero-inner studio-wrap">
        <div class="ap-hero-intro">
          <h1 class="ap-hero-title">Hazem Abdelraouf</h1>
          <p class="ap-hero-sub">
            Software Engineer, Crafting Apps, Solving Problems, and Learning New Skills.
          </p>

          <div class="ap-hero-ctas">
            <a href="#work-stack" class="ap-btn ap-btn-primary">Explore Work</a>
            <a href="/cv.pdf" download class="ap-btn ap-btn-outline">Download CV</a>
          </div>

          <div class="ap-hero-links" aria-label="External profiles and direct contact">
            <a href="${profile.github}" target="_blank" rel="noopener" class="ap-link">GitHub ${iconSvg('arrow-up-right', { size: 14 })}</a>
            <a href="${profile.linkedin}" target="_blank" rel="noopener" class="ap-link">LinkedIn ${iconSvg('arrow-up-right', { size: 14 })}</a>
            <a href="mailto:${profile.email}" class="ap-link">Email</a>
            <a href="tel:${profile.phone.replace(/\s+/g, '')}" class="ap-link tabular ap-link-phone">${profile.phone}</a>
          </div>
        </div>

        <!-- Focal Moment 1: Interactive Multi-Project 3D Showcase -->
        <div class="hero-3d-wrap">
          <div class="hero-3d-stage" id="hero-3d-stage">
            <div class="h3d-bar" aria-hidden="true">
              <div class="h3d-dots"><span></span><span></span><span></span></div>
              <span class="h3d-label" id="h3d-active-label">${initialSet.defaultTitle}</span>
              <span class="h3d-right" id="h3d-active-stack">${initialSet.defaultStack}</span>
            </div>
            <div class="h3d-trio" id="h3d-trio">
              ${renderHeroSlot(initialSet.slots[0], 'left')}
              ${renderHeroSlot(initialSet.slots[1], 'main')}
              ${renderHeroSlot(initialSet.slots[2], 'right')}
            </div>
            <div class="h3d-footer">
              <div class="h3d-set-tabs" role="group" aria-label="Switch showcased mobile apps">
                ${HERO_SHOWCASE_SETS.map(
                  (set, idx) => `
                  <button
                    type="button"
                    class="h3d-set-btn${idx === 0 ? ' active' : ''}"
                    data-set-index="${idx}"
                    aria-pressed="${idx === 0}"
                  >${set.label}</button>
                `
                ).join('')}
              </div>
              <span class="h3d-hint">Click any app to inspect</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  `;
}

export function initHeroShowcaseEvents(): void {
  const trio = document.getElementById('h3d-trio');
  const labelEl = document.getElementById('h3d-active-label');
  const stackEl = document.getElementById('h3d-active-stack');
  const tabBtns = document.querySelectorAll<HTMLButtonElement>('.h3d-set-btn');
  const slots = Array.from(document.querySelectorAll<HTMLButtonElement>('.h3d-slot'));

  if (!trio || !labelEl || !stackEl || slots.length === 0) return;

  let activeSetIndex = 0;

  const restoreDefaultLabel = () => {
    const current = HERO_SHOWCASE_SETS[activeSetIndex];
    labelEl.textContent = current.defaultTitle;
    stackEl.textContent = current.defaultStack;
  };

  const applySlotHover = (slot: HTMLButtonElement) => {
    const title = slot.getAttribute('data-app-title') || '';
    const sub = slot.getAttribute('data-app-sub') || '';
    const stack = slot.getAttribute('data-app-stack') || '';
    labelEl.textContent = `${title} · ${sub}`;
    stackEl.textContent = stack;
  };

  slots.forEach((slot) => {
    slot.addEventListener('mouseenter', () => applySlotHover(slot));
    slot.addEventListener('focus', () => applySlotHover(slot));
  });

  trio.addEventListener('mouseleave', restoreDefaultLabel);
  trio.addEventListener('focusout', (e) => {
    const nextFocus = (e as FocusEvent).relatedTarget as HTMLElement | null;
    if (!nextFocus || !trio.contains(nextFocus)) restoreDefaultLabel();
  });

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-set-index') || '0');
      const nextSet = HERO_SHOWCASE_SETS[idx];
      if (!nextSet || idx === activeSetIndex) return;

      activeSetIndex = idx;
      tabBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', String(active));
      });

      trio.classList.add('is-switching');
      window.setTimeout(() => {
        nextSet.slots.forEach((app, slotIdx) => {
          const slot = slots[slotIdx];
          if (!slot) return;
          slot.setAttribute('data-open-modal', app.id);
          slot.setAttribute('data-app-title', app.title);
          slot.setAttribute('data-app-sub', app.sub);
          slot.setAttribute('data-app-stack', app.stack);
          slot.setAttribute('aria-label', `Inspect ${app.title} case study`);
          const img = slot.querySelector('img');
          if (img) {
            img.src = app.img;
            img.alt = app.alt;
          }
          const strong = slot.querySelector('.h3d-chip strong');
          const small = slot.querySelector('.h3d-chip small');
          if (strong) strong.textContent = app.title;
          if (small) small.textContent = app.sub;
        });
        restoreDefaultLabel();
        trio.classList.remove('is-switching');
      }, 140);
    });
  });
}

export function renderKeynoteStatement(): string {
  const sentence =
    'Built for native speed, offline resilience, and clean architecture — across Android, iOS, Flutter, .NET 10, and local AI.';
  const words = sentence
    .split(' ')
    .map((w) => `<span class="kn-word">${w}</span>`)
    .join(' ');
  const totalContribs = githubData.totalContributionsLastYear || 1424;

  return `
    <section id="keynote" class="kn-band" aria-label="Engineering focus">
      <div class="studio-wrap">
        <p class="kn-statement" id="keynote-statement">${words}</p>

        <div class="kn-metrics">
          <div class="kn-metric">
            <strong data-count-up="15">15</strong>
            <span>Shipped Builds</span>
          </div>
          <div class="kn-metric">
            <strong data-count-up="5">5</strong>
            <span>Target Platforms</span>
          </div>
          <div class="kn-metric">
            <strong data-count-up="${totalContribs}">${totalContribs.toLocaleString()}</strong>
            <span>GitHub Contributions</span>
          </div>
        </div>
      </div>
    </section>
  `;
}
