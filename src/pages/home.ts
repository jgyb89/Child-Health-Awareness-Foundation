import { renderInquiryForm } from '../components/InquiryForm.ts';
import { BANK_DONATION_INFO, CONTACT_INFO, SITE_MOTTO, SITE_NAME } from '../config/site.ts';
import { NEWS_POSTS } from '../data/news.ts';
import {
  CARE_PATHWAY,
  CORE_VALUES,
  HOMEPAGE_MEDIA,
  IMPACT_METRICS,
  PATIENT_STORIES,
  PROGRAM_PILLARS,
} from '../data/programs.ts';
import { escapeHtml } from '../lib/html.ts';
import { renderIcon, type IconName } from '../lib/icons.ts';

const IMPACT_ICONS: readonly IconName[] = [
  'surgical',
  'medical_services',
  'local_hospital',
  'health_and_safety',
];

const PATHWAY_ICONS: readonly IconName[] = [
  'nutrition',
  'healing',
  'record_voice_over',
  'dentistry',
];

const VALUE_ICONS: readonly IconName[] = [
  'verified_user',
  'fact_check',
  'volunteer_activism',
  'workspace_premium',
];

export function renderHomePage(): string {
  const latestNews = NEWS_POSTS.slice(0, 3);
  const featuredStories = PATIENT_STORIES.slice(0, 3);

  return `
    <section class="hero">
      <div class="hero__media" aria-hidden="true">
        <video
          class="hero__video"
          data-hero-video
          autoplay
          loop
          muted
          playsinline
          preload="metadata"
          poster="/images/hero-poster.jpg"
          width="1920"
          height="1080"
        >
          <source src="/CHAF-Banner-Loop-optimized.mp4" type="video/mp4" />
        </video>
        <div class="hero__scrim"></div>
      </div>

      <div class="container">
        <div class="hero__inner">
          <span class="eyebrow eyebrow--dark">Dhaka, Bangladesh &middot; Nonprofit Healthcare</span>
          <h1 class="hero__title">${escapeHtml(SITE_NAME)}</h1>
          <p class="hero__lead">
            Delivering free cleft lip and palate surgeries, speech therapy, nutritional care, and
            maternal-child health programs across 20 partner hospitals in Bangladesh.
          </p>
          <div class="hero__actions">
            <a class="btn btn--white" href="/contact-us/">Request Care or Contact Us</a>
            <a class="btn btn--ghost-light" href="/donate/">Support Our Mission</a>
          </div>
          <div class="hero__controls">
            <span class="hero__motto">${escapeHtml(SITE_MOTTO)}</span>
            <button
              class="hero__video-toggle"
              type="button"
              data-hero-video-toggle
              aria-pressed="true"
            >
              Pause Background Video
            </button>
          </div>
        </div>
      </div>
    </section>

    <section class="section--compact section--subtle" aria-label="Verified program impact">
      <div class="container">
        <div class="stats-grid">
          ${IMPACT_METRICS.map(
            (metric, idx) => `
              <article class="stat-card">
                <div class="stat-card__icon">${renderIcon(IMPACT_ICONS[idx] ?? 'medical_services', { size: 22 })}</div>
                <p class="stat-card__value">${escapeHtml(metric.value)}</p>
                <h2 class="stat-card__label">${escapeHtml(metric.label)}</h2>
                <p class="stat-card__note">${escapeHtml(metric.detail)}</p>
              </article>
            `,
          ).join('')}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="split">
          <div class="split__media">
            <div class="media-frame">
              <img
                src="${escapeHtml(HOMEPAGE_MEDIA.missionPhoto)}"
                alt="Child in Bangladesh smiling while holding a photograph taken prior to free cleft lip surgery"
                width="800"
                height="600"
              />
            </div>
          </div>

          <div class="split__body">
            <span class="eyebrow">Serving Bangladesh and Beyond</span>
            <h2 class="section-title">Restoring Smiles, Transforming Lives</h2>
            <p>
              Approximately 200,000 children and adults in Bangladesh live with untreated cleft lip
              and cleft palate—often facing painful malnutrition, speech barriers, and social
              isolation simply because reconstructive care is financially out of reach.
            </p>
            <p>
              In partnership with Smile Train and 20 medical centers nationwide, Child Health
              Awareness Foundation removes every financial barrier: surgery, hospital stays,
              medications, meals, and travel support for vulnerable families are provided completely
              free of charge.
            </p>
            <div class="btn-group">
              <a class="btn btn--primary" href="/cleft-projects/">Explore Cleft Care Program</a>
              <a class="btn btn--secondary" href="/our-centers/">View 20 Partner Centers</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section section--subtle">
      <div class="container">
        <div class="section-header">
          <span class="eyebrow">Holistic Clinical Model</span>
          <h2 class="section-title">Four Stages of Comprehensive Cleft Care</h2>
          <p class="section-lead">
            Safe surgery is only the beginning. CHAF’s multidisciplinary specialists stay with
            children and families from newborn feeding counseling through speech fluency.
          </p>
        </div>

        <div class="pathway-grid">
          ${CARE_PATHWAY.map(
            (item, idx) => `
              <article class="pathway-step">
                <div class="pathway-step__head">
                  <span class="pathway-step__num">${escapeHtml(item.step)}</span>
                  <span class="pathway-step__icon">${renderIcon(PATHWAY_ICONS[idx] ?? 'healing', { size: 20 })}</span>
                </div>
                <h3>${escapeHtml(item.title)}</h3>
                <p>${escapeHtml(item.description)}</p>
              </article>
            `,
          ).join('')}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="split split--reverse">
          <div class="split__media">
            <div class="media-frame">
              <img
                src="${escapeHtml(HOMEPAGE_MEDIA.rallyPhoto)}"
                alt="CHAF clinicians, families, and volunteers marching during a Smile Train awareness rally"
                width="800"
                height="600"
                loading="lazy"
              />
            </div>
          </div>

          <div class="split__body">
            <span class="eyebrow">Community &amp; Humanitarian Reach</span>
            <h2 class="section-title">Beyond the Operating Room</h2>
            <p>
              While cleft lip and palate reconstruction anchors our clinical mission, CHAF mobilizes
              volunteer physicians, nutritionists, and partner hospitals wherever underserved mothers,
              workers, and children need timely medical protection.
            </p>
            <ul class="check-list">
              ${PROGRAM_PILLARS.map(
                (pillar) => `
                  <li>
                    <span class="check-list__mark" aria-hidden="true">${renderIcon('check', { size: 16 })}</span>
                    <span>${escapeHtml(pillar)}</span>
                  </li>
                `,
              ).join('')}
            </ul>
            <div class="btn-group">
              <a class="btn btn--primary" href="/activities/">Explore All 19 Milestones</a>
              <a class="btn btn--secondary" href="/about-chaf/">Read Programmatic Goals</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section section--subtle">
      <div class="container">
        <div class="section-header section-header--center">
          <span class="eyebrow">Our Guiding Principles</span>
          <h2 class="section-title">Grounded in Medical Ethics and Transparency</h2>
          <p class="section-lead">
            Every clinical referral, community screening camp, and donor contribution is governed by
            four foundational commitments.
          </p>
        </div>

        <div class="grid grid--4">
          ${CORE_VALUES.map(
            (val, idx) => `
              <article class="card">
                <div class="card__icon">${renderIcon(VALUE_ICONS[idx] ?? 'verified_user', { size: 24 })}</div>
                <div class="card__body">
                  <h3 class="card__title">${escapeHtml(val.title)}</h3>
                  <p>${escapeHtml(val.summary)}</p>
                </div>
                <div class="card__footer">
                  <a href="/about-us/">Meet Our Leadership &rarr;</a>
                </div>
              </article>
            `,
          ).join('')}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-header section-header--split">
          <div style="display: grid; gap: 0.75rem;">
            <span class="eyebrow">Real Families, Lasting Dignity</span>
            <h2 class="section-title">Stories of Transformed Lives</h2>
          </div>
          <a class="btn btn--secondary" href="/success-stories/">View All Stories</a>
        </div>

        <div class="grid grid--3">
          ${featuredStories
            .map(
              (story) => `
                <article class="card">
                  <div class="media-frame">
                    <img
                      src="${escapeHtml(story.coverImageUrl)}"
                      alt="${escapeHtml(story.name)} — ${escapeHtml(story.condition)}"
                      loading="lazy"
                    />
                  </div>
                  <div class="card__body">
                    <span class="card__meta">${escapeHtml(story.location)}</span>
                    <h3 class="card__title">${escapeHtml(story.name)}</h3>
                    <p>${escapeHtml(story.summary)}</p>
                  </div>
                  <div class="card__footer">
                    <a class="btn btn--secondary btn--sm" href="/${escapeHtml(story.slug)}/">Read Story</a>
                  </div>
                </article>
              `,
            )
            .join('')}
        </div>
      </div>
    </section>

    <section class="section section--subtle">
      <div class="container">
        <div class="section-header section-header--split">
          <div style="display: grid; gap: 0.75rem;">
            <span class="eyebrow">Field Dispatches &amp; Advocacy</span>
            <h2 class="section-title">Latest News &amp; Outreach</h2>
          </div>
          <a class="btn btn--secondary" href="/news-and-events/">All News &amp; Events</a>
        </div>

        <div class="grid grid--3">
          ${latestNews
            .map(
              (post) => `
                <article class="card">
                  <div class="media-frame">
                    <img
                      src="${escapeHtml(post.featuredImageUrl)}"
                      alt="${escapeHtml(post.title)}"
                      loading="lazy"
                    />
                  </div>
                  <div class="card__body">
                    <span class="card__meta">${escapeHtml(post.dateDisplay)} &middot; ${escapeHtml(post.category)}</span>
                    <h3 class="card__title">${escapeHtml(post.title)}</h3>
                    <p>${escapeHtml(post.excerpt)}</p>
                  </div>
                  <div class="card__footer">
                    <a class="btn btn--secondary btn--sm" href="/news-and-events/${escapeHtml(post.slug)}/">Read Dispatch</a>
                  </div>
                </article>
              `,
            )
            .join('')}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="split" style="align-items: start;">
          <div class="split__body">
            <span class="eyebrow">Connect With Dhaka Head Office</span>
            <h2 class="section-title">Refer a Child, Volunteer, or Partner With Us</h2>
            <p>
              Whether you are helping a family locate free cleft surgery, organizing a community
              fundraiser, or applying as a visiting medical specialist, every submission goes directly
              to our coordination desk in Mohammadpur, Dhaka.
            </p>

            <div class="callout callout--neutral">
              <h3>Direct Office &amp; Bank Details</h3>
              <p class="icon-line">${renderIcon('location_on', { size: 18 })}<span><strong>Address:</strong> ${escapeHtml(CONTACT_INFO.streetAddress)}, ${escapeHtml(CONTACT_INFO.city)}-${escapeHtml(CONTACT_INFO.postalCode)}</span></p>
              <p class="icon-line">${renderIcon('call', { size: 18 })}<span><strong>Phone:</strong> <a href="${escapeHtml(CONTACT_INFO.phoneHref)}">${escapeHtml(CONTACT_INFO.phoneDisplay)}</a></span></p>
              <p class="icon-line">${renderIcon('mail', { size: 18 })}<span><strong>Email:</strong> <a href="mailto:${escapeHtml(CONTACT_INFO.email)}">${escapeHtml(CONTACT_INFO.email)}</a></span></p>
              <p class="icon-line">${renderIcon('account_balance', { size: 18 })}<span><strong>Donations (${escapeHtml(BANK_DONATION_INFO.bankName)}):</strong> A/C ${escapeHtml(BANK_DONATION_INFO.accountNumber)} (${escapeHtml(BANK_DONATION_INFO.branch)})</span></p>
            </div>
          </div>

          <div>
            ${renderInquiryForm({
              preset: 'contact',
              heading: 'Send an Inquiry to CHAF',
              lead: 'Complete the form below to reach our Dhaka coordination team.',
              submitLabel: 'Send Inquiry',
              idPrefix: 'home-contact',
            })}
          </div>
        </div>
      </div>
    </section>
  `;
}
