import { resolveWpMedia } from '../config/site.ts';

export interface NewsPost {
  readonly slug: string;
  readonly legacyPath: string;
  readonly title: string;
  readonly dateDisplay: string;
  readonly dateIso: string;
  readonly category: string;
  readonly excerpt: string;
  readonly featuredImageUrl: string;
  readonly images: readonly { readonly url: string; readonly caption: string }[];
  readonly body: readonly string[];
  readonly externalLink?: { readonly label: string; readonly href: string };
}

export const NEWS_POSTS: readonly NewsPost[] = Object.freeze([
  {
    slug: 'chaf-donates-blankets-to-families',
    legacyPath: '/2022/06/04/chaf-donates-blankets-to-families/',
    title: 'CHAF Distributes Winter Blankets to Over 100 Families in Noakhali and Lakshmipur',
    dateDisplay: 'June 4, 2022',
    dateIso: '2022-06-04',
    category: 'Humanitarian Relief',
    excerpt:
      'Partnering with Sandhani of Chittagong Medical College, CHAF delivered warm winter blankets to more than 100 underserved households across Char Hazari, Shantir Hat, and Ramganj.',
    featuredImageUrl: resolveWpMedia(
      '/wp-content/uploads/2022/06/Child-Health-Awareness-Foundation-Donates-Winter-Clothes-1080x675.jpg',
    ),
    images: [
      {
        url: resolveWpMedia(
          '/wp-content/uploads/2022/06/Child-Health-Awareness-Foundation-Donates-Winter-Clothes-1080x675.jpg',
        ),
        caption: 'Volunteers distributing winter blankets to families in Noakhali and Lakshmipur',
      },
    ],
    body: [
      'On February 19, 2022, Child Health Awareness Foundation partnered with the Sandhani chapter of Chittagong Medical College to distribute winter blankets to vulnerable households in Char Hazari, Shantir Hat (Noakhali), and Ramganj (Lakshmipur).',
      'Many coastal and rural families endure harsh winter nights without adequate warmth or shelter. Supported by compassionate donors, CHAF volunteers reached more than 100 families directly with heavy winter blankets.',
      'This outreach reflects CHAF’s broader humanitarian commitment to protecting the health and resilience of mothers, children, and elderly residents beyond the surgical ward.',
    ],
  },
  {
    slug: 'world-defects-day',
    legacyPath: '/2022/06/04/world-defects-day/',
    title: 'CHAF Leads World Birth Defects Day Rally and Clinical Symposium in Dhaka',
    dateDisplay: 'June 4, 2022',
    dateIso: '2022-06-04',
    category: 'Advocacy & Awareness',
    excerpt:
      'Marking World Birth Defects Day alongside APSB, CARe Medical College, and Smile Train, CHAF convened clinicians at Manik Mia Avenue and Bangladesh Shishu Hospital to champion prevention and early surgical care.',
    featuredImageUrl: resolveWpMedia(
      '/wp-content/uploads/2022/06/Child-Health-Awareness-Foundation-Marches-on-World-Birth-Defects-Day-1080x675.jpg',
    ),
    images: [
      {
        url: resolveWpMedia(
          '/wp-content/uploads/2022/06/Child-Health-Awareness-Foundation-Marches-on-World-Birth-Defects-Day-1080x675.jpg',
        ),
        caption: 'World Birth Defects Day awareness march in front of Parliament House, Dhaka',
      },
      {
        url: resolveWpMedia(
          '/wp-content/uploads/2022/06/Dr-Bijoy-Das-Speaking-at-Worlds-Defects-Day-1024x683.jpg',
        ),
        caption:
          'Prof. Dr. Bijoy Krishna Das addressing clinicians at Bangladesh Shishu Hospital Auditorium',
      },
    ],
    body: [
      'Every March 3rd, Child Health Awareness Foundation observes World Birth Defects Day to raise public and clinical awareness around preventable and treatable congenital conditions.',
      'Birth defects account for roughly 3% of births globally and remain one of the leading causes of neonatal mortality. Early education, maternal nutrition, and timely pediatric surgical intervention can prevent disability and save lives.',
      'In partnership with the Association of Pediatric Surgeons of Bangladesh (APSB) and CARe Medical College—and sponsored by Smile Train—CHAF organized an awareness rally along Manik Mia Avenue in front of the National Parliament House.',
      'A clinical discussion followed at the Bangladesh Shishu Hospital Auditorium in Sher-e-Bangla Nagar, presided over by APSB President Prof. Dr. Md. Abdul Aziz, MP, with remarks from CHAF Executive Director Prof. Dr. Bijoy Krishna Das, Smile Train Bangladesh Program Director Mr. A. B. M. Mobasher Hossain, APSB General Secretary Prof. Dr. Mirza Kamrul Zahid, Bangladesh Shishu Hospital Director Prof. Dr. Jahangir Alam, Deputy Director Dr. Probir Kumar Sarkar, and Prof. Dr. Aminur Rashid.',
    ],
  },
  {
    slug: 'golden-jubilee-of-victory-day-2021-and-mujib-year',
    legacyPath: '/2021/12/18/golden-jubilee-of-victory-day-2021-and-mujib-year/',
    title: 'CHAF Commemorates the Golden Jubilee of Victory Day 2021 at Suhrawardy Udyan',
    dateDisplay: 'December 18, 2021',
    dateIso: '2021-12-18',
    category: 'Community & Civic Life',
    excerpt:
      'CHAF staff, clinicians, and community members joined national commemorations at Suhrawardy Udyan honoring Bangladesh’s 50th anniversary of independence.',
    featuredImageUrl: resolveWpMedia(
      '/wp-content/uploads/2021/12/CHAF-children-health-awareness-foundation-golden-jubilee-of-Victory-day-1080x675.jpg',
    ),
    images: [
      {
        url: resolveWpMedia(
          '/wp-content/uploads/2021/12/CHAF-children-health-awareness-foundation-golden-jubilee-of-Victory-day-1080x675.jpg',
        ),
        caption: 'CHAF team participating in Victory Day Golden Jubilee observances',
      },
      {
        url: resolveWpMedia(
          '/wp-content/uploads/2021/12/CHAF-children-health-awareness-foundation-golden-jubilee-of-Victory-day-2.jpg',
        ),
        caption: 'Suhrawardy Udyan Golden Jubilee gathering in Dhaka',
      },
    ],
    body: [
      'Child Health Awareness Foundation proudly participated in the Golden Jubilee of Victory Day 2021 and Mujib Year observances at historic Suhrawardy Udyan in Dhaka.',
      'Fifty years after Bangladesh achieved independence on December 16, 1971, CHAF honored the sacrifices of the Liberation War and renewed its pledge to serve the nation’s mothers and children with compassion and equity.',
    ],
  },
  {
    slug: 'chaf-dontates-pulse-oximeters-and-oxygen-concentrator',
    legacyPath: '/2021/08/11/chaf-dontates-pulse-oximeters-and-oxygen-concentrator/',
    title: 'CHAF Donates Oxygen Concentrators and Pulse Oximeters to Lakshmipur and Noakhali',
    dateDisplay: 'August 11, 2021',
    dateIso: '2021-08-11',
    category: 'COVID-19 Medical Relief',
    excerpt:
      'To strengthen regional respiratory care during COVID-19 surges, CHAF delivered five oxygen concentrators and pulse oximeters to Ramganj Upazila Health Complex and Chatkhil.',
    featuredImageUrl: resolveWpMedia(
      '/wp-content/uploads/2021/08/CHAF-Children-health-awareness-foundatoin-Ram_1-1080x675.jpg',
    ),
    images: [
      {
        url: resolveWpMedia(
          '/wp-content/uploads/2021/08/CHAF-Children-health-awareness-foundatoin-Ram_1-1080x675.jpg',
        ),
        caption:
          'Handover of oxygen concentrators and pulse oximeters to district health officials',
      },
      {
        url: resolveWpMedia(
          '/wp-content/uploads/2021/08/CHAF-children-health-awareness-foundation-Ram-2-1024x771.jpg',
        ),
        caption: 'CHAF team delivering respiratory equipment in Lakshmipur and Noakhali',
      },
    ],
    body: [
      'On May 18, 2021, Child Health Awareness Foundation donated four oxygen concentrators and pulse oximeters to Ramganj Upazila Health Complex in Lakshmipur District, along with an additional oxygen concentrator and pulse oximeter to Chatkhil in Noakhali District.',
      'Throughout the COVID-19 pandemic, rural upazila hospitals faced acute shortages of bedside oxygen equipment. By equipping frontline clinicians outside Dhaka, CHAF helped safeguard critical respiratory care closer to home.',
      'CHAF extends sincere gratitude to Mr. Shahidullah and Mr. Shahab Uddin (Turkey), each of whom generously sponsored an oxygen concentrator for this relief effort.',
    ],
  },
  {
    slug: 'observation-of-national-mourning-day-2020',
    legacyPath: '/2020/08/16/observation-of-national-mourning-day-2020/',
    title: 'Observation of National Mourning Day 2020',
    dateDisplay: 'August 16, 2020',
    dateIso: '2020-08-16',
    category: 'Community & Civic Life',
    excerpt:
      'CHAF observed National Mourning Day on August 15, 2020 in solemn remembrance of Bangabandhu Sheikh Mujibur Rahman and his family.',
    featuredImageUrl: resolveWpMedia('/wp-content/uploads/2020/08/Father-of-nation-1080x675.jpg'),
    images: [
      {
        url: resolveWpMedia('/wp-content/uploads/2020/08/Father-of-nation-1080x675.jpg'),
        caption: 'CHAF National Mourning Day remembrance banner',
      },
    ],
    body: [
      'On August 15, 2020, Child Health Awareness Foundation observed National Mourning Day in solemn remembrance of the Father of the Nation, Bangabandhu Sheikh Mujibur Rahman, and his family members lost on August 15, 1975.',
      'CHAF’s team offered condolences and paid tribute to their enduring place in Bangladesh’s history.',
    ],
  },
  {
    slug: 'chaf-to-establish-central-oxygen-line-with-supplies',
    legacyPath: '/2020/08/12/chaf-to-establish-central-oxygen-line-with-supplies/',
    title: 'CHAF Partners with Projotne Canvas to Build Central Oxygen Line in Khulna',
    dateDisplay: 'August 12, 2020',
    dateIso: '2020-08-12',
    category: 'COVID-19 Medical Relief',
    excerpt:
      'Working alongside Projotne Canvas (BUET 2006 Batch), CHAF supplied central oxygen infrastructure, flow meters, and cylinders to Khulna Diabetic Hospital and Khulna Medical College.',
    featuredImageUrl: resolveWpMedia(
      '/wp-content/uploads/2020/08/CHAF-children-health-awareness-foundation-Khulna-donation-1024x675.jpg',
    ),
    images: [
      {
        url: resolveWpMedia(
          '/wp-content/uploads/2020/08/CHAF-children-health-awareness-foundation-Khulna-donation-1024x675.jpg',
        ),
        caption: 'Oxygen flow meters and cylinder supplies prepared for Khulna hospitals',
      },
    ],
    body: [
      'Child Health Awareness Foundation partnered with Projotne Canvas (2006 Batch of BUET) to establish a central oxygen pipeline at Khulna Diabetic Hospital—a 100-bed dedicated COVID-19 facility—while supplying oxygen flow meters and cylinders to Khulna Medical College.',
      'Expanding piped medical oxygen capacity allowed regional clinical teams to manage severe respiratory patients safely and continuously without relying solely on manual cylinder swaps.',
    ],
  },
  {
    slug: 'child-health-awareness-foundation-chaf-distributed-67-oxygen-concentrator-to-central-military-hospital-cmh-of-dhaka',
    legacyPath:
      '/2020/06/26/child-health-awareness-foundation-chaf-distributed-67-oxygen-concentrator-to-central-military-hospital-cmh-of-dhaka/',
    title: '67 Oxygen Concentrators Distributed Across Dhaka and Chattogram Hospitals',
    dateDisplay: 'June 26, 2020',
    dateIso: '2020-06-26',
    category: 'COVID-19 Medical Relief',
    excerpt:
      'In collaboration with BMANA New York Chapter and BINA, CHAF delivered 67 oxygen concentrators to CMH Dhaka, Chittagong Medical College, and Chittagong General Hospital.',
    featuredImageUrl: resolveWpMedia('/wp-content/uploads/2020/06/CMH-1080x675.jpg'),
    images: [
      {
        url: resolveWpMedia('/wp-content/uploads/2020/06/CMH-1080x675.jpg'),
        caption:
          'Distribution of 67 oxygen concentrators to Central Military Hospital (CMH) Dhaka and partner Chattogram hospitals',
      },
    ],
    body: [
      'In joint collaboration with the Bangladesh Medical Association of North America (BMANA) New York Chapter, the Bangladesh Institute of North America (BINA), and Bangladeshi-American physicians, CHAF distributed 67 oxygen concentrators to Central Military Hospital (CMH) Dhaka, Chittagong Medical College Hospital, and Chittagong General Hospital.',
      'This diaspora-supported medical airlift delivered vital bedside oxygen capacity directly to three major tertiary COVID-19 treatment centers during the peak of the 2020 pandemic wave.',
    ],
  },
  {
    slug: 'world-birth-defects-day-2020',
    legacyPath: '/2020/06/08/world-birth-defects-day-2020/',
    title: 'World Birth Defects Day 2020 Policy Dialogue at NGO Affairs Bureau',
    dateDisplay: 'June 8, 2020',
    dateIso: '2020-06-08',
    category: 'Advocacy & Awareness',
    excerpt:
      'CHAF convened government leaders, NGOs, and pediatric surgeons at Agargaon, Dhaka under the theme “Many Birth Defects, One Voice: Awareness” to advance SDG Goal 3.',
    featuredImageUrl: resolveWpMedia('/wp-content/uploads/2020/06/DSC_9003-1080x675.jpg'),
    images: [
      {
        url: resolveWpMedia('/wp-content/uploads/2020/06/DSC_9003-1080x675.jpg'),
        caption: 'Keynote and panel dialogue at the NGO Affairs Bureau, Agargaon, Dhaka',
      },
    ],
    body: [
      'On March 3, 2020, Child Health Awareness Foundation collaborated with the NGO Affairs Bureau in Agargaon, Dhaka to host a national observance of World Birth Defects Day under the theme “Many Birth Defects, One Voice: Awareness.”',
      'Presided over by Director General KM Abdus Salam with Chief Guest Prof. Dr. Md. Abdul Aziz, MP, the forum featured keynote remarks from CHAF Executive Director Prof. Dr. Bijoy Krishna Das alongside Additional Secretary Dr. Md. Helal Uddin, Deputy Secretary Abdullah Al-Khayrun, CSID Executive Director Khandaker Jahurul Alam, and Dr. Manzur Kadir Ahmed of Gonoshasthaya Kendra.',
      'Prof. Dr. Bijoy Krishna Das highlighted WHO estimates that roughly 3% of newborns are affected by major congenital anomalies each year—driven by factors ranging from folic acid and nutritional deficiencies to environmental hazards and hereditary risks—and emphasized that many conditions can be completely corrected when treated within the first year of life.',
      'Speakers underscored the urgency of incorporating birth defects into national birth registries, expanding public surveys, and coordinating multi-sector partnerships in support of Sustainable Development Goal 3.',
    ],
  },
  {
    slug: 'tribute-to-guru-ravi-shanker-by-gaurav-mazumdar',
    legacyPath: '/2020/04/08/tribute-to-guru-ravi-shanker-by-gaurav-mazumdar/',
    title:
      'Goodwill Ambassador Pandit Gaurav Mazumdar Pays Birth Centenary Tribute to Guru Ravi Shankar',
    dateDisplay: 'April 8, 2020',
    dateIso: '2020-04-08',
    category: 'Goodwill & Culture',
    excerpt:
      'On April 7, 2020, CHAF Goodwill Ambassador Pandit Gaurav Mazumdar shared a musical homage marking the birth centenary of Bharat Ratna Pandit Ravi Shankar.',
    featuredImageUrl: resolveWpMedia('/wp-content/uploads/2020/04/4-7-Gaurov.jpg'),
    images: [
      {
        url: resolveWpMedia('/wp-content/uploads/2020/04/4-7-Gaurov.jpg'),
        caption: 'Pandit Gaurav Mazumdar performing a centenary tribute to Pandit Ravi Shankar',
      },
    ],
    body: [
      'On April 7, 2020—the birth centenary of legendary sitar maestro and composer Bharat Ratna Pandit Ravi Shankar—CHAF Goodwill Ambassador Pandit Gaurav Mazumdar offered a heartfelt musical tribute honoring his guru’s enduring legacy.',
      'Through music and humanitarian advocacy, Pandit Mazumdar continues to raise global awareness for CHAF’s mission of restoring smiles and dignity to children across Bangladesh.',
    ],
  },
]);
