import { renderLightboxDialog } from '../components/Lightbox.ts';
import { BROADCAST_VIDEOS, GALLERY_HUB_CARDS, GALLERY_PHOTOS } from '../data/gallery.ts';
import { escapeHtml } from '../lib/html.ts';
import { renderPageHero } from './shared.ts';

export function renderGalleryHubPage(): string {
  return `
    ${renderPageHero({
      eyebrow: 'Visual Archive',
      title: 'Photo & Video Gallery',
      lead: 'Explore photographs from CHAF cleft clinics, medical camps, and awareness marches alongside national television coverage.',
      breadcrumbs: [{ label: 'Gallery' }],
    })}

    <section class="section">
      <div class="container">
        <div class="grid grid--2">
          ${GALLERY_HUB_CARDS.map(
            (card) => `
              <article class="card">
                <div class="media-frame media-frame--wide">
                  <img src="${escapeHtml(card.imageUrl)}" alt="${escapeHtml(card.title)}" />
                </div>
                <div class="card__body">
                  <h2 class="card__title">${escapeHtml(card.title)}</h2>
                  <p>${escapeHtml(card.description)}</p>
                </div>
                <div class="card__footer">
                  <a class="btn btn--primary" href="${escapeHtml(card.href)}">${escapeHtml(card.ctaLabel)}</a>
                </div>
              </article>
            `,
          ).join('')}
        </div>
      </div>
    </section>
  `;
}

export function renderPhotoGalleryPage(): string {
  const categories = [
    'All Photos',
    'Cleft Care & Families',
    'Medical Camps & Relief',
    'Events & Advocacy',
  ] as const;

  return `
    ${renderPageHero({
      eyebrow: '69 Documented Photographs',
      title: 'CHAF Photo Gallery',
      lead: 'Select any photograph to open a high-resolution view and step through our clinical camps, Smile Train rallies, and community outreach.',
      breadcrumbs: [{ label: 'Gallery', href: '/gallery-2/' }, { label: 'Photo Gallery' }],
    })}

    <section class="section">
      <div class="container">
        <div class="filter-bar" role="group" aria-label="Filter photographs by category">
          ${categories
            .map(
              (cat, idx) => `
                <button
                  class="filter-btn"
                  type="button"
                  data-filter-group="gallery"
                  data-filter-value="${escapeHtml(cat)}"
                  aria-pressed="${idx === 0 ? 'true' : 'false'}"
                >
                  ${escapeHtml(cat)}
                </button>
              `,
            )
            .join('')}
        </div>

        <div class="gallery-grid" data-filter-list="gallery">
          ${GALLERY_PHOTOS.map(
            (photo, idx) => `
              <button
                class="gallery-tile"
                type="button"
                data-filter-item="${escapeHtml(photo.category)}"
                data-lightbox-index="${idx}"
              >
                <img
                  class="gallery-tile__img"
                  src="${escapeHtml(photo.url)}"
                  alt="${escapeHtml(photo.caption)}"
                  loading="lazy"
                />
                <span class="gallery-tile__caption">${escapeHtml(photo.caption)}</span>
              </button>
            `,
          ).join('')}
        </div>
      </div>
    </section>

    ${renderLightboxDialog()}
  `;
}

export function renderVideoGalleryPage(): string {
  return `
    ${renderPageHero({
      eyebrow: 'Television & Media Features',
      title: 'Video Gallery',
      lead: 'Broadcast stories from MyTV and Bangladesh Television (BTV) highlighting CHAF’s zero-cost cleft lip and palate care.',
      breadcrumbs: [{ label: 'Gallery', href: '/gallery-2/' }, { label: 'Video Gallery' }],
    })}

    <section class="section">
      <div class="container">
        <div class="grid grid--2">
          ${BROADCAST_VIDEOS.map(
            (video) => `
              <article class="card">
                <div class="media-frame media-frame--wide">
                  <video controls loading="lazy" preload="metadata" width="800" height="500">
                    <source src="${escapeHtml(video.videoUrl)}" type="video/mp4" />
                  </video>
                </div>
                <div class="card__body">
                  <span class="card__meta">${escapeHtml(video.source)}</span>
                  <h2 class="card__title">${escapeHtml(video.title)}</h2>
                  <p>${escapeHtml(video.description)}</p>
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
