import {
  ACHIEVEMENTS_MEDIA,
  ACTIVITY_MILESTONES,
  CLEFT_CLINICAL_GUIDES,
  PATIENT_STORIES,
  PROGRAM_PILLARS,
  type ActivityCategory,
  type PatientStory,
} from '../data/programs.ts';
import { escapeHtml } from '../lib/html.ts';
import { renderIcon, type IconName } from '../lib/icons.ts';
import { renderCtaBand, renderPageHero } from './shared.ts';

const CLEFT_GUIDE_ICONS: readonly IconName[] = [
  'stethoscope',
  'healing',
  'child_care',
  'surgical',
  'dentistry',
  'medical_services',
  'record_voice_over',
];

export function renderProjectsHubPage(): string {
  return `
    ${renderPageHero({
      eyebrow: 'Programs & Initiatives',
      title: 'Our Clinical & Community Programs',
      lead: 'Explore CHAF’s nationwide cleft lip and palate surgeries, field milestones, clinical achievements, and stories of healed children across Bangladesh.',
      breadcrumbs: [{ label: 'Activities' }],
    })}

    <section class="section">
      <div class="container">
        <div class="grid grid--2">
          <article class="card">
            <div class="card__head">
              <div class="card__icon">${renderIcon('medical_services', { size: 22 })}</div>
              <span class="eyebrow">19 Documented Milestones</span>
            </div>
            <div class="card__body">
              <h2 class="card__title">Our Activities &amp; Community Outreach</h2>
              <p>From over 12,000 free cleft surgeries to Rohingya medical camps, garment worker screenings, and emergency disaster relief.</p>
            </div>
            <div class="card__footer">
              <a class="btn btn--primary btn--sm" href="/activities/">Explore Our Activities</a>
            </div>
          </article>

          <article class="card">
            <div class="card__head">
              <div class="card__icon">${renderIcon('healing', { size: 22 })}</div>
              <span class="eyebrow">20 Partner Hospitals</span>
            </div>
            <div class="card__body">
              <h2 class="card__title">Smile Train Cleft Lip &amp; Palate Project</h2>
              <p>Comprehensive, zero-cost surgical reconstruction, speech therapy, and nutritional counseling for children and families.</p>
            </div>
            <div class="card__footer">
              <a class="btn btn--primary btn--sm" href="/cleft-projects/">View Cleft Care Guide</a>
            </div>
          </article>

          <article class="card">
            <div class="card__head">
              <div class="card__icon">${renderIcon('monitoring', { size: 22 })}</div>
              <span class="eyebrow">Clinical Outcomes</span>
            </div>
            <div class="card__body">
              <h2 class="card__title">At a Glance Achievements</h2>
              <p>Early surgical milestones, occupational health screening for 6,000+ garment workers, vascular anomalies, and national hospital networks.</p>
            </div>
            <div class="card__footer">
              <a class="btn btn--secondary btn--sm" href="/at-a-glance-achievements/">View Achievements</a>
            </div>
          </article>

          <article class="card">
            <div class="card__head">
              <div class="card__icon">${renderIcon('favorite', { size: 22 })}</div>
              <span class="eyebrow">Patient Voices</span>
            </div>
            <div class="card__body">
              <h2 class="card__title">Success Stories</h2>
              <p>Read how Israt Jahan Shifa, Sadia Akter, Mostafizur Rahman, and Bijoy Mondal regained health, speech, and community dignity.</p>
            </div>
            <div class="card__footer">
              <a class="btn btn--secondary btn--sm" href="/success-stories/">Read Patient Stories</a>
            </div>
          </article>
        </div>
      </div>
    </section>
  `;
}

export function renderActivitiesPage(): string {
  const categories: readonly ('All Activities' | ActivityCategory)[] = [
    'All Activities',
    'Surgical Care',
    'Community & Occupational Health',
    'Humanitarian Relief',
    'Rehabilitation & Research',
    'Advocacy & Education',
  ];

  return `
    ${renderPageHero({
      eyebrow: 'Program Scope & Impact',
      title: 'Our Activities & Field Milestones',
      lead: 'CHAF delivers free surgical reconstruction, community health screenings, humanitarian relief, and developmental rehabilitation across Bangladesh.',
      breadcrumbs: [{ label: 'Activities', href: '/projects/' }, { label: 'Our Activities' }],
    })}

    <section class="section section--compact section--subtle">
      <div class="container">
        <div class="callout" style="background: var(--color-surface); border-color: var(--color-border);">
          <h2>Core Program Pillars</h2>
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
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-header">
          <span class="eyebrow">Services at a Glance</span>
          <h2 class="section-title">19 Documented Humanitarian &amp; Clinical Milestones</h2>
        </div>

        <div class="filter-bar" role="group" aria-label="Filter activities by program category">
          ${categories
            .map(
              (cat, idx) => `
                <button
                  class="filter-btn"
                  type="button"
                  data-filter-group="activities"
                  data-filter-value="${escapeHtml(cat)}"
                  aria-pressed="${idx === 0 ? 'true' : 'false'}"
                >
                  ${escapeHtml(cat)}
                </button>
              `,
            )
            .join('')}
        </div>

        <div class="grid grid--3" data-filter-list="activities">
          ${ACTIVITY_MILESTONES.map(
            (item) => `
              <article class="card" data-filter-item="${escapeHtml(item.category)}">
                <div class="media-frame">
                  <img
                    src="${escapeHtml(item.imageUrl)}"
                    alt="${escapeHtml(item.title)}"
                    loading="lazy"
                  />
                </div>
                <div class="card__body">
                  <span class="card__meta">${escapeHtml(item.category)}</span>
                  <h3 class="card__title">${escapeHtml(item.title)}</h3>
                  <p>${escapeHtml(item.description)}</p>
                </div>
                <div class="card__footer"></div>
              </article>
            `,
          ).join('')}
        </div>
      </div>
    </section>
  `;
}

export function renderCleftProjectsPage(): string {
  return `
    ${renderPageHero({
      eyebrow: 'Smile Train Partnership',
      title: 'Smile Train Cleft Lip & Palate Project',
      lead: 'Across 20 partner medical centers in Bangladesh, CHAF provides free cleft surgery, speech therapy, and nutritional support—covering hospital stays, medicine, meals, and family travel.',
      breadcrumbs: [
        { label: 'Activities', href: '/projects/' },
        { label: 'Smile Train Cleft Project' },
      ],
    })}

    <section class="section">
      <div class="container">
        <div class="callout" style="margin-block-end: 3rem;">
          <h2>What Every Smile Train–CHAF Center Provides at Zero Cost</h2>
          <ul class="check-list">
            <li><span class="check-list__mark" aria-hidden="true">${renderIcon('check', { size: 16 })}</span><span>Free single or staged cleft lip, palate, and craniofacial surgeries—with zero surgical, medicine, hospital bed, or meal charges.</span></li>
            <li><span class="check-list__mark" aria-hidden="true">${renderIcon('check', { size: 16 })}</span><span>Free post-operative speech therapy at CARe Medical College Hospital for children aged three and older.</span></li>
            <li><span class="check-list__mark" aria-hidden="true">${renderIcon('check', { size: 16 })}</span><span>Free certified nutritional counseling and infant feeding supplements at CARe Medical College Hospital.</span></li>
            <li><span class="check-list__mark" aria-hidden="true">${renderIcon('check', { size: 16 })}</span><span>Travel cost reimbursement for families facing severe financial hardship, plus planned orthodontic support.</span></li>
          </ul>
        </div>

        <div class="section-header">
          <span class="eyebrow">Parent &amp; Clinician Education</span>
          <h2 class="section-title">Understanding Cleft Conditions &amp; Treatment Timing</h2>
          <p class="section-lead">
            Timely care prevents malnutrition, recurring ear or respiratory infections, and speech
            barriers—yet repair remains possible and transformative at any age.
          </p>
        </div>

        <div class="grid grid--2">
          ${CLEFT_CLINICAL_GUIDES.map(
            (guide, idx) => `
              <article class="card">
                <div class="card__head">
                  <div class="card__icon">${renderIcon(CLEFT_GUIDE_ICONS[idx] ?? 'healing', { size: 22 })}</div>
                  ${guide.timing ? `<span class="eyebrow">${escapeHtml(guide.timing)}</span>` : ''}
                </div>
                <div class="card__body">
                  <h3 class="card__title">${escapeHtml(guide.title)}</h3>
                  <p>${escapeHtml(guide.summary)}</p>
                </div>
                <div class="card__footer"></div>
              </article>
            `,
          ).join('')}
        </div>
      </div>
    </section>

    ${renderCtaBand({
      eyebrow: 'Need Care for a Child?',
      title: 'Refer a Patient to a Partner Center Today',
      lead: 'Contact our Dhaka head office or browse our 20 hospital partners across Bangladesh for immediate referral guidance.',
      primaryLabel: 'Request Free Care Referral',
      primaryHref: '/contact-us/',
      secondaryLabel: 'See 20 Partner Centers',
      secondaryHref: '/our-centers/',
    })}
  `;
}

export function renderAchievementsPage(): string {
  return `
    ${renderPageHero({
      eyebrow: 'Impact Overview',
      title: 'At a Glance Achievements',
      lead: 'From foundational cleft surgeries and occupational health clinics to vascular anomaly care and national hospital referral networks.',
      breadcrumbs: [
        { label: 'Activities', href: '/projects/' },
        { label: 'At a Glance Achievements' },
      ],
    })}

    <section class="section">
      <div class="container">
        <div class="split" style="margin-block-end: 4rem;">
          <div class="split__body">
            <span class="eyebrow">Cleft Lip &amp; Palate Milestone</span>
            <h2 class="section-title">5,205+ Early Surgeries Growing Past 12,000+ Operations</h2>
            <p>
              With sustained financial support from Smile Train Inc. USA, CHAF completed over 5,205
              cleft lip and palate surgeries in its foundational phase and has since scaled beyond
              12,000 zero-cost reconstructive surgeries nationwide.
            </p>
          </div>
          <div class="grid grid--2">
            <figure class="card card--flat" style="padding: 1rem;">
              <div class="media-frame">
                <img src="${escapeHtml(ACHIEVEMENTS_MEDIA.beforeSurgery)}" alt="Patient before reconstructive cleft surgery" />
              </div>
              <figcaption class="card__meta">Before Reconstructive Surgery</figcaption>
            </figure>
            <figure class="card card--flat" style="padding: 1rem;">
              <div class="media-frame">
                <img src="${escapeHtml(ACHIEVEMENTS_MEDIA.afterSurgery)}" alt="Patient smiling after reconstructive cleft surgery" />
              </div>
              <figcaption class="card__meta">After Reconstructive Surgery</figcaption>
            </figure>
          </div>
        </div>

        <div class="grid grid--2">
          <article class="card">
            <div class="media-frame">
              <img
                src="${escapeHtml(ACHIEVEMENTS_MEDIA.garmentsScreening)}"
                alt="Medical screening and treatment for garment workers"
                loading="lazy"
              />
            </div>
            <div class="card__body">
              <h3 class="card__title">Occupational Health for Garment Workers</h3>
              <p>
                CHAF built referral bridges between in-house factory clinics and nearby public and
                private hospitals in Gazipur and Dhaka—delivering primary data collection and
                health screenings to 6,000+ garment workers across a focused five-month project,
                expanding to over 7,000 workers treated alongside corporate and community camps.
              </p>
            </div>
            <div class="card__footer"></div>
          </article>

          <article class="card">
            <div class="media-frame">
              <img
                src="${escapeHtml(ACHIEVEMENTS_MEDIA.postBurnDeformity)}"
                alt="Reconstructive surgery support for post-burn and congenital anomalies"
                loading="lazy"
              />
            </div>
            <div class="card__body">
              <h3 class="card__title">Vascular, Congenital &amp; Post-Burn Care</h3>
              <p>
                Beyond cleft care, CHAF specialists have provided free medical advice, diagnostics,
                and reconstructive surgery for hundreds of vascular and congenital anomaly cases
                as well as post-burn deformities—backed by strong hospital networks across Dhaka,
                Chattogram, Sylhet, Mymensingh, Khulna, Barishal, Kushtia, Dinajpur, Rangpur, and
                Cox’s Bazar.
              </p>
            </div>
            <div class="card__footer"></div>
          </article>
        </div>
      </div>
    </section>
  `;
}

export function renderSuccessStoriesPage(): string {
  return `
    ${renderPageHero({
      eyebrow: 'Patient Journeys',
      title: 'Success Stories',
      lead: 'Every free surgery replaces stigma with health, education, and renewed family joy. Read the journeys of four patients cared for through CHAF and Smile Train.',
      breadcrumbs: [{ label: 'Activities', href: '/projects/' }, { label: 'Success Stories' }],
    })}

    <section class="section">
      <div class="container">
        <div class="grid grid--2">
          ${PATIENT_STORIES.map(
            (story) => `
              <article class="card">
                <div class="media-frame">
                  <img
                    src="${escapeHtml(story.coverImageUrl)}"
                    alt="${escapeHtml(story.name)}"
                    loading="lazy"
                  />
                </div>
                <div class="card__body">
                  <span class="card__meta">${escapeHtml(story.location)} &middot; ${escapeHtml(story.condition)}</span>
                  <h2 class="card__title">${escapeHtml(story.name)}</h2>
                  <p>${escapeHtml(story.summary)}</p>
                </div>
                <div class="card__footer">
                  <a class="btn btn--primary btn--sm" href="/${escapeHtml(story.slug)}/">Read Full Story</a>
                </div>
              </article>
            `,
          ).join('')}
        </div>
      </div>
    </section>
  `;
}

export function renderPatientStoryDetailPage(story: PatientStory): string {
  return `
    ${renderPageHero({
      eyebrow: story.condition,
      title: story.name,
      lead: `${story.location} — ${story.summary}`,
      breadcrumbs: [{ label: 'Success Stories', href: '/success-stories/' }, { label: story.name }],
    })}

    <section class="section">
      <div class="container container--narrow">
        <div class="prose">
          ${story.narrative.map((para) => `<p>${escapeHtml(para)}</p>`).join('')}

          ${
            story.quote
              ? `<blockquote class="callout">
                  <p style="font-size: 1.1rem; font-weight: 600; color: var(--color-text);">&ldquo;${escapeHtml(story.quote)}&rdquo;</p>
                  ${story.quoteAttribution ? `<cite class="card__meta">&mdash; ${escapeHtml(story.quoteAttribution)}</cite>` : ''}
                </blockquote>`
              : ''
          }
        </div>

        <div class="grid grid--2" style="margin-block-start: 2.5rem;">
          ${story.galleryImages
            .map(
              (img) => `
                <figure class="card card--flat" style="padding: 1rem;">
                  <div class="media-frame">
                    <img src="${escapeHtml(img.url)}" alt="${escapeHtml(img.caption)}" loading="lazy" />
                  </div>
                  <figcaption class="card__meta">${escapeHtml(img.caption)}</figcaption>
                </figure>
              `,
            )
            .join('')}
        </div>

        <div class="btn-group" style="margin-block-start: 2.5rem;">
          <a class="btn btn--primary" href="/donate/">Sponsor Free Care Like This</a>
          <a class="btn btn--secondary" href="/success-stories/">All Success Stories</a>
        </div>
      </div>
    </section>
  `;
}
