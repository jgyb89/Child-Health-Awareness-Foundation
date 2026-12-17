import { renderInquiryForm } from '../components/InquiryForm.ts';
import { CONTACT_INFO, SITE_NAME } from '../config/site.ts';
import { escapeHtml } from '../lib/html.ts';
import { renderIcon } from '../lib/icons.ts';
import { renderPageHero } from './shared.ts';

export function renderContactPage(): string {
  return `
    ${renderPageHero({
      eyebrow: 'Dhaka Head Office',
      title: 'Contact Us',
      lead: 'Reach out for patient referrals, hospital partnerships, volunteering, or donor inquiries.',
      breadcrumbs: [{ label: 'Contact Us' }],
    })}

    <section class="section">
      <div class="container">
        <div class="split" style="align-items: start;">
          <div class="split__body">
            <div class="grid" style="gap: 1.25rem;">
              <article class="card card--flat card--tinted">
                <div class="card__icon">${renderIcon('location_on', { size: 22 })}</div>
                <div class="card__body">
                  <h2 class="card__title">Find Us</h2>
                  <p>${escapeHtml(CONTACT_INFO.streetAddress)}<br />${escapeHtml(CONTACT_INFO.city)}-${escapeHtml(CONTACT_INFO.postalCode)}, ${escapeHtml(CONTACT_INFO.country)}</p>
                </div>
                <div class="card__footer"></div>
              </article>

              <article class="card card--flat card--tinted">
                <div class="card__icon">${renderIcon('call', { size: 22 })}</div>
                <div class="card__body">
                  <h2 class="card__title">Phone &amp; Direct Email</h2>
                  <p class="icon-line">${renderIcon('call', { size: 18 })}<span><strong>Phone:</strong> <a href="${escapeHtml(CONTACT_INFO.phoneHref)}">${escapeHtml(CONTACT_INFO.phoneDisplay)}</a></span></p>
                  <p class="icon-line">${renderIcon('mail', { size: 18 })}<span><strong>Email:</strong> <a href="mailto:${escapeHtml(CONTACT_INFO.email)}">${escapeHtml(CONTACT_INFO.email)}</a></span></p>
                  <p class="icon-line">${renderIcon('schedule', { size: 18 })}<span><strong>Hours:</strong> ${escapeHtml(CONTACT_INFO.hours)}</span></p>
                </div>
                <div class="card__footer"></div>
              </article>
            </div>

            <div class="media-frame media-frame--wide">
              <iframe
                title="Map centered on Mohammadpur, Dhaka, Bangladesh"
                src="https://www.openstreetmap.org/export/embed.html?bbox=90.340%2C23.748%2C90.382%2C23.778&amp;layer=mapnik"
                loading="lazy"
                style="border: 0; inline-size: 100%; block-size: 100%;"
              ></iframe>
            </div>
          </div>

          <div>
            ${renderInquiryForm({
              preset: 'contact',
              heading: 'Get in Touch',
              lead: 'Complete the form below—your message forwards directly to our Dhaka team.',
              submitLabel: 'Send Message',
              idPrefix: 'contact-page',
            })}
          </div>
        </div>
      </div>
    </section>
  `;
}

export function renderThankYouPage(): string {
  return `
    ${renderPageHero({
      eyebrow: 'Inquiry Confirmed',
      title: 'Thank You for Contacting CHAF',
      lead: 'Your message has been received by our Dhaka coordination team. We will respond as soon as possible.',
      breadcrumbs: [{ label: 'Thank You' }],
    })}

    <section class="section">
      <div class="container container--narrow">
        <div class="callout">
          <h2>What Happens Next?</h2>
          <p>
            Our head office in Mohammadpur reviews patient referrals, volunteer inquiries, and
            donor messages during regular operating hours (${escapeHtml(CONTACT_INFO.hours)}). For
            urgent patient coordination, please call
            <a href="${escapeHtml(CONTACT_INFO.phoneHref)}">${escapeHtml(CONTACT_INFO.phoneDisplay)}</a>.
          </p>
          <div class="btn-group">
            <a class="btn btn--primary" href="/">Return to Homepage</a>
            <a class="btn btn--secondary" href="/cleft-projects/">Explore Cleft Care Program</a>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function renderUserPrivacyPage(): string {
  return `
    ${renderPageHero({
      eyebrow: 'Legal & Data Stewardship',
      title: 'User Privacy Policy',
      lead: `How ${SITE_NAME} handles contact inquiries, volunteer applications, and supporter information.`,
      breadcrumbs: [{ label: 'User Privacy' }],
    })}

    <section class="section">
      <div class="container container--narrow">
        <div class="prose">
          <h2>Information We Collect</h2>
          <p>
            When you submit an inquiry, volunteer application, membership request, or donor
            coordination form on this website, we collect only the contact details and message
            information you explicitly provide.
          </p>

          <h2>How Your Information Is Used</h2>
          <p>
            Submitted details are forwarded securely to our Dhaka office exclusively to respond to
            your request, coordinate patient care or clinical volunteering, or process membership
            records. We never sell or rent supporter information to third parties.
          </p>

          <h2>Questions or Deletion Requests</h2>
          <p>
            To update or request removal of your contact details, write to
            <a href="mailto:${escapeHtml(CONTACT_INFO.email)}">${escapeHtml(CONTACT_INFO.email)}</a> or call
            <a href="${escapeHtml(CONTACT_INFO.phoneHref)}">${escapeHtml(CONTACT_INFO.phoneDisplay)}</a>.
          </p>
        </div>
      </div>
    </section>
  `;
}

export function renderTermsPage(): string {
  return `
    ${renderPageHero({
      eyebrow: 'Legal Notice',
      title: 'Terms and Conditions',
      lead: `Guidelines governing use of the ${SITE_NAME} website and informational materials.`,
      breadcrumbs: [{ label: 'Terms and Conditions' }],
    })}

    <section class="section">
      <div class="container container--narrow">
        <div class="prose">
          <h2>Medical Information Disclaimer</h2>
          <p>
            Educational guides on cleft lip, cleft palate, speech therapy, and infant nutrition are
            provided for general awareness and do not replace an in-person clinical evaluation by a
            qualified surgeon or physician at a partner hospital.
          </p>

          <h2>Use of Content &amp; Photography</h2>
          <p>
            All organizational copy, stories, and photography published on this site belong to
            ${escapeHtml(SITE_NAME)} or its clinical partners and may not be reproduced commercially
            without prior written permission.
          </p>

          <h2>Contact</h2>
          <p>
            Questions regarding these terms may be directed to
            <a href="mailto:${escapeHtml(CONTACT_INFO.email)}">${escapeHtml(CONTACT_INFO.email)}</a>.
          </p>
        </div>
      </div>
    </section>
  `;
}

export function renderNotFoundPage(): string {
  return `
    ${renderPageHero({
      eyebrow: '404 · Page Not Found',
      title: 'We Could Not Find That Page',
      lead: 'The page may have moved during our recent website refresh. Use the links below to explore CHAF programs or contact our team.',
    })}

    <section class="section">
      <div class="container container--narrow">
        <div class="btn-group">
          <a class="btn btn--primary" href="/">Return to Homepage</a>
          <a class="btn btn--secondary" href="/activities/">Our Activities</a>
          <a class="btn btn--secondary" href="/contact-us/">Contact Us</a>
        </div>
      </div>
    </section>
  `;
}
