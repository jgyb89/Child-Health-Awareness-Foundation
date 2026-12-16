import {
  LOGO_COLOR_URL,
  LOGO_WHITE_URL,
  NAV_ITEMS,
  SITE_MOTTO,
  SITE_NAME,
} from '../config/site.ts';
import { escapeHtml } from '../lib/html.ts';

function isPathActive(currentPath: string, targetHref: string): boolean {
  if (targetHref === '/') return currentPath === '/';
  return currentPath === targetHref;
}

function isGroupActive(
  currentPath: string,
  itemHref: string,
  children?: readonly { href: string }[],
): boolean {
  if (isPathActive(currentPath, itemHref)) return true;
  if (!children) return false;
  return children.some((child) => isPathActive(currentPath, child.href));
}

export function renderHeader(currentPath: string): string {
  const isHome = currentPath === '/';
  const headerClass = isHome ? 'site-header site-header--hero' : 'site-header';
  const initialLogo = isHome ? LOGO_WHITE_URL : LOGO_COLOR_URL;

  const navItemsHtml = NAV_ITEMS.map((item, idx) => {
    const hasChildren = Boolean(item.children && item.children.length > 0);
    const submenuId = `nav-submenu-${idx}`;
    const groupActive = isGroupActive(currentPath, item.href, item.children);

    const childrenHtml = item.children
      ? `<ul id="${submenuId}" class="nav-submenu" hidden>
          ${item.children
            .map((child) => {
              const childCurrent = isPathActive(currentPath, child.href)
                ? ' aria-current="page"'
                : '';
              return `<li><a class="nav-sublink" href="${escapeHtml(child.href)}"${childCurrent}>${escapeHtml(child.label)}</a></li>`;
            })
            .join('')}
        </ul>`
      : '';

    return `
      <li class="nav-item" data-nav-item>
        <div class="nav-row">
          <a
            class="nav-link"
            href="${escapeHtml(item.href)}"${groupActive ? ' aria-current="page"' : ''}
          >${escapeHtml(item.label)}</a>
          ${
            hasChildren
              ? `<button
                  class="nav-submenu-btn"
                  type="button"
                  aria-expanded="false"
                  aria-controls="${submenuId}"
                  aria-label="Toggle ${escapeHtml(item.label)} submenu"
                  data-submenu-trigger="${submenuId}"
                >
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                </button>`
              : ''
          }
        </div>
        ${childrenHtml}
      </li>
    `;
  }).join('');

  return `
    <a class="skip-link" href="#main-content">Skip to main content</a>
    <header class="${headerClass}" data-site-header data-hero-header="${isHome ? 'true' : 'false'}">
      <div class="container site-header__inner">
        <a class="site-brand" href="/" aria-label="${escapeHtml(SITE_NAME)} Home">
          <img
            class="site-brand__logo"
            src="${escapeHtml(initialLogo)}"
            data-logo-white="${escapeHtml(LOGO_WHITE_URL)}"
            data-logo-color="${escapeHtml(LOGO_COLOR_URL)}"
            alt="${escapeHtml(SITE_NAME)} logo"
            width="46"
            height="50"
          />
          <span class="site-brand__text">
            <span class="site-brand__name">${escapeHtml(SITE_NAME)}</span>
            <span class="site-brand__motto">${escapeHtml(SITE_MOTTO)}</span>
          </span>
        </a>

        <nav class="site-nav" aria-label="Primary">
          <button
            class="menu-toggle"
            type="button"
            aria-expanded="false"
            aria-controls="primary-nav-panel"
            data-mobile-menu-toggle
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
            </svg>
            <span>Menu</span>
          </button>

          <div id="primary-nav-panel" class="nav-panel" data-nav-panel>
            <ul class="nav-list">
              ${navItemsHtml}
            </ul>
            <div class="nav-cta-wrap">
              <a class="btn btn--primary btn--sm" href="/donate/">Donate</a>
            </div>
          </div>
        </nav>
      </div>
    </header>
  `;
}

export function bindHeaderInteractions(root: ParentNode): void {
  const header = root.querySelector<HTMLElement>('[data-site-header]');
  if (!header) return;

  const isHeroHeader = header.dataset.heroHeader === 'true';
  const logoImg = header.querySelector<HTMLImageElement>('.site-brand__logo');

  const syncHeroScroll = (): void => {
    if (!isHeroHeader) return;
    const scrollOffset = Math.max(
      window.scrollY || 0,
      document.documentElement.scrollTop || 0,
      document.body.scrollTop || 0,
    );
    const scrolled = scrollOffset > 40;
    header.classList.toggle('is-scrolled', scrolled);
    if (logoImg) {
      logoImg.src = scrolled
        ? (logoImg.dataset.logoColor ?? logoImg.src)
        : (logoImg.dataset.logoWhite ?? logoImg.src);
    }
  };

  syncHeroScroll();
  window.addEventListener('scroll', syncHeroScroll, { passive: true });
  document.addEventListener('scroll', syncHeroScroll, { passive: true, capture: true });

  const mobileToggle = header.querySelector<HTMLButtonElement>('[data-mobile-menu-toggle]');
  const navPanel = header.querySelector<HTMLDivElement>('[data-nav-panel]');

  if (mobileToggle && navPanel) {
    mobileToggle.addEventListener('click', () => {
      const nextOpen = mobileToggle.getAttribute('aria-expanded') !== 'true';
      mobileToggle.setAttribute('aria-expanded', String(nextOpen));
      navPanel.classList.toggle('is-open', nextOpen);
    });
  }

  const closeAllSubmenus = (exceptId?: string): void => {
    const triggers = header.querySelectorAll<HTMLButtonElement>('[data-submenu-trigger]');
    for (const trigger of triggers) {
      const id = trigger.dataset.submenuTrigger;
      if (!id || id === exceptId) continue;
      const list = header.querySelector<HTMLElement>(`#${CSS.escape(id)}`);
      trigger.setAttribute('aria-expanded', 'false');
      if (list) list.hidden = true;
    }
  };

  const isDesktopHover = (): boolean =>
    window.matchMedia('(min-width: 1080px) and (hover: hover)').matches;

  const navItems = header.querySelectorAll<HTMLLIElement>('[data-nav-item]');
  for (const item of navItems) {
    const trigger = item.querySelector<HTMLButtonElement>('[data-submenu-trigger]');
    if (!trigger) continue;
    const targetId = trigger.dataset.submenuTrigger ?? '';
    const submenu = header.querySelector<HTMLElement>(`#${CSS.escape(targetId)}`);
    if (!submenu) continue;

    trigger.addEventListener('click', () => {
      const isOpen = trigger.getAttribute('aria-expanded') === 'true';
      closeAllSubmenus(isOpen ? undefined : targetId);
      trigger.setAttribute('aria-expanded', String(!isOpen));
      submenu.hidden = isOpen;
    });

    item.addEventListener('pointerenter', (event) => {
      if (event.pointerType === 'touch' || !isDesktopHover()) return;
      closeAllSubmenus(targetId);
      trigger.setAttribute('aria-expanded', 'true');
      submenu.hidden = false;
    });

    item.addEventListener('pointerleave', (event) => {
      if (event.pointerType === 'touch' || !isDesktopHover()) return;
      trigger.setAttribute('aria-expanded', 'false');
      submenu.hidden = true;
    });

    item.addEventListener('focusout', (event) => {
      const related = event.relatedTarget as Node | null;
      if (!related || !item.contains(related)) {
        trigger.setAttribute('aria-expanded', 'false');
        submenu.hidden = true;
      }
    });

    item.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        trigger.setAttribute('aria-expanded', 'false');
        submenu.hidden = true;
        trigger.focus();
      }
    });
  }

  document.addEventListener('click', (event) => {
    const target = event.target as Node | null;
    if (target && !header.contains(target)) {
      closeAllSubmenus();
      if (mobileToggle && navPanel) {
        mobileToggle.setAttribute('aria-expanded', 'false');
        navPanel.classList.remove('is-open');
      }
    }
  });
}
