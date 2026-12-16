import { resolveWpMedia } from '../config/site.ts';

export interface GalleryPhoto {
  readonly url: string;
  readonly caption: string;
  readonly category: 'Cleft Care & Families' | 'Medical Camps & Relief' | 'Events & Advocacy';
}

export interface VideoFeature {
  readonly title: string;
  readonly source: string;
  readonly description: string;
  readonly videoUrl: string;
}

export const GALLERY_HUB_CARDS = Object.freeze([
  {
    title: 'Photo Gallery',
    description:
      'Explore 69 documented photographs from CHAF cleft surgeries, Smile Train rallies, Rohingya medical camps, and community health outreach.',
    href: '/gallery/',
    ctaLabel: 'Browse 69 Photos',
    imageUrl: resolveWpMedia('/wp-content/uploads/2020/04/CHAF-Helping-Mother-and-Children-2.jpg'),
  },
  {
    title: 'Broadcast & Video Archive',
    description:
      'Watch national television features on MyTV and BTV highlighting CHAF’s cleft lip and palate care across Bangladesh.',
    href: '/video/',
    ctaLabel: 'Watch Videos',
    imageUrl: resolveWpMedia('/wp-content/uploads/2020/07/Video-Thumbnail.jpg'),
  },
]);

export const BROADCAST_VIDEOS: readonly VideoFeature[] = Object.freeze([
  {
    title: 'MyTV Television Feature on CHAF Cleft & Maternal Programs',
    source: 'MyTV Bangladesh',
    description:
      'Broadcast coverage spotlighting free surgical intervention, family outreach, and community impact.',
    videoUrl: resolveWpMedia('/wp-content/uploads/2020/04/MyTv.mp4'),
  },
  {
    title: 'Bangladesh Television (BTV) Special Report',
    source: 'BTV National Broadcast',
    description:
      'National public television feature examining CHAF’s Smile Train partnership and medical team.',
    videoUrl: resolveWpMedia('/wp-content/uploads/2020/04/Btv.mp4'),
  },
]);

const RAW_GALLERY_PATHS: readonly string[] = [
  '/wp-content/uploads/2020/06/image010.jpg',
  '/wp-content/uploads/2020/06/image003.jpg',
  '/wp-content/uploads/2020/06/image004.jpg',
  '/wp-content/uploads/2020/04/CHAF-Cleft-Lip-Child-2.jpg',
  '/wp-content/uploads/2020/04/CHAF-Cleft-Lip-Child.jpg',
  '/wp-content/uploads/2020/04/CHAF-Cleft-Lip-Child-3.jpg',
  '/wp-content/uploads/2020/04/CHAF-Helping-Children.jpg',
  '/wp-content/uploads/2020/04/CHAF-Helping-Cleft-Kids.jpg',
  '/wp-content/uploads/2020/04/CHAF-Dr-Bijoy-Das-holding-babies-1.jpg',
  '/wp-content/uploads/2020/04/CHAF-Cleft-Lip-Baby.jpg',
  '/wp-content/uploads/2020/04/CHAF-Cleft-Lip-Baby-3.jpg',
  '/wp-content/uploads/2020/04/CHAF-Cleft-Lip-Baby-2.jpg',
  '/wp-content/uploads/2020/04/CHAF-Blanket-distribution-in-winter_.jpg',
  '/wp-content/uploads/2020/04/CHAF-Blanket-distribution-in-winter-2.jpg',
  '/wp-content/uploads/2020/04/CHAF-Campaign-1.jpg',
  '/wp-content/uploads/2020/04/CHAF-Celebration-of-Achieving-Smiles-on-3000-Cleft-Patients-2.jpg',
  '/wp-content/uploads/2020/04/CHAF-Celebration-of-Achieving-Smiles-on-3000-Cleft-Patients-1.jpg',
  '/wp-content/uploads/2020/04/CHAF-Smile-Train-CARe-Medical-College-Hospital-Cleft-Project.jpg',
  '/wp-content/uploads/2020/04/CHAF-Smile-Train-CARe-Medical-College-Hospital-Cleft-Project-2.jpg',
  '/wp-content/uploads/2020/04/CHAF-Celebration-of-Achieving-Smiles-on-3000-Cleft-Patients-3.jpg',
  '/wp-content/uploads/2020/04/CHAF-Smile-Train-CARe-Medical-College-Hospital-Cleft-Project-3.jpg',
  '/wp-content/uploads/2020/04/CHAF-Smile-Train-CARe-Medical-College-Hospital-Cleft-Project-5.jpg',
  '/wp-content/uploads/2020/04/CHAF-Smile-Train-CARe-Medical-College-Hospital-Cleft-Project-6.jpg',
  '/wp-content/uploads/2020/04/CHAF-Smile-Train-CARe-Medical-College-Hospital-Cleft-Project-4.jpg',
  '/wp-content/uploads/2020/04/CHAF-Light-of-hope-Ceremony.jpg',
  '/wp-content/uploads/2020/04/CHAF-Members.jpg',
  '/wp-content/uploads/2020/04/CHAF-CIRDAP.jpg',
  '/wp-content/uploads/2020/04/CHAF-CIRDAP-2.jpg',
  '/wp-content/uploads/2020/04/CHAF-Treatment-Center-For-The-Rohingya.jpg',
  '/wp-content/uploads/2020/04/CHAF-Smiletrain-Rally-2.jpg',
  '/wp-content/uploads/2020/04/CHAF-Smiletrain-Rally-3.jpg',
  '/wp-content/uploads/2020/04/CHAF-Smiletrain-Rally-4.jpg',
  '/wp-content/uploads/2020/04/CHAF-Health-On-Wheels-USA.jpg',
  '/wp-content/uploads/2020/04/CHAF-Conference.jpg',
  '/wp-content/uploads/2020/04/CHAF-Conference-2.jpg',
  '/wp-content/uploads/2020/04/CHAF-Group-Photo.jpg',
  '/wp-content/uploads/2020/04/CHAF-Giving-Child-Free-Backpack.jpg',
  '/wp-content/uploads/2020/04/CHAF-Workers-Health-Checkups.jpg',
  '/wp-content/uploads/2020/04/CHAF-Mother-Children-Health-Checkups.jpg',
  '/wp-content/uploads/2020/04/CHAF-Mother-Children-Health-Checkups-2.jpg',
  '/wp-content/uploads/2020/04/CHAF-Grand-Opening.jpg',
  '/wp-content/uploads/2020/04/CHAF-Group-Photo-2.jpg',
  '/wp-content/uploads/2020/04/CHAF-Celebration-of-Mother-Language-days.jpg',
  '/wp-content/uploads/2020/04/CHAF-Free-Info-Materials-to-Mother.jpg',
  '/wp-content/uploads/2020/04/CHAF-Free-Info-Materials-to-Mother-2.jpg',
  '/wp-content/uploads/2020/04/CHAF-Surgery.jpg',
  '/wp-content/uploads/2020/04/CHAF-Mother-Children-Heatlh-Seminar.jpg',
  '/wp-content/uploads/2020/04/CHAF-Group.jpg',
  '/wp-content/uploads/2020/04/CHAF-Seminar-and-publication-of-Books-on-vascular-anomaly-and-birth-defects.jpg',
  '/wp-content/uploads/2020/04/CHAF-Dr-Bijoy-Das-Helping-Mothers.jpg',
  '/wp-content/uploads/2020/04/CHAF-Health-On-Wheels.jpg',
  '/wp-content/uploads/2020/04/CHAF-Mother-Children-Heatlh-Seminar-2.jpg',
  '/wp-content/uploads/2020/04/CHAF-Child-Health-Awareness-Foundation.jpg',
  '/wp-content/uploads/2020/04/CHAF-Food-distribution-to-Flood-Victims.jpg',
  '/wp-content/uploads/2020/04/CHAF-Helping-Families.jpg',
  '/wp-content/uploads/2020/04/CHAF-Helping-Families-2.jpg',
  '/wp-content/uploads/2020/04/CHAF-Mother-Children-Heatlh-Seminar-3.jpg',
  '/wp-content/uploads/2020/04/CHAF-Health-Checkup.jpg',
  '/wp-content/uploads/2020/04/CHAF-Team.jpg',
  '/wp-content/uploads/2020/04/CHAF-Stars-Conference.jpg',
  '/wp-content/uploads/2020/04/CHAF-Medical-checkup-and-treatment-of-workers.jpg',
  '/wp-content/uploads/2020/04/CHAF-helping-mother-and-children.jpg',
  '/wp-content/uploads/2020/04/CHAF-Nutritional-Support.jpg',
  '/wp-content/uploads/2020/04/CHAF-Treatment-For-Myanmer-Nationals.jpg',
  '/wp-content/uploads/2020/04/CHAF-Treatment-For-Myanmer-Nationals-2.jpg',
  '/wp-content/uploads/2020/04/CHAF-Treatment-For-Myanmer-Nationals-3.jpg',
  '/wp-content/uploads/2020/04/CHAF-HAEFA.jpg',
  '/wp-content/uploads/2020/04/CHAF-Medical-Screening.jpg',
  '/wp-content/uploads/2020/04/CHAF-Medical-Screening-2.jpg',
  '/wp-content/uploads/2020/04/CHAF-Helping-Mother-and-Children-3.jpg',
  '/wp-content/uploads/2020/04/CHAF-Plastic-Surgery-Camp.jpg',
  '/wp-content/uploads/2020/04/CHAF-Helping-Families-3.jpg',
  '/wp-content/uploads/2020/04/CHAF-Helping-Families-4.jpg',
  '/wp-content/uploads/2020/04/CHAF-Helping-Families-5.jpg',
  '/wp-content/uploads/2020/04/CHAF-Health-Awareness-Seminar.jpg',
];

function deriveCaptionAndCategory(path: string, index: number): Omit<GalleryPhoto, 'url'> {
  const filename = path.split('/').pop() ?? `photo-${index + 1}`;
  const clean = filename
    .replace(/\.(jpg|jpeg|png|webp)$/i, '')
    .replace(/^CHAF-/i, '')
    .replace(/[_-]+/g, ' ')
    .replace(/\bHeatlh\b/gi, 'Health')
    .replace(/\bMyanmer\b/gi, 'Myanmar')
    .replace(/\bSmiletrain\b/gi, 'Smile Train')
    .trim();

  const lower = clean.toLowerCase();
  let category: GalleryPhoto['category'] = 'Cleft Care & Families';
  if (
    lower.includes('rally') ||
    lower.includes('conference') ||
    lower.includes('seminar') ||
    lower.includes('ceremony') ||
    lower.includes('celebration') ||
    lower.includes('cirdap') ||
    lower.includes('language') ||
    lower.includes('opening')
  ) {
    category = 'Events & Advocacy';
  } else if (
    lower.includes('blanket') ||
    lower.includes('flood') ||
    lower.includes('worker') ||
    lower.includes('checkup') ||
    lower.includes('screening') ||
    lower.includes('rohingya') ||
    lower.includes('myanmar') ||
    lower.includes('camp') ||
    lower.includes('haefa') ||
    lower.includes('wheels')
  ) {
    category = 'Medical Camps & Relief';
  }

  const caption = /^image\d+$/i.test(clean)
    ? `CHAF community & surgical field archive #${index + 1}`
    : `CHAF — ${clean}`;

  return { caption, category };
}

export const GALLERY_PHOTOS: readonly GalleryPhoto[] = Object.freeze(
  RAW_GALLERY_PATHS.map((path, idx) => {
    const meta = deriveCaptionAndCategory(path, idx);
    return {
      url: resolveWpMedia(path),
      caption: meta.caption,
      category: meta.category,
    };
  }),
);
