export interface ContactInfo {
  readonly phoneDisplay: string;
  readonly phoneHref: string;
  readonly email: string;
  readonly streetAddress: string;
  readonly city: string;
  readonly state: string;
  readonly postalCode: string;
  readonly country: string;
}

export interface NavLink {
  readonly label: string;
  readonly href: string;
}

export interface SiteConfig {
  readonly siteName: string;
  readonly siteUrl: string;
  readonly defaultPageTitle: string;
  readonly defaultMetaDescription: string;
  readonly contactInfo: ContactInfo;
  readonly navLinks: readonly NavLink[];
}

export const SITE_NAME = 'Child Health Awareness Foundation';
export const SITE_URL = import.meta.env.PUBLIC_SITE_URL || 'https://bd-chaf.com';

export const DEFAULT_PAGE_TITLE = `${SITE_NAME}`;
export const DEFAULT_META_DESCRIPTION =
  'Child Health Awareness Foundation — promoting children’s health, education, and community support.';

export const CONTACT_INFO: ContactInfo = Object.freeze({
  phoneDisplay: '',
  phoneHref: '',
  email: '',
  streetAddress: '',
  city: '',
  state: '',
  postalCode: '',
  country: 'US',
});

export const NAV_LINKS: readonly NavLink[] = Object.freeze([
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/contact/' },
]);

export const SITE_CONFIG: SiteConfig = Object.freeze({
  siteName: SITE_NAME,
  siteUrl: SITE_URL,
  defaultPageTitle: DEFAULT_PAGE_TITLE,
  defaultMetaDescription: DEFAULT_META_DESCRIPTION,
  contactInfo: CONTACT_INFO,
  navLinks: NAV_LINKS,
});
