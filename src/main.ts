import '@fontsource/montserrat/500.css';
import '@fontsource/montserrat/600.css';
import '@fontsource/montserrat/700.css';
import '@fontsource/open-sans/400.css';
import '@fontsource/open-sans/600.css';
import '@fontsource/open-sans/700.css';
import './styles/global.css';

import { renderFooter } from './components/Footer.ts';
import { bindHeaderInteractions, renderHeader } from './components/Header.ts';
import { bindLightbox } from './components/Lightbox.ts';
import { SITE_URL } from './config/site.ts';
import { GALLERY_PHOTOS } from './data/gallery.ts';
import { bindInquiryForms } from './lib/forms.ts';
import { normalizePathname } from './lib/html.ts';
import { initMediaAccessibility } from './lib/media.ts';
import { matchRoute, renderFallbackNotFound } from './routes.ts';

const appRoot = document.querySelector<HTMLDivElement>('#app');

function updateDocumentHead(options: {
  readonly title: string;
  readonly description: string;
  readonly path: string;
  readonly noindex?: boolean;
}): void {
  document.title = options.title;

  let descMeta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
  if (!descMeta) {
    descMeta = document.createElement('meta');
    descMeta.name = 'description';
    document.head.append(descMeta);
  }
  descMeta.content = options.description;

  let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonicalLink) {
    canonicalLink = document.createElement('link');
    canonicalLink.rel = 'canonical';
    document.head.append(canonicalLink);
  }
  canonicalLink.href = `${SITE_URL}${options.path}`;

  let robotsMeta = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
  if (options.noindex) {
    if (!robotsMeta) {
      robotsMeta = document.createElement('meta');
      robotsMeta.name = 'robots';
      document.head.append(robotsMeta);
    }
    robotsMeta.content = 'noindex,follow';
  } else if (robotsMeta) {
    robotsMeta.remove();
  }
}

function bindFilterBars(root: ParentNode): void {
  const buttons = root.querySelectorAll<HTMLButtonElement>('[data-filter-group]');
  for (const button of buttons) {
    button.addEventListener('click', () => {
      const group = button.dataset.filterGroup;
      const value = button.dataset.filterValue;
      if (!group || !value) return;

      const groupButtons = root.querySelectorAll<HTMLButtonElement>(
        `[data-filter-group="${CSS.escape(group)}"]`,
      );
      for (const btn of groupButtons) {
        btn.setAttribute('aria-pressed', String(btn === button));
      }

      const list = root.querySelector<HTMLElement>(`[data-filter-list="${CSS.escape(group)}"]`);
      if (!list) return;

      const showAll = value.startsWith('All');
      const items = list.querySelectorAll<HTMLElement>('[data-filter-item]');
      for (const item of items) {
        item.hidden = !showAll && item.dataset.filterItem !== value;
      }
    });
  }
}

function renderRoute(pathname: string, pushState = false): void {
  if (!appRoot) return;

  const cleanPath = normalizePathname(pathname);
  const matched = matchRoute(cleanPath);
  const resolved = matched
    ? {
        path: matched.path,
        title: matched.title,
        description: matched.description,
        noindex: matched.noindex,
        html: matched.render(),
      }
    : {
        path: cleanPath,
        ...renderFallbackNotFound(),
        noindex: true,
      };

  if (pushState && window.location.pathname !== resolved.path) {
    window.history.pushState({}, '', resolved.path);
  }

  updateDocumentHead({
    title: resolved.title,
    description: resolved.description,
    path: resolved.path,
    noindex: resolved.noindex,
  });

  appRoot.innerHTML = `
    ${renderHeader(resolved.path)}
    <main id="main-content" tabindex="-1">
      ${resolved.html}
    </main>
    ${renderFooter()}
  `;

  bindHeaderInteractions(appRoot);
  bindFilterBars(appRoot);
  bindInquiryForms(appRoot, (target) => navigate(target));
  bindLightbox(appRoot, GALLERY_PHOTOS);
  initMediaAccessibility(appRoot);
}

function navigate(targetPath: string): void {
  renderRoute(targetPath, true);
  window.scrollTo({ top: 0, behavior: 'auto' });
}

document.addEventListener('click', (event) => {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  ) {
    return;
  }

  const target = event.target as Element | null;
  const anchor = target?.closest<HTMLAnchorElement>('a[href]');
  if (!anchor) return;
  if (anchor.target && anchor.target !== '_self') return;
  if (anchor.hasAttribute('download')) return;

  const href = anchor.getAttribute('href');
  if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) {
    return;
  }

  const url = new URL(anchor.href, window.location.origin);
  if (url.origin !== window.location.origin) return;
  if (/\.(?:mp4|webm|jpg|jpeg|png|webp|svg|gif|pdf)$/i.test(url.pathname)) return;

  event.preventDefault();
  navigate(`${url.pathname}${url.search}${url.hash}`);
});

window.addEventListener('popstate', () => {
  renderRoute(window.location.pathname, false);
});

renderRoute(window.location.pathname, false);
