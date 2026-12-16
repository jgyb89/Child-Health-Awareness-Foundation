import { DEFAULT_META_DESCRIPTION, DEFAULT_PAGE_TITLE, SITE_NAME } from './config/site.ts';
import { NEWS_POSTS } from './data/news.ts';
import { PATIENT_STORIES } from './data/programs.ts';
import { normalizePathname } from './lib/html.ts';
import {
  renderAboutChafPage,
  renderAboutUsPage,
  renderAdvisorPage,
  renderBoardMembersPage,
  renderGoodwillAmbassadorPage,
  renderOurCentersPage,
  renderTeamMembersPage,
} from './pages/about.ts';
import {
  renderContactPage,
  renderNotFoundPage,
  renderTermsPage,
  renderThankYouPage,
  renderUserPrivacyPage,
} from './pages/contact.ts';
import {
  renderGalleryHubPage,
  renderPhotoGalleryPage,
  renderVideoGalleryPage,
} from './pages/gallery.ts';
import {
  renderDonatePage,
  renderFundraisePage,
  renderGetInvolvedHubPage,
  renderJobOpportunityPage,
  renderMembershipPage,
  renderVolunteerPage,
} from './pages/getInvolved.ts';
import { renderHomePage } from './pages/home.ts';
import { renderNewsDetailPage, renderNewsIndexPage } from './pages/news.ts';
import {
  renderAchievementsPage,
  renderActivitiesPage,
  renderCleftProjectsPage,
  renderPatientStoryDetailPage,
  renderProjectsHubPage,
  renderSuccessStoriesPage,
} from './pages/programs.ts';

export interface RouteDefinition {
  readonly path: string;
  readonly title: string;
  readonly description: string;
  readonly noindex?: boolean;
  readonly render: () => string;
}

const STATIC_ROUTES: readonly RouteDefinition[] = [
  {
    path: '/',
    title: DEFAULT_PAGE_TITLE,
    description: DEFAULT_META_DESCRIPTION,
    render: renderHomePage,
  },
  {
    path: '/about-us/',
    title: `About Us & Leadership | ${SITE_NAME}`,
    description:
      'Meet the Executive Board, surgical specialists, nutritionists, speech therapists, Goodwill Ambassador, and international advisor leading CHAF in Bangladesh.',
    render: renderAboutUsPage,
  },
  {
    path: '/about-chaf/',
    title: `Programmatic Goals & Strategies | ${SITE_NAME}`,
    description:
      'Five strategic programmatic goals guiding CHAF’s free cleft care, speech therapy, maternal nutrition, and community health initiatives.',
    render: renderAboutChafPage,
  },
  {
    path: '/goodwill-ambassador/',
    title: `Goodwill Ambassador — Pandit Gaurav Mazumdar | ${SITE_NAME}`,
    description:
      'Renowned classical sitar maestro Pandit Gaurav Mazumdar serves as Goodwill Ambassador for Child Health Awareness Foundation.',
    render: renderGoodwillAmbassadorPage,
  },
  {
    path: '/board-members/',
    title: `Board Members | ${SITE_NAME}`,
    description: 'Executive Board of Child Health Awareness Foundation in Dhaka, Bangladesh.',
    render: renderBoardMembersPage,
  },
  {
    path: '/team-members/',
    title: `Medical & Rehabilitation Team | ${SITE_NAME}`,
    description:
      'Plastic surgeons, pediatric surgeons, nutritionists, and speech-language therapists delivering multidisciplinary cleft care across Bangladesh.',
    render: renderTeamMembersPage,
  },
  {
    path: '/advisor/',
    title: `International Advisor — Dr. Iftikher Mahmood Minar | ${SITE_NAME}`,
    description:
      'Dr. Iftikher Mahmood Minar, Founder & Chairman of HOPE Foundation, serves as International Advisor to CHAF.',
    render: renderAdvisorPage,
  },
  {
    path: '/our-centers/',
    title: `Our 20 Partner Centers | ${SITE_NAME}`,
    description:
      'Locate CHAF and Smile Train partner hospitals across Dhaka, Chattogram, Khulna, Rajshahi, Rangpur, Barishal, and Cumilla.',
    render: renderOurCentersPage,
  },
  {
    path: '/projects/',
    title: `Programs & Activities | ${SITE_NAME}`,
    description:
      'Explore CHAF’s Smile Train Cleft Project, 19 field milestones, clinical achievements, and patient success stories.',
    render: renderProjectsHubPage,
  },
  {
    path: '/activities/',
    title: `Our Activities & Milestones | ${SITE_NAME}`,
    description:
      '19 documented clinical and humanitarian milestones including 12,000+ cleft surgeries, garment worker clinics, and refugee screenings.',
    render: renderActivitiesPage,
  },
  {
    path: '/cleft-projects/',
    title: `Smile Train Cleft Lip & Palate Project | ${SITE_NAME}`,
    description:
      'Free cleft lip and palate surgery, speech therapy, and infant nutritional counseling across 20 partner centers in Bangladesh.',
    render: renderCleftProjectsPage,
  },
  {
    path: '/at-a-glance-achievements/',
    title: `At a Glance Achievements | ${SITE_NAME}`,
    description:
      'Documented surgical outcomes, garment worker health screenings, vascular anomaly treatment, and national hospital collaborations.',
    render: renderAchievementsPage,
  },
  {
    path: '/success-stories/',
    title: `Patient Success Stories | ${SITE_NAME}`,
    description:
      'Personal stories of children and families transformed by free cleft lip and palate care through CHAF and Smile Train.',
    render: renderSuccessStoriesPage,
  },
  {
    path: '/news-and-events/',
    title: `News & Events | ${SITE_NAME}`,
    description:
      'Field dispatches covering CHAF humanitarian relief, COVID-19 oxygen donations, and World Birth Defects Day forums.',
    render: renderNewsIndexPage,
  },
  {
    path: '/get-involved/',
    title: `Get Involved | ${SITE_NAME}`,
    description:
      'Donate, volunteer as a medical specialist, fundraise, or become a member of Child Health Awareness Foundation.',
    render: renderGetInvolvedHubPage,
  },
  {
    path: '/donate/',
    title: `Donate | ${SITE_NAME}`,
    description:
      'Support free cleft lip and palate surgeries in Bangladesh via direct bank deposit or overseas donor coordination.',
    render: renderDonatePage,
  },
  {
    path: '/fundraise/',
    title: `Fundraise for CHAF | ${SITE_NAME}`,
    description:
      'Start a school, sporting, or community fundraising campaign supporting free healthcare for mothers and children in Bangladesh.',
    render: renderFundraisePage,
  },
  {
    path: '/volunteer-or-intern/',
    title: `Volunteer or Intern | ${SITE_NAME}`,
    description:
      'Clinical volunteering and medical internship opportunities in Dhaka for surgeons, nurses, speech therapists, and nutritionists.',
    render: renderVolunteerPage,
  },
  {
    path: '/membership/',
    title: `Membership | ${SITE_NAME}`,
    description:
      'Learn about General, Life, Patron, and Volunteer membership categories at Child Health Awareness Foundation.',
    render: renderMembershipPage,
  },
  {
    path: '/membership-application/',
    title: `Membership Application | ${SITE_NAME}`,
    description:
      'Apply for General, Life, Patron, or Volunteer membership with Child Health Awareness Foundation.',
    render: renderMembershipPage,
  },
  {
    path: '/job-opportunity/',
    title: `Job Opportunities | ${SITE_NAME}`,
    description:
      'Current employment notices and expressions of interest at Child Health Awareness Foundation.',
    render: renderJobOpportunityPage,
  },
  {
    path: '/gallery-2/',
    title: `Photo & Video Gallery | ${SITE_NAME}`,
    description: 'Browse CHAF photography and television broadcast features.',
    render: renderGalleryHubPage,
  },
  {
    path: '/gallery/',
    title: `Photo Gallery | ${SITE_NAME}`,
    description:
      '69 documented photographs from CHAF cleft surgeries, Smile Train rallies, medical camps, and humanitarian relief.',
    render: renderPhotoGalleryPage,
  },
  {
    path: '/video/',
    title: `Video Gallery | ${SITE_NAME}`,
    description: 'National television broadcasts featuring CHAF on MyTV and BTV.',
    render: renderVideoGalleryPage,
  },
  {
    path: '/contact-us/',
    title: `Contact Us | ${SITE_NAME}`,
    description:
      'Contact Child Health Awareness Foundation in Mohammadpur, Dhaka for patient referrals, donations, and partnerships.',
    render: renderContactPage,
  },
  {
    path: '/thankyou/',
    title: `Thank You | ${SITE_NAME}`,
    description: 'Inquiry confirmation — Child Health Awareness Foundation.',
    noindex: true,
    render: renderThankYouPage,
  },
  {
    path: '/user-privacy/',
    title: `User Privacy | ${SITE_NAME}`,
    description: 'Privacy notice for inquiries submitted to Child Health Awareness Foundation.',
    render: renderUserPrivacyPage,
  },
  {
    path: '/terms-and-conditions/',
    title: `Terms and Conditions | ${SITE_NAME}`,
    description: 'Terms governing use of the Child Health Awareness Foundation website.',
    render: renderTermsPage,
  },
];

const STORY_ROUTES: readonly RouteDefinition[] = PATIENT_STORIES.map((story) => ({
  path: `/${story.slug}/`,
  title: `${story.name} — Success Story | ${SITE_NAME}`,
  description: story.summary,
  render: () => renderPatientStoryDetailPage(story),
}));

const NEWS_CANONICAL_ROUTES: readonly RouteDefinition[] = NEWS_POSTS.map((post) => ({
  path: `/news-and-events/${post.slug}/`,
  title: `${post.title} | ${SITE_NAME}`,
  description: post.excerpt,
  render: () => renderNewsDetailPage(post),
}));

const NEWS_LEGACY_ROUTES: readonly RouteDefinition[] = NEWS_POSTS.map((post) => ({
  path: post.legacyPath,
  title: `${post.title} | ${SITE_NAME}`,
  description: post.excerpt,
  render: () => renderNewsDetailPage(post),
}));

export const ROUTES: readonly RouteDefinition[] = [
  ...STATIC_ROUTES,
  ...STORY_ROUTES,
  ...NEWS_CANONICAL_ROUTES,
  ...NEWS_LEGACY_ROUTES,
];

export function matchRoute(pathname: string): RouteDefinition | null {
  const normalized = normalizePathname(pathname);
  return ROUTES.find((route) => route.path === normalized) ?? null;
}

export function renderFallbackNotFound(): {
  readonly title: string;
  readonly description: string;
  readonly html: string;
} {
  return {
    title: `Page Not Found | ${SITE_NAME}`,
    description: DEFAULT_META_DESCRIPTION,
    html: renderNotFoundPage(),
  };
}
