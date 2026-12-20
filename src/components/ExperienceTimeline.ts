import { iconSvg } from '../utils/icons';

// Experience Timeline — SVG Spine Draw + Blur-Fade Stagger Reveals
export function renderExperienceTimeline(): string {
  const experiences = [
    {
      period: 'OCT 2024 – JUL 2025',
      role: 'Native Android Track Trainee',
      company: 'Information Technology Institute (ITI)',
      location: 'Smart Village Branch, Giza',
      description: '9-month intensive professional diploma focusing on modern native Android development (Kotlin 2.0, Jetpack Compose), Kotlin Multiplatform (KMP), Clean Architecture, MVVM/MVI, Coroutines/Flow, Room DB, Retrofit, and Hilt DI.',
      highlights: [
        'Engineered full-featured Android & KMP production apps (NewsPulse, TempSphere, Piatto) with offline-first caching.',
        'Mastered reactive state management (StateFlow, SharedFlow, RxJava) and automated unit testing.'
      ],
      tags: ['Android SDK', 'Kotlin 2.0', 'Jetpack Compose', 'Clean Architecture', 'Hilt DI', 'Room DB', 'Coroutines & Flow', 'KMP Shared'],
      nodeIcon: iconSvg('smartphone', { size: 18, color: '#10B981' }),
      nodeColor: '#10B981',
      nodeGlow: 'rgba(16,185,129,0.5)',
      status: 'ACTIVE',
      align: 'left'
    },
    {
      period: 'SEP 2021 – MAY 2025',
      role: 'B.Sc. Computer Science',
      company: 'Ain Shams University',
      location: 'Cairo, Egypt',
      description: 'Bachelor\'s degree in Computer Science with Grade B+. Graduation project "SummaQuest AI App" — AI-powered document summarization & semantic Q&A system — received an Excellent grade, proving applied AI and architectural mastery.',
      highlights: [
        'Graduation Project "SummaQuest AI" rated Excellent — built with Flutter, NLP tokenization pipelines, and local LLMs.',
        'Core coursework in Data Structures, Algorithms, Operating Systems, Software Engineering, and Artificial Intelligence.'
      ],
      tags: ['Computer Science', 'OOP & Design Patterns', 'Data Structures', 'Algorithms', 'Graduation Project: Grade Excellent'],
      nodeIcon: iconSvg('graduation-cap', { size: 18, color: '#3B82F6' }),
      nodeColor: '#3B82F6',
      nodeGlow: 'rgba(59,130,246,0.5)',
      status: 'COMPLETED',
      align: 'right'
    },
    {
      period: 'SEP 2024 – JAN 2025',
      role: 'Coding Instructor & Technical Mentor',
      company: 'DEMI iSchool',
      location: 'Remote (Part-Time)',
      description: 'Delivered interactive programming curricula, breaking down algorithmic complexity and software design principles for students. Mentored aspiring developers in building interactive applications using Python and Godot Engine.',
      highlights: [
        'Guided students through object-oriented programming, event-driven state machines, and real-time debugging.',
        'Maintained high student engagement and project completion across multiple cohorts.'
      ],
      tags: ['Python', 'Godot Engine', 'Mentorship', 'Curriculum Design', 'Software Architecture', 'Teaching'],
      nodeIcon: iconSvg('book-open', { size: 18, color: '#F59E0B' }),
      nodeColor: '#F59E0B',
      nodeGlow: 'rgba(245,158,11,0.5)',
      status: 'COMPLETED',
      align: 'left'
    }
  ];

  return `
    <section id="experience" class="section-wrapper container">
      <div class="section-header">
        <div class="section-header-top">
          <span class="pill-badge green">
            ${iconSvg('milestone', { size: 13, className: 'badge-icon' })}
            CAREER &amp; EDUCATION
          </span>
          <div class="section-header-rule" aria-hidden="true"></div>
        </div>
        <h2 class="section-title">Experience &amp; Education</h2>
        <p class="section-subtitle">Computer Science foundation, intensive engineering training at ITI, and hands-on technical mentorship.</p>
      </div>

      <div class="timeline-container" id="timeline-container">

        <!-- SVG animated spine -->
        <svg class="timeline-spine-svg" id="timeline-spine" aria-hidden="true">
          <line class="spine-static" x1="50%" y1="0" x2="50%" y2="100%"/>
          <line class="spine-draw" x1="50%" y1="0" x2="50%" y2="100%" id="spine-draw-line"/>
        </svg>

        ${experiences.map((exp, i) => `
          <div class="timeline-item ${exp.align} tl-reveal" style="--node-color: ${exp.nodeColor}; --node-glow: ${exp.nodeGlow}; --delay: ${i * 0.15}s;">

            <div class="timeline-node-outer">
              <div class="timeline-node-ring"></div>
              <div class="timeline-node-icon" style="display:flex; align-items:center; justify-content:center;">${exp.nodeIcon}</div>
            </div>

            <div class="timeline-content-box spotlight-card">
              <div class="spotlight-overlay"></div>
              <div class="timeline-box-header">
                <div class="timeline-period">${exp.period}</div>
                <span class="timeline-status-badge ${exp.status === 'ACTIVE' ? 'active' : 'done'}" style="display:inline-flex; align-items:center; gap:4px;">
                  ${exp.status === 'ACTIVE' 
                    ? `<span style="width:6px; height:6px; border-radius:50%; background:currentColor; display:inline-block;"></span> ACTIVE` 
                    : `${iconSvg('check', { size: 11, strokeWidth: 3 })} COMPLETED`}
                </span>
              </div>

              <h3 class="timeline-role">${exp.role}</h3>

              <div class="timeline-company-row">
                <span class="timeline-company">${exp.company}</span>
                <span class="timeline-location" style="display:inline-flex; align-items:center; gap:4px;">
                  ${iconSvg('map-pin', { size: 12, color: 'var(--accent-blue)' })}
                  ${exp.location}
                </span>
              </div>

              <p class="timeline-description">${exp.description}</p>

              <ul class="timeline-highlights">
                ${exp.highlights.map(h => `<li>${h}</li>`).join('')}
              </ul>

              <div class="timeline-tags">
                ${exp.tags.map(t => `<span class="timeline-tag">${t}</span>`).join('')}
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    </section>
  `;
}
