export interface ContactInfo {
  readonly phoneDisplay: string;
  readonly phoneHref: string;
  readonly email: string;
  readonly supportEmail: string;
  readonly streetAddress: string;
  readonly city: string;
  readonly postalCode: string;
  readonly country: string;
  readonly hours: string;
}

export interface BankDonationInfo {
  readonly accountName: string;
  readonly bankName: string;
  readonly branch: string;
  readonly accountNumber: string;
  readonly overseasNote: string;
}

export interface NavChildLink {
  readonly label: string;
  readonly href: string;
}

export interface NavItem {
  readonly label: string;
  readonly href: string;
  readonly children?: readonly NavChildLink[];
}

export const SITE_NAME = 'Child Health Awareness Foundation';
export const SITE_SHORT_NAME = 'CHAF';
export const SITE_MOTTO = 'Healthy Mothers, Healthy Children, Healthy Nation';
export const SITE_URL = (import.meta.env?.PUBLIC_SITE_URL || 'https://bd-chaf.com').replace(
  /\/$/,
  '',
);

export const DEFAULT_PAGE_TITLE = `${SITE_NAME} | Free Cleft Lip & Palate Care in Bangladesh`;
export const DEFAULT_META_DESCRIPTION =
  'Child Health Awareness Foundation (CHAF) is a Dhaka-based nonprofit delivering free cleft lip and palate surgery, speech therapy, nutritional counseling, and maternal-child healthcare across Bangladesh.';

export function resolveWpMedia(path: string): string {
  if (/^https?:\/\//i.test(path)) {
    return path;
  }
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  if (normalizedPath.startsWith('/wp-content/uploads/')) {
    return `/images/${normalizedPath.slice('/wp-content/uploads/'.length)}`;
  }
  if (normalizedPath.startsWith('/images/')) {
    return normalizedPath;
  }
  const origin = (import.meta.env?.PUBLIC_WORDPRESS_MEDIA_ORIGIN || '').replace(/\/$/, '');
  return origin ? `${origin}${normalizedPath}` : normalizedPath;
}

export const LOGO_WHITE_URL = resolveWpMedia(
  '/wp-content/uploads/2025/12/child-health-awareness-foundation-logo-white.svg',
);
export const LOGO_COLOR_URL = resolveWpMedia(
  '/wp-content/uploads/2025/12/child-health-awareness-foundation-logo.svg',
);
export const FAVICON_32_URL = resolveWpMedia(
  '/wp-content/uploads/2019/12/cropped-CHAF-favicon-32x32.png',
);
export const FAVICON_192_URL = resolveWpMedia(
  '/wp-content/uploads/2019/12/cropped-CHAF-favicon-192x192.png',
);
export const APPLE_TOUCH_ICON_URL = resolveWpMedia(
  '/wp-content/uploads/2019/12/cropped-CHAF-favicon-180x180.png',
);

export const CONTACT_INFO: ContactInfo = Object.freeze({
  phoneDisplay: '+880 1634-111100',
  phoneHref: 'tel:+8801634111100',
  email: 'chafbd13@gmail.com',
  supportEmail: 'support@bd-chaf.com',
  streetAddress: '4/9 Humayun Road (Ground Floor), Mohammadpur',
  city: 'Dhaka',
  postalCode: '1207',
  country: 'Bangladesh',
  hours: 'Sunday – Thursday, 9:00 AM – 5:00 PM BST',
});

export const BANK_DONATION_INFO: BankDonationInfo = Object.freeze({
  accountName: 'Child Health Awareness Foundation',
  bankName: 'United Commercial Bank Ltd.',
  branch: 'Dhanmondi Branch, Road 27, Dhanmondi, Dhaka-1205, Bangladesh',
  accountNumber: '0841201000000102',
  overseasNote:
    'For international transfers or overseas donor coordination, please submit the donor inquiry form below or contact our Dhaka office prior to initiating a wire.',
});

export const NAV_ITEMS: readonly NavItem[] = Object.freeze([
  {
    label: 'About Us',
    href: '/about-us/',
    children: [
      { label: 'About CHAF & Goals', href: '/about-chaf/' },
      { label: 'Goodwill Ambassador', href: '/goodwill-ambassador/' },
      { label: 'Board Members', href: '/board-members/' },
      { label: 'Medical Team', href: '/team-members/' },
      { label: 'Advisor', href: '/advisor/' },
      { label: 'Our Centers', href: '/our-centers/' },
    ],
  },
  {
    label: 'Activities',
    href: '/projects/',
    children: [
      { label: 'Our Activities', href: '/activities/' },
      { label: 'Smile Train Cleft Project', href: '/cleft-projects/' },
      { label: 'At a Glance Achievements', href: '/at-a-glance-achievements/' },
      { label: 'Success Stories', href: '/success-stories/' },
    ],
  },
  {
    label: 'News & Events',
    href: '/news-and-events/',
  },
  {
    label: 'Get Involved',
    href: '/get-involved/',
    children: [
      { label: 'Donate', href: '/donate/' },
      { label: 'Volunteer or Intern', href: '/volunteer-or-intern/' },
      { label: 'Fundraise', href: '/fundraise/' },
      { label: 'Membership', href: '/membership/' },
      { label: 'Job Opportunity', href: '/job-opportunity/' },
    ],
  },
  {
    label: 'Gallery',
    href: '/gallery-2/',
    children: [
      { label: 'Photo Gallery', href: '/gallery/' },
      { label: 'Video Gallery', href: '/video/' },
    ],
  },
  {
    label: 'Contact',
    href: '/contact-us/',
  },
]);
