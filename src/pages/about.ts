import {
  ADVISOR_PROFILE,
  BOARD_MEMBERS,
  GOODWILL_AMBASSADOR,
  TEAM_MEMBERS,
} from '../data/people.ts';
import { PARTNER_CENTERS, PROGRAM_GOALS, type PartnerCenter } from '../data/programs.ts';
import { escapeHtml } from '../lib/html.ts';
import { renderIcon, type IconName } from '../lib/icons.ts';
import { renderCtaBand, renderPageHero } from './shared.ts';

const GOAL_ICONS: readonly IconName[] = [
  'healing',
  'record_voice_over',
  'health_and_safety',
  'diversity_3',
  'local_hospital',
];

function renderPersonCard(person: (typeof TEAM_MEMBERS)[number]): string {
  return `
    <article class="person-card">
      <div class="person-card__photo">
        <img
          src="${escapeHtml(person.photoUrl)}"
          alt="${escapeHtml(person.name)}, ${escapeHtml(person.role)}"
          loading="lazy"
        />
      </div>
      <div class="person-card__info">
        <span class="person-card__role">${escapeHtml(person.role)}</span>
        <h3>${escapeHtml(person.name)}</h3>
        <p class="person-card__creds">${escapeHtml(person.credentials)}</p>
        ${person.affiliation ? `<p style="font-size: 0.9rem;">${escapeHtml(person.affiliation)}</p>` : ''}
        ${
          person.email
            ? `<p style="font-size: 0.875rem;"><a href="mailto:${escapeHtml(person.email)}">${escapeHtml(person.email)}</a></p>`
            : ''
        }
        ${
          person.socialUrl
            ? `<p style="font-size: 0.875rem;"><a href="${escapeHtml(person.socialUrl)}" target="_blank" rel="noopener noreferrer">Official Profile &rarr;</a></p>`
            : ''
        }
      </div>
    </article>
  `;
}

export function renderAboutUsPage(): string {
  return `
    ${renderPageHero({
      eyebrow: 'Leadership & Clinical Team',
      title: 'About Child Health Awareness Foundation',
      lead: 'Founded by senior reconstructive surgeons, educators, and humanitarian leaders, CHAF unites specialized medical teams across Bangladesh to deliver zero-cost cleft and maternal-child care.',
      breadcrumbs: [{ label: 'About Us' }],
    })}

    <section class="section">
      <div class="container">
        <div class="split">
          <div class="split__media">
            <div class="media-frame media-frame--wide">
              <video
                controls
                loading="lazy"
                preload="metadata"
                width="800"
                height="500"
              >
                <source src="${escapeHtml(GOODWILL_AMBASSADOR.videoUrl)}" type="video/mp4" />
              </video>
            </div>
          </div>
          <div class="split__body">
            <span class="eyebrow">${escapeHtml(GOODWILL_AMBASSADOR.title)}</span>
            <h2 class="section-title">${escapeHtml(GOODWILL_AMBASSADOR.name)}</h2>
            <p style="font-weight: 600; color: var(--color-brand);">${escapeHtml(GOODWILL_AMBASSADOR.subtitle)}</p>
            <p>${escapeHtml(GOODWILL_AMBASSADOR.bio)}</p>
            <div class="btn-group">
              <a class="btn btn--secondary" href="/goodwill-ambassador/">Goodwill Ambassador Profile</a>
              <a class="btn btn--primary" href="/about-chaf/">Programmatic Goals</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section section--subtle">
      <div class="container">
        <div class="section-header section-header--split">
          <div style="display: grid; gap: 0.65rem;">
            <span class="eyebrow">Governance</span>
            <h2 class="section-title">Executive Board Members</h2>
          </div>
          <a class="btn btn--secondary" href="/board-members/">Dedicated Board View</a>
        </div>
        <div class="grid grid--3">
          ${BOARD_MEMBERS.map(renderPersonCard).join('')}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-header section-header--split">
          <div style="display: grid; gap: 0.65rem;">
            <span class="eyebrow">Surgeons, Nutritionists &amp; Therapists</span>
            <h2 class="section-title">Multidisciplinary Clinical Team</h2>
          </div>
          <a class="btn btn--secondary" href="/team-members/">Dedicated Team View</a>
        </div>
        <div class="grid grid--3">
          ${TEAM_MEMBERS.map(renderPersonCard).join('')}
        </div>
      </div>
    </section>

    <section class="section section--subtle">
      <div class="container">
        <div class="split">
          <div class="split__media">
            <div class="media-frame media-frame--portrait" style="max-inline-size: 380px;">
              <img
                src="${escapeHtml(ADVISOR_PROFILE.photoUrl)}"
                alt="${escapeHtml(ADVISOR_PROFILE.name)}"
                loading="lazy"
              />
            </div>
          </div>
          <div class="split__body">
            <span class="eyebrow">${escapeHtml(ADVISOR_PROFILE.role)}</span>
            <h2 class="section-title">${escapeHtml(ADVISOR_PROFILE.name)}</h2>
            <p>${escapeHtml(ADVISOR_PROFILE.credentials)} (${escapeHtml(ADVISOR_PROFILE.affiliation ?? '')}).</p>
            <div class="btn-group">
              <a class="btn btn--secondary" href="/advisor/">Advisor Profile</a>
              <a class="btn btn--primary" href="/our-centers/">Explore 20 Partner Centers</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function renderAboutChafPage(): string {
  return `
    ${renderPageHero({
      eyebrow: 'Strategic Framework',
      title: 'Programmatic Goals & Strategies',
      lead: 'CHAF pairs high-volume reconstructive cleft care with long-term speech therapy, preventive maternal education, and sustainable community health partnerships.',
      breadcrumbs: [{ label: 'About Us', href: '/about-us/' }, { label: 'Programmatic Goals' }],
    })}

    <section class="section">
      <div class="container">
        <div class="grid grid--2">
          ${PROGRAM_GOALS.map(
            (goal, idx) => `
              <article class="card">
                <div class="card__head">
                  <div class="card__icon">${renderIcon(GOAL_ICONS[idx] ?? 'healing', { size: 22 })}</div>
                  <span class="eyebrow">${escapeHtml(goal.number)}</span>
                </div>
                <div class="card__body">
                  <h2 class="card__title">${escapeHtml(goal.title)}</h2>
                  <ul class="check-list">
                    ${goal.strategies
                      .map(
                        (s) => `
                          <li>
                            <span class="check-list__mark" aria-hidden="true">${renderIcon('check', { size: 16 })}</span>
                            <span>${escapeHtml(s)}</span>
                          </li>
                        `,
                      )
                      .join('')}
                  </ul>
                </div>
                <div class="card__footer"></div>
              </article>
            `,
          ).join('')}
        </div>
      </div>
    </section>

    ${renderCtaBand({
      eyebrow: 'See Goals in Action',
      title: 'Over 12,000 Free Cleft Surgeries Delivered Nationwide',
      lead: 'Explore our clinical activities and 20 partner hospitals turning these strategies into daily patient care.',
      primaryLabel: 'Explore Our Activities',
      primaryHref: '/activities/',
      secondaryLabel: 'Our Partner Centers',
      secondaryHref: '/our-centers/',
    })}
  `;
}

export function renderGoodwillAmbassadorPage(): string {
  return `
    ${renderPageHero({
      eyebrow: GOODWILL_AMBASSADOR.title,
      title: GOODWILL_AMBASSADOR.name,
      lead: GOODWILL_AMBASSADOR.subtitle,
      breadcrumbs: [{ label: 'About Us', href: '/about-us/' }, { label: 'Goodwill Ambassador' }],
    })}

    <section class="section">
      <div class="container container--narrow">
        <div class="prose">
          <div class="media-frame media-frame--wide">
            <video controls loading="lazy" preload="metadata" width="800" height="500">
              <source src="${escapeHtml(GOODWILL_AMBASSADOR.videoUrl)}" type="video/mp4" />
            </video>
          </div>
          <h2>Advocacy Through Music &amp; Compassion</h2>
          <p>${escapeHtml(GOODWILL_AMBASSADOR.bio)}</p>
          <div class="btn-group" style="margin-block-start: 0.5rem;">
            <a class="btn btn--primary" href="/news-and-events/tribute-to-guru-ravi-shanker-by-gaurav-mazumdar/">Read Guru Ravi Shankar Centenary Tribute</a>
            <a class="btn btn--secondary" href="/about-us/">Back to Leadership</a>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function renderBoardMembersPage(): string {
  return `
    ${renderPageHero({
      eyebrow: 'Foundation Governance',
      title: 'Board Members',
      lead: 'CHAF’s Executive Board brings together senior medical educators, surgical leaders, and financial stewards committed to transparent nonprofit impact.',
      breadcrumbs: [{ label: 'About Us', href: '/about-us/' }, { label: 'Board Members' }],
    })}

    <section class="section">
      <div class="container">
        <div class="grid grid--3">
          ${BOARD_MEMBERS.map(renderPersonCard).join('')}
        </div>
      </div>
    </section>
  `;
}

export function renderTeamMembersPage(): string {
  return `
    ${renderPageHero({
      eyebrow: 'Clinical Specialists',
      title: 'Medical & Rehabilitation Team',
      lead: 'Plastic and pediatric surgeons, clinical nutritionists, and speech-language therapists delivering multidisciplinary cleft care across Bangladesh.',
      breadcrumbs: [{ label: 'About Us', href: '/about-us/' }, { label: 'Medical Team' }],
    })}

    <section class="section">
      <div class="container">
        <div class="grid grid--3">
          ${TEAM_MEMBERS.map(renderPersonCard).join('')}
        </div>
      </div>
    </section>
  `;
}

export function renderAdvisorPage(): string {
  return `
    ${renderPageHero({
      eyebrow: 'International Advisory',
      title: ADVISOR_PROFILE.name,
      lead: `${ADVISOR_PROFILE.credentials} — guiding CHAF’s global partnerships and maternal-child health outreach.`,
      breadcrumbs: [{ label: 'About Us', href: '/about-us/' }, { label: 'Advisor' }],
    })}

    <section class="section">
      <div class="container">
        <div class="split">
          <div class="split__media">
            <div class="media-frame media-frame--portrait" style="max-inline-size: 400px;">
              <img
                src="${escapeHtml(ADVISOR_PROFILE.photoUrl)}"
                alt="${escapeHtml(ADVISOR_PROFILE.name)}"
              />
            </div>
          </div>
          <div class="split__body">
            <span class="eyebrow">${escapeHtml(ADVISOR_PROFILE.role)}</span>
            <h2 class="section-title">${escapeHtml(ADVISOR_PROFILE.name)}</h2>
            <p>${escapeHtml(ADVISOR_PROFILE.credentials)}.</p>
            <p>Based in ${escapeHtml(ADVISOR_PROFILE.affiliation ?? '')}, Dr. Mahmood advises CHAF on international clinical collaboration, humanitarian healthcare delivery, and community outreach for mothers and children.</p>
            <div class="btn-group">
              <a
                class="btn btn--primary"
                href="${escapeHtml(ADVISOR_PROFILE.socialUrl ?? 'https://www.hopeforbangladesh.org')}"
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit HOPE Foundation Website
              </a>
              <a class="btn btn--secondary" href="/about-us/">Meet Full CHAF Team</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function renderOurCentersPage(): string {
  const regions: readonly ('All Regions' | PartnerCenter['region'])[] = [
    'All Regions',
    'Dhaka Division',
    'Chattogram Division',
    'Khulna & Rajshahi',
    'Northern & Central',
    'Barishal & Cumilla',
  ];

  return `
    ${renderPageHero({
      eyebrow: 'National Care Network',
      title: '20 Partner Hospitals & Treatment Centers',
      lead: 'CHAF coordinates free cleft surgery, speech therapy, and pediatric care through 20 trusted hospital partners across every major region of Bangladesh.',
      breadcrumbs: [{ label: 'About Us', href: '/about-us/' }, { label: 'Our Centers' }],
    })}

    <section class="section">
      <div class="container">
        <div class="filter-bar" role="group" aria-label="Filter partner centers by region">
          ${regions
            .map(
              (region, idx) => `
                <button
                  class="filter-btn"
                  type="button"
                  data-filter-group="centers"
                  data-filter-value="${escapeHtml(region)}"
                  aria-pressed="${idx === 0 ? 'true' : 'false'}"
                >
                  ${escapeHtml(region)}
                </button>
              `,
            )
            .join('')}
        </div>

        <div class="grid grid--3" data-filter-list="centers">
          ${PARTNER_CENTERS.map(
            (center) => `
              <article class="card card--flat" data-filter-item="${escapeHtml(center.region)}">
                <span class="eyebrow">${escapeHtml(center.region)}</span>
                <div class="card__body">
                  <h2 class="card__title">${escapeHtml(center.name)}</h2>
                  <p class="icon-line">${renderIcon('location_on', { size: 18 })}<span>${escapeHtml(center.location)}</span></p>
                </div>
                <div class="card__footer">
                  <a href="/contact-us/">Request Referral &rarr;</a>
                </div>
              </article>
            `,
          ).join('')}
        </div>
      </div>
    </section>

    <section class="section section--subtle">
      <div class="container">
        <div class="section-header">
          <span class="eyebrow">Geographic Coverage</span>
          <h2 class="section-title">Nationwide Hospital Referral Map</h2>
          <p class="section-lead">
            From Dhaka and Chattogram to Rangpur, Dinajpur, Khulna, and Cox’s Bazar, families can
            access specialist consultations close to their home district.
          </p>
        </div>
        <div class="media-frame media-frame--wide">
          <iframe
            title="Map of Bangladesh showing CHAF national service coverage"
            src="https://www.openstreetmap.org/export/embed.html?bbox=88.0%2C20.7%2C92.7%2C26.6&amp;layer=mapnik"
            loading="lazy"
            style="border: 0; inline-size: 100%; block-size: 100%;"
          ></iframe>
        </div>
      </div>
    </section>
  `;
}
