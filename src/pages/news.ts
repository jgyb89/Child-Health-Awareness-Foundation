import { NEWS_POSTS, type NewsPost } from '../data/news.ts';
import { escapeHtml } from '../lib/html.ts';
import { renderCtaBand, renderPageHero } from './shared.ts';

export function renderNewsIndexPage(): string {
  const categories = ['All Stories', ...new Set(NEWS_POSTS.map((post) => post.category))];

  return `
    ${renderPageHero({
      eyebrow: 'Field Dispatches & Press',
      title: 'News & Events',
      lead: 'Updates from CHAF medical relief operations, World Birth Defects Day forums, community donations, and Smile Train awareness programs across Bangladesh.',
      breadcrumbs: [{ label: 'News & Events' }],
    })}

    <section class="section">
      <div class="container">
        <div class="filter-bar" role="group" aria-label="Filter news stories by category">
          ${categories
            .map(
              (cat, idx) => `
                <button
                  class="filter-btn"
                  type="button"
                  data-filter-group="news"
                  data-filter-value="${escapeHtml(cat)}"
                  aria-pressed="${idx === 0 ? 'true' : 'false'}"
                >
                  ${escapeHtml(cat)}
                </button>
              `,
            )
            .join('')}
        </div>

        <div class="grid grid--3" data-filter-list="news">
          ${NEWS_POSTS.map(
            (post) => `
              <article class="card" data-filter-item="${escapeHtml(post.category)}">
                <div class="media-frame">
                  <img
                    src="${escapeHtml(post.featuredImageUrl)}"
                    alt="${escapeHtml(post.title)}"
                    loading="lazy"
                  />
                </div>
                <div class="card__body">
                  <span class="card__meta">${escapeHtml(post.dateDisplay)} &middot; ${escapeHtml(post.category)}</span>
                  <h2 class="card__title">${escapeHtml(post.title)}</h2>
                  <p>${escapeHtml(post.excerpt)}</p>
                </div>
                <div class="card__footer">
                  <a class="btn btn--primary btn--sm" href="/news-and-events/${escapeHtml(post.slug)}/">Read Full Article</a>
                </div>
              </article>
            `,
          ).join('')}
        </div>
      </div>
    </section>
  `;
}

export function renderNewsDetailPage(post: NewsPost): string {
  return `
    ${renderPageHero({
      eyebrow: `${post.category} · ${post.dateDisplay}`,
      title: post.title,
      lead: post.excerpt,
      breadcrumbs: [{ label: 'News & Events', href: '/news-and-events/' }, { label: post.title }],
    })}

    <section class="section">
      <div class="container container--narrow">
        <div class="prose">
          ${post.images
            .map(
              (img) => `
                <figure class="card card--flat" style="padding: 1rem;">
                  <div class="media-frame media-frame--wide">
                    <img src="${escapeHtml(img.url)}" alt="${escapeHtml(img.caption)}" />
                  </div>
                  <figcaption class="card__meta">${escapeHtml(img.caption)}</figcaption>
                </figure>
              `,
            )
            .join('')}

          ${post.body.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join('')}
        </div>

        <div class="btn-group" style="margin-block-start: 2.5rem;">
          <a class="btn btn--secondary" href="/news-and-events/">&larr; Back to News &amp; Events</a>
          <a class="btn btn--primary" href="/contact-us/">Connect With Our Team</a>
        </div>
      </div>
    </section>

    ${renderCtaBand({
      eyebrow: 'Support Future Outreach',
      title: 'Help Expand Free Medical & Cleft Care Across Bangladesh',
      lead: 'Every donation and volunteer partnership helps bring life-changing surgeries and emergency relief directly to families in need.',
      primaryLabel: 'Donate to CHAF',
      primaryHref: '/donate/',
      secondaryLabel: 'Volunteer or Intern',
      secondaryHref: '/volunteer-or-intern/',
    })}
  `;
}
