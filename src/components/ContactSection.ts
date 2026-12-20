import { playTapSound } from '../utils/audio';
import { iconSvg } from '../utils/icons';

export function renderContactSection(): string {
  const inquiryTypes = [
    { label: 'Software Engineering Role', subject: 'Software Engineer Role Opportunity' },
    { label: 'Build a Product / App', subject: 'New Software / App Project Inquiry' },
    { label: 'Architecture / Feature Work', subject: 'Software Upgrade / Feature Inquiry' },
    { label: 'General Hello', subject: 'Hello Hazem — Quick Question' },
  ];

  return `
    <section id="contact" class="section-wrapper container">
      <div class="section-header">
        <div class="section-header-top">
          <span class="pill-badge blue">
            ${iconSvg('mail', { size: 13, className: 'badge-icon' })}
            GET IN TOUCH
          </span>
          <div class="section-header-rule" aria-hidden="true"></div>
        </div>
        <h2 class="section-title">Start a Project or Say Hello</h2>
        <p class="section-subtitle">Hiring a software engineer, building a new product from scratch, or scaling an existing system? Let's talk.</p>
      </div>

      <div class="contact-bento-grid">
        
        <!-- Left: Commercial Inquiry Form Card -->
        <div class="contact-form-card spotlight-card">
          <div class="spotlight-overlay"></div>

          <div class="contact-inquiry-picker">
            <span class="inquiry-picker-label">What are you looking for?</span>
            <div class="inquiry-pills-row" role="group" aria-label="Select inquiry topic">
              ${inquiryTypes.map((t, idx) => `
                <button
                  type="button"
                  class="inquiry-type-pill ${idx === 0 ? 'active' : ''}"
                  data-inquiry-subject="${t.subject}"
                >
                  ${t.label}
                </button>
              `).join('')}
            </div>
          </div>

          <form class="contact-form" id="contact-form">
            <div class="form-row">
              <div class="form-group">
                <label for="name">Your Name</label>
                <input type="text" id="name" name="name" autocomplete="name" placeholder="Alex Morgan" required />
              </div>
              <div class="form-group">
                <label for="email">Your Email</label>
                <input type="email" id="email" name="email" autocomplete="email" placeholder="alex@company.com" required />
              </div>
            </div>
            <div class="form-group">
              <label for="subject">Subject</label>
              <input type="text" id="subject" name="subject" value="Software Engineer Role Opportunity" placeholder="Project Inquiry / Job Opportunity" required />
            </div>
            <div class="form-group">
              <label for="message">Project or Role Details</label>
              <textarea id="message" name="message" rows="4" placeholder="Tell me briefly about your app idea, timeline, or team..." required></textarea>
            </div>
            <button type="submit" class="contact-submit-btn shimmer-btn">
              <span>Send Message via Email</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>
            </button>
            <p class="contact-form-status" id="contact-form-status" role="status" aria-live="polite">Opens ready-to-send in your default mail app — fast and private.</p>
          </form>
        </div>

        <!-- Right Stack -->
        <div class="contact-right-stack">
          <!-- Availability Box -->
          <div class="contact-info-card spotlight-card">
            <div class="spotlight-overlay"></div>
            <div class="info-icon green">
              <div class="pulse-dot"></div>
            </div>
            <div class="info-content">
              <h3>Available for Projects &amp; Hiring</h3>
              <p>Open to full-time software engineering roles, startup MVPs, and freelance builds across mobile, desktop, and web (Remote, Hybrid, or Cairo On&#8209;Site).</p>
            </div>
          </div>

          <!-- Email Box -->
          <div class="contact-info-card interactive spotlight-card" id="contact-email-card">
            <div class="spotlight-overlay"></div>
            <div class="info-icon blue" style="display:flex; align-items:center; justify-content:center;">
              ${iconSvg('mail', { size: 22, color: '#38BDF8' })}
            </div>
            <div class="info-content" style="flex:1; min-width:0;">
              <h3>Direct Email</h3>
              <a href="mailto:hazemabdelraouf6@gmail.com" class="contact-email-link">hazemabdelraouf6@gmail.com</a>
            </div>
            <button type="button" class="contact-copy-mini-btn" id="contact-copy-email-btn" aria-label="Copy email address" title="Copy email address">
              ${iconSvg('copy', { size: 15 })}
            </button>
          </div>

          <!-- Social Box -->
          <div class="contact-social-card spotlight-card">
            <div class="spotlight-overlay"></div>
            <h3>Connect Directly</h3>
            <div class="social-links-grid">
              <a href="https://linkedin.com/in/hazem-abdelraouf" target="_blank" rel="noopener" class="social-link-btn li">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>
                Message on LinkedIn
              </a>
              <a href="https://github.com/Hazem-0" target="_blank" rel="noopener" class="social-link-btn gh">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
                Explore GitHub (@Hazem-0)
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function initContactEvents(): void {
  const copyBtn = document.getElementById('contact-copy-email-btn');
  copyBtn?.addEventListener('click', () => {
    navigator.clipboard.writeText('hazemabdelraouf6@gmail.com');
    playTapSound(850, 0.04);
    const prev = copyBtn.innerHTML;
    copyBtn.innerHTML = iconSvg('check', { size: 15, color: '#10B981', strokeWidth: 3 });
    setTimeout(() => {
      copyBtn.innerHTML = prev;
    }, 1800);
  });

  // Inquiry topic pills
  const pills = document.querySelectorAll<HTMLButtonElement>('.inquiry-type-pill');
  const subjectInput = document.getElementById('subject') as HTMLInputElement | null;
  pills.forEach(pill => {
    pill.addEventListener('click', () => {
      pills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      const subj = pill.getAttribute('data-inquiry-subject');
      if (subj && subjectInput) {
        subjectInput.value = subj;
      }
      playTapSound(640, 0.03);
    });
  });

  const form = document.getElementById('contact-form') as HTMLFormElement;
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;

    const name = (form.elements.namedItem('name') as HTMLInputElement).value.trim();
    const email = (form.elements.namedItem('email') as HTMLInputElement).value.trim();
    const subject = (form.elements.namedItem('subject') as HTMLInputElement).value.trim();
    const message = (form.elements.namedItem('message') as HTMLTextAreaElement).value.trim();
    const status = document.getElementById('contact-form-status');
    const body = `${message}\n\nFrom: ${name}\nReply to: ${email}`;

    if (status) status.textContent = 'Opening your email app with a prepared draft. Your entries will remain on this page.';
    playTapSound(700, 0.04);
    window.location.href = `mailto:hazemabdelraouf6@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}
