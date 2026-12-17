import { DEFAULT_META_DESCRIPTION, SITE_NAME } from './config/site.ts';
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
import { STATIC_ROUTE_META, type RouteMeta, type StaticRoutePath } from './routeMeta.ts';

export interface RouteDefinition extends RouteMeta {
  readonly render: () => string;
}

const STATIC_RENDERERS: Record<StaticRoutePath, () => string> = {
  '/': renderHomePage,
  '/about-us/': renderAboutUsPage,
  '/about-chaf/': renderAboutChafPage,
  '/goodwill-ambassador/': renderGoodwillAmbassadorPage,
  '/board-members/': renderBoardMembersPage,
  '/team-members/': renderTeamMembersPage,
  '/advisor/': renderAdvisorPage,
  '/our-centers/': renderOurCentersPage,
  '/projects/': renderProjectsHubPage,
  '/activities/': renderActivitiesPage,
  '/cleft-projects/': renderCleftProjectsPage,
  '/at-a-glance-achievements/': renderAchievementsPage,
  '/success-stories/': renderSuccessStoriesPage,
  '/news-and-events/': renderNewsIndexPage,
  '/get-involved/': renderGetInvolvedHubPage,
  '/donate/': renderDonatePage,
  '/fundraise/': renderFundraisePage,
  '/volunteer-or-intern/': renderVolunteerPage,
  '/membership/': renderMembershipPage,
  '/membership-application/': renderMembershipPage,
  '/job-opportunity/': renderJobOpportunityPage,
  '/gallery-2/': renderGalleryHubPage,
  '/gallery/': renderPhotoGalleryPage,
  '/video/': renderVideoGalleryPage,
  '/contact-us/': renderContactPage,
  '/thankyou/': renderThankYouPage,
  '/user-privacy/': renderUserPrivacyPage,
  '/terms-and-conditions/': renderTermsPage,
};

const STATIC_ROUTES: readonly RouteDefinition[] = STATIC_ROUTE_META.map((meta) => ({
  ...meta,
  render: STATIC_RENDERERS[meta.path],
}));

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
