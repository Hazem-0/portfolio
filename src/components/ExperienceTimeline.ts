// Chapter 5A — Dual-Theme Structured Background Timeline (Experience & Education)
import { iconSvg } from '../utils/icons';

export function renderExperienceTimeline(): string {
  return `
    <section id="experience" class="bg-band">
      <div class="studio-wrap">
        <div class="bg-head" data-enter>
          <div class="bg-head-copy">
            <h2>Background.</h2>
            <p>Intensive native mobile engineering training, technical mentorship, and a Computer Science foundation.</p>
          </div>

          <div class="bg-highlights" aria-label="Credential highlights">
            <div class="bg-stat">
              <span class="bg-stat-icon has-logo is-light-plate">
                <img src="/assets/logos/orgs/iti.webp" alt="Information Technology Institute logo" loading="lazy" decoding="async" />
              </span>
              <div>
                <strong>ITI Diploma</strong>
                <small>Native Android · 9 Mo</small>
              </div>
            </div>
            <div class="bg-stat">
              <span class="bg-stat-icon has-logo is-light-plate">
                <img src="/assets/logos/orgs/ain-shams.webp" alt="Ain Shams University logo" loading="lazy" decoding="async" />
              </span>
              <div>
                <strong>B.Sc. Computer Science</strong>
                <small>Grade B+</small>
              </div>
            </div>
            <div class="bg-stat">
              <span class="bg-stat-icon has-logo is-light-plate">
                <img src="/assets/logos/projects/summaquest.webp" alt="SummaQuest AI logo" loading="lazy" decoding="async" />
              </span>
              <div>
                <strong>Graduation Project</strong>
                <small>Grade Excellent</small>
              </div>
            </div>
          </div>
        </div>

        <div class="bg-tracks" data-enter>
          <!-- Track 1: Experience -->
          <div class="bg-track">
            <div class="bg-track-head">
              <span class="bg-track-icon">${iconSvg('briefcase', { size: 16 })}</span>
              <h3>Experience</h3>
            </div>

            <div class="bg-timeline">
              <span class="bg-rail-fill" aria-hidden="true"></span>
              <span class="bg-tracker-dot" aria-hidden="true"></span>
              <article class="bg-card">
                <span class="bg-node is-primary" aria-hidden="true"></span>
                <div class="bg-card-head">
                  <span class="bg-org-logo is-light-plate">
                    <img src="/assets/logos/orgs/iti.webp" alt="Information Technology Institute (ITI) logo" loading="lazy" decoding="async" />
                  </span>
                  <div class="bg-card-head-text">
                    <div class="bg-card-top">
                      <strong>Native Android Track Trainee</strong>
                      <span class="bg-date-pill">Oct 2024 – Jul 2025</span>
                    </div>
                    <div class="bg-org">Information Technology Institute (ITI) · Smart Village</div>
                  </div>
                </div>
                <p>9-month intensive diploma specializing in Kotlin 2.0, Jetpack Compose, Kotlin Multiplatform (KMP), Clean Architecture, MVVM/MVI, Coroutines &amp; Flow, Room DB, Retrofit, and Hilt.</p>
                <ul class="bg-bullets">
                  <li>Built CarGo Driver (KMP), TempSphere, and Piatto with offline-first caching and reactive StateFlow pipelines.</li>
                  <li>Practiced modularization, automated unit testing, and code reviews in Agile teams.</li>
                </ul>
                <div class="bg-pills">
                  <span>Kotlin 2.0</span>
                  <span>Jetpack Compose</span>
                  <span>KMP</span>
                  <span>Clean MVI</span>
                  <span>Room DB</span>
                  <span>Hilt</span>
                </div>
              </article>

              <article class="bg-card">
                <span class="bg-node" aria-hidden="true"></span>
                <div class="bg-card-head">
                  <span class="bg-org-logo is-light-plate">
                    <img src="/assets/logos/orgs/ischool.webp" alt="iSchool logo" loading="lazy" decoding="async" />
                  </span>
                  <div class="bg-card-head-text">
                    <div class="bg-card-top">
                      <strong>Coding Instructor &amp; Mentor</strong>
                      <span class="bg-date-pill">Sep 2024 – Jan 2025</span>
                    </div>
                    <div class="bg-org">DEMI iSchool · Remote (Part-Time)</div>
                  </div>
                </div>
                <p>Delivered hands-on programming lessons simplifying algorithms, OOP, and debugging while mentoring students building interactive projects in Python and Godot Engine.</p>
                <div class="bg-pills">
                  <span>Python</span>
                  <span>Godot Engine</span>
                  <span>Algorithms &amp; OOP</span>
                  <span>Mentorship</span>
                </div>
              </article>
            </div>
          </div>

          <!-- Track 2: Education -->
          <div class="bg-track">
            <div class="bg-track-head">
              <span class="bg-track-icon">${iconSvg('graduation-cap', { size: 16 })}</span>
              <h3>Education</h3>
            </div>

            <div class="bg-timeline">
              <span class="bg-rail-fill" aria-hidden="true"></span>
              <span class="bg-tracker-dot" aria-hidden="true"></span>
              <article class="bg-card">
                <span class="bg-node is-primary" aria-hidden="true"></span>
                <div class="bg-card-head">
                  <span class="bg-org-logo is-light-plate">
                    <img src="/assets/logos/orgs/ain-shams.webp" alt="Ain Shams University logo" loading="lazy" decoding="async" />
                  </span>
                  <div class="bg-card-head-text">
                    <div class="bg-card-top">
                      <strong>B.Sc. in Computer Science</strong>
                      <span class="bg-date-pill">Sep 2021 – May 2025</span>
                    </div>
                    <div class="bg-org-row">
                      <span class="bg-org">Ain Shams University · Faculty of Computer &amp; Information Sciences</span>
                      <span class="bg-grade-pill">Grade B+</span>
                    </div>
                  </div>
                </div>
                <p>Coursework spanning Data Structures, Algorithms, Operating Systems, Software Engineering, Databases, and Artificial Intelligence.</p>
                <div class="bg-pills">
                  <span>Data Structures</span>
                  <span>Algorithms</span>
                  <span>OS</span>
                  <span>Software Eng</span>
                  <span>Databases</span>
                  <span>AI</span>
                </div>
              </article>

              <article class="bg-card">
                <span class="bg-node" aria-hidden="true"></span>
                <div class="bg-card-head">
                  <span class="bg-org-logo is-light-plate">
                    <img src="/assets/logos/projects/summaquest.webp" alt="SummaQuest AI logo" loading="lazy" decoding="async" />
                  </span>
                  <div class="bg-card-head-text">
                    <div class="bg-card-top">
                      <strong>SummaQuest AI (Graduation Project)</strong>
                      <span class="bg-grade-pill is-accent">Grade: Excellent</span>
                    </div>
                    <div class="bg-org">Flutter · NLP / LLM · Firebase</div>
                  </div>
                </div>
                <p>AI-powered document summarization and interactive Q&amp;A assistant turning long PDFs into structured takeaways and conversational study sessions.</p>
                <div class="bg-card-foot">
                  <button type="button" class="bg-project-link" data-open-modal="summaquest">
                    Inspect Case Study ${iconSvg('arrow-right', { size: 13 })}
                  </button>
                </div>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}
