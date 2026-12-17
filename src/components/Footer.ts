import { CONTACT_INFO, LOGO_WHITE_URL, SITE_MOTTO, SITE_NAME } from '../config/site.ts';
import { escapeHtml } from '../lib/html.ts';
import { renderIcon } from '../lib/icons.ts';

export function renderFooter(): string {
  const year = new Date().getFullYear();

  return `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <a class="footer-brand__lockup" href="/">
              <img
                src="${escapeHtml(LOGO_WHITE_URL)}"
                alt="${escapeHtml(SITE_NAME)} logo"
                width="44"
                height="48"
              />
              <span>
                <strong>${escapeHtml(SITE_NAME)}</strong>
              </span>
            </a>
            <p>${escapeHtml(SITE_MOTTO)}. A Dhaka-based nonprofit delivering zero-cost cleft lip and palate surgery, rehabilitation, and maternal-child care across Bangladesh.</p>
          </div>

          <div>
            <h2 class="footer-heading">Programs &amp; Impact</h2>
            <ul class="footer-links">
              <li><a href="/cleft-projects/">Smile Train Cleft Project</a></li>
              <li><a href="/activities/">Our Activities (19 Milestones)</a></li>
              <li><a href="/at-a-glance-achievements/">At a Glance Achievements</a></li>
              <li><a href="/success-stories/">Patient Success Stories</a></li>
              <li><a href="/our-centers/">20 Partner Centers</a></li>
              <li><a href="/news-and-events/">News &amp; Events</a></li>
            </ul>
          </div>

          <div>
            <h2 class="footer-heading">Organization &amp; Action</h2>
            <ul class="footer-links">
              <li><a href="/about-us/">About Us &amp; Leadership</a></li>
              <li><a href="/about-chaf/">Programmatic Goals</a></li>
              <li><a href="/board-members/">Board Members</a></li>
              <li><a href="/team-members/">Medical &amp; Specialist Team</a></li>
              <li><a href="/donate/">Donate &amp; Bank Details</a></li>
              <li><a href="/volunteer-or-intern/">Volunteer or Intern</a></li>
              <li><a href="/fundraise/">Fundraise for CHAF</a></li>
              <li><a href="/membership/">Membership</a></li>
              <li><a href="/gallery-2/">Photo &amp; Video Gallery</a></li>
            </ul>
          </div>

          <div>
            <h2 class="footer-heading">Dhaka Head Office</h2>
            <address class="footer-address">
              <p class="icon-line">${renderIcon('location_on', { size: 16 })}<span>${escapeHtml(CONTACT_INFO.streetAddress)}, ${escapeHtml(CONTACT_INFO.city)}-${escapeHtml(CONTACT_INFO.postalCode)}, ${escapeHtml(CONTACT_INFO.country)}</span></p>
              <p class="icon-line">${renderIcon('call', { size: 16 })}<a href="${escapeHtml(CONTACT_INFO.phoneHref)}">${escapeHtml(CONTACT_INFO.phoneDisplay)}</a></p>
              <p class="icon-line">${renderIcon('mail', { size: 16 })}<a href="mailto:${escapeHtml(CONTACT_INFO.email)}">${escapeHtml(CONTACT_INFO.email)}</a></p>
              <p class="icon-line">${renderIcon('schedule', { size: 16 })}<span>${escapeHtml(CONTACT_INFO.hours)}</span></p>
            </address>
            <div style="margin-block-start: 1.25rem;">
              <a class="btn btn--white btn--sm" href="/contact-us/">Contact Our Team</a>
            </div>
          </div>
        </div>

        <div class="footer-bottom">
          <p>&copy; ${year} ${escapeHtml(SITE_NAME)}. All rights reserved.</p>
          <div class="footer-legal">
            <a href="/user-privacy/">User Privacy</a>
            <a href="/terms-and-conditions/">Terms &amp; Conditions</a>
            <a href="/job-opportunity/">Careers</a>
          </div>
        </div>
      </div>
    </footer>
  `;
}
