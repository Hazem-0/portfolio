// Chapter 6 — Studio Black Contact Split (5-col Direct Info + Live Cairo Clock / 7-col Inquiry Form)
import { playTapSound } from '../utils/audio';
import { iconSvg } from '../utils/icons';
import profile from '../content/profile.json';

export function renderContactSection(): string {
  const email = profile.email;
  const phone = profile.phone;
  const phoneHref = `tel:${phone.replace(/\s+/g, '')}`;
  const inquiryTypes = [
    { label: 'Engineering Role', subject: 'Software Engineer Role Opportunity' },
    { label: 'Build a Product', subject: 'New Software / App Project Inquiry' },
    { label: 'Feature / Architecture', subject: 'Software Upgrade / Feature Inquiry' },
    { label: 'General Hello', subject: 'Hello Hazem — Quick Question' },
  ];

  return `
    <section id="contact" class="studio-contact">
      <div class="studio-wrap">
        <div class="sc-grid" data-enter>
          <!-- Left (5 cols): Editorial Headline, Live Clock & Direct Links -->
          <div class="sc-left">
            <h2 class="sc-headline">Let’s build something great.</h2>
            <p class="sc-lead">
              Open to full-time software engineering roles, startup MVPs, and technical collaborations across mobile, desktop, and local AI.
            </p>

            <div class="sc-meta">
              <div class="sc-status">
                <span class="sc-dot" aria-hidden="true"></span>
                <span>Available · Remote, Hybrid, or Cairo On-Site</span>
              </div>
              <div class="sc-clock-row">
                <span class="sc-clock-label">Cairo, Egypt</span>
                <span id="live-cairo-clock" class="sc-clock-digits tabular">--:--:--</span>
              </div>
            </div>

            <div class="sc-actions">
              <div class="sc-direct-pills">
                <button type="button" class="sc-copy-pill" id="contact-copy-email-btn" aria-label="Copy email address">
                  <span class="sc-copy-lead">
                    <span class="sc-lead-icon">${iconSvg('mail', { size: 15 })}</span>
                    <span class="sc-copy-text">${email}</span>
                  </span>
                  <span class="sc-copy-icon" id="contact-copy-icon">${iconSvg('copy', { size: 15 })}</span>
                </button>

                <button type="button" class="sc-copy-pill" id="contact-copy-phone-btn" aria-label="Copy phone number">
                  <span class="sc-copy-lead">
                    <span class="sc-lead-icon">${iconSvg('phone', { size: 15 })}</span>
                    <span class="sc-copy-text tabular">${phone}</span>
                  </span>
                  <span class="sc-copy-icon" id="contact-copy-phone-icon">${iconSvg('copy', { size: 15 })}</span>
                </button>
              </div>

              <div class="sc-links">
                <a href="${phoneHref}" class="ap-link">
                  Call ${iconSvg('phone', { size: 13 })}
                </a>
                <a href="${profile.github}" target="_blank" rel="noopener" class="ap-link">
                  GitHub ${iconSvg('arrow-up-right', { size: 14 })}
                </a>
                <a href="${profile.linkedin}" target="_blank" rel="noopener" class="ap-link">
                  LinkedIn ${iconSvg('arrow-up-right', { size: 14 })}
                </a>
                <a href="/cv.pdf" download class="ap-link">
                  Download CV ${iconSvg('arrow-up-right', { size: 14 })}
                </a>
              </div>
            </div>
          </div>

          <!-- Right (7 cols): Dark Studio Inquiry Form -->
          <div class="sc-right">
            <div class="sc-form-panel">
              <div class="sc-topic-row" role="group" aria-label="Select inquiry topic">
                ${inquiryTypes
                  .map(
                    (t, idx) => `
                    <button
                      type="button"
                      class="sc-topic-pill${idx === 0 ? ' active' : ''}"
                      data-inquiry-subject="${t.subject}"
                    >${t.label}</button>
                  `
                  )
                  .join('')}
              </div>

              <form class="sc-form" id="contact-form">
                <div class="sc-form-row">
                  <div class="sc-field">
                    <label for="name">Name</label>
                    <input type="text" id="name" name="name" autocomplete="name" placeholder="Alex Morgan" required />
                  </div>
                  <div class="sc-field">
                    <label for="email">Email</label>
                    <input type="email" id="email" name="email" autocomplete="email" placeholder="alex@company.com" required />
                  </div>
                </div>

                <div class="sc-field">
                  <label for="subject">Subject</label>
                  <input type="text" id="subject" name="subject" value="Software Engineer Role Opportunity" required />
                </div>

                <div class="sc-field">
                  <label for="message">Message</label>
                  <textarea id="message" name="message" rows="4" placeholder="Tell me briefly about your team, product, or timeline..." required></textarea>
                </div>

                <div class="sc-submit-row">
                  <button type="submit" class="ap-btn ap-btn-primary sc-submit-btn">
                    Send Message by Email
                  </button>
                  <p class="sc-form-status" id="contact-form-status" role="status" aria-live="polite">
                    Opens a prepared draft in your mail app.
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function initContactEvents(): void {
  const bindCopyPill = (btnId: string, iconId: string, value: string): void => {
    const btn = document.getElementById(btnId);
    const icon = document.getElementById(iconId);
    let resetTimer: number | undefined;

    btn?.addEventListener('click', () => {
      navigator.clipboard.writeText(value).catch(() => {});
      playTapSound(820, 0.04);
      if (icon) {
        window.clearTimeout(resetTimer);
        icon.innerHTML = iconSvg('check', { size: 15, color: 'var(--live-green)', strokeWidth: 2.5 });
        resetTimer = window.setTimeout(() => {
          icon.innerHTML = iconSvg('copy', { size: 15 });
        }, 1800);
      }
    });
  };

  bindCopyPill('contact-copy-email-btn', 'contact-copy-icon', profile.email);
  bindCopyPill('contact-copy-phone-btn', 'contact-copy-phone-icon', profile.phone);

  const pills = document.querySelectorAll<HTMLButtonElement>('.sc-topic-pill');
  const subjectInput = document.getElementById('subject') as HTMLInputElement | null;
  pills.forEach((pill) => {
    pill.addEventListener('click', () => {
      pills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      const subj = pill.getAttribute('data-inquiry-subject');
      if (subj && subjectInput) subjectInput.value = subj;
      playTapSound(640, 0.03);
    });
  });

  const form = document.getElementById('contact-form') as HTMLFormElement | null;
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

    if (status) status.textContent = 'Opening your email app with a prepared draft.';
    playTapSound(700, 0.04);
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}
