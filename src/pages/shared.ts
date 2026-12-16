import { escapeHtml } from '../lib/html.ts';

export interface BreadcrumbItem {
  readonly label: string;
  readonly href?: string;
}

export function renderPageHero(options: {
  readonly eyebrow?: string;
  readonly title: string;
  readonly lead: string;
  readonly breadcrumbs?: readonly BreadcrumbItem[];
}): string {
  const crumbsHtml = options.breadcrumbs
    ? `<nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="/">Home</a>
        ${options.breadcrumbs
          .map((item) =>
            item.href
              ? `<span aria-hidden="true">/</span><a href="${escapeHtml(item.href)}">${escapeHtml(item.label)}</a>`
              : `<span aria-hidden="true">/</span><span aria-current="page">${escapeHtml(item.label)}</span>`,
          )
          .join('')}
      </nav>`
    : '';

  return `
    <section class="page-hero">
      <div class="container">
        <div class="page-hero__inner">
          ${crumbsHtml}
          ${options.eyebrow ? `<span class="eyebrow">${escapeHtml(options.eyebrow)}</span>` : ''}
          <h1 class="page-hero__title">${escapeHtml(options.title)}</h1>
          <p class="page-hero__lead">${escapeHtml(options.lead)}</p>
        </div>
      </div>
    </section>
  `;
}

export function renderCtaBand(options: {
  readonly eyebrow: string;
  readonly title: string;
  readonly lead: string;
  readonly primaryLabel: string;
  readonly primaryHref: string;
  readonly secondaryLabel?: string;
  readonly secondaryHref?: string;
}): string {
  return `
    <section class="section section--brand">
      <div class="container">
        <div class="section-header--split">
          <div style="display: grid; gap: 0.85rem; max-inline-size: 42rem;">
            <span class="eyebrow eyebrow--dark">${escapeHtml(options.eyebrow)}</span>
            <h2 class="section-title">${escapeHtml(options.title)}</h2>
            <p class="section-lead">${escapeHtml(options.lead)}</p>
          </div>
          <div class="btn-group">
            <a class="btn btn--white" href="${escapeHtml(options.primaryHref)}">${escapeHtml(options.primaryLabel)}</a>
            ${
              options.secondaryLabel && options.secondaryHref
                ? `<a class="btn btn--ghost-light" href="${escapeHtml(options.secondaryHref)}">${escapeHtml(options.secondaryLabel)}</a>`
                : ''
            }
          </div>
        </div>
      </div>
    </section>
  `;
}
