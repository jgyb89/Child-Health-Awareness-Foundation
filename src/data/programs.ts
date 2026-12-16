import { resolveWpMedia } from '../config/site.ts';

export interface ImpactMetric {
  readonly value: string;
  readonly label: string;
  readonly detail: string;
}

export interface CoreValue {
  readonly title: string;
  readonly summary: string;
}

export interface CareStep {
  readonly step: string;
  readonly title: string;
  readonly description: string;
}

export interface ProgramGoal {
  readonly number: string;
  readonly title: string;
  readonly strategies: readonly string[];
}

export type ActivityCategory =
  | 'Surgical Care'
  | 'Community & Occupational Health'
  | 'Humanitarian Relief'
  | 'Rehabilitation & Research'
  | 'Advocacy & Education';

export interface ActivityMilestone {
  readonly id: number;
  readonly title: string;
  readonly category: ActivityCategory;
  readonly description: string;
  readonly imageUrl: string;
}

export interface PartnerCenter {
  readonly name: string;
  readonly location: string;
  readonly region:
    | 'Dhaka Division'
    | 'Chattogram Division'
    | 'Khulna & Rajshahi'
    | 'Northern & Central'
    | 'Barishal & Cumilla';
}

export interface CleftGuideSection {
  readonly title: string;
  readonly timing?: string;
  readonly summary: string;
}

export interface PatientStory {
  readonly slug: string;
  readonly name: string;
  readonly location: string;
  readonly condition: string;
  readonly summary: string;
  readonly quote?: string;
  readonly quoteAttribution?: string;
  readonly narrative: readonly string[];
  readonly coverImageUrl: string;
  readonly galleryImages: readonly { readonly url: string; readonly caption: string }[];
}

export const HOMEPAGE_MEDIA = Object.freeze({
  missionPhoto: resolveWpMedia('/wp-content/uploads/2025/12/kid-from-bangladesh-cleft-palate.webp'),
  communityBanner: resolveWpMedia(
    '/wp-content/uploads/2022/05/Child-health-awareness-foundation-bangladesh-cleft-lip-palate-healthy-mother-and-child-back-banner.jpg',
  ),
  rallyPhoto: resolveWpMedia('/wp-content/uploads/2020/04/CHAF-Smiletrain-Rally-3.jpg'),
  childCarePhoto: resolveWpMedia('/wp-content/uploads/2020/04/CHAF-Cleft-Lip-Child-2.jpg'),
});

export const IMPACT_METRICS: readonly ImpactMetric[] = Object.freeze([
  {
    value: '12,000+',
    label: 'Free Cleft Surgeries',
    detail: 'Reconstructive cleft lip and palate operations delivered at zero cost to families.',
  },
  {
    value: '25,000+',
    label: 'Refugee Medical Screenings',
    detail: 'Primary health checkups and treatment for displaced mothers and children.',
  },
  {
    value: '20',
    label: 'Partner Centers Nationwide',
    detail: 'Smile Train–supported surgical hubs spanning Dhaka, Chattogram, Khulna, and beyond.',
  },
  {
    value: '7,000+',
    label: 'Garment Workers Served',
    detail: 'Workplace health screenings and clinic referrals across Dhaka and Gazipur.',
  },
]);

export const CORE_VALUES: readonly CoreValue[] = Object.freeze([
  {
    title: 'Integrity',
    summary:
      'We uphold the highest ethical, clinical, and governance standards across every surgical partnership and community campaign.',
  },
  {
    title: 'Accountability',
    summary:
      'Every donor contribution is stewarded transparently so funding directly reaches patient care, medicine, and rehabilitation.',
  },
  {
    title: 'Compassion',
    summary:
      'We honor the dignity of every child and parent, standing alongside families to replace stigma with lasting hope.',
  },
  {
    title: 'Excellence',
    summary:
      'Our multidisciplinary surgeons, speech therapists, and nutritionists deliver evidence-based care without compromise.',
  },
]);

export const CARE_PATHWAY: readonly CareStep[] = Object.freeze([
  {
    step: '01',
    title: 'Early Outreach & Nutritional Support',
    description:
      'Infants born with cleft palate often struggle to feed safely. Certified nutritionists guide mothers with specialized feeding plans so babies gain strength for surgery.',
  },
  {
    step: '02',
    title: 'Zero-Cost Reconstructive Surgery',
    description:
      'In partnership with Smile Train USA, CHAF covers surgery, hospital stay, diagnostics, medications, meals, and travel support for families in financial hardship.',
  },
  {
    step: '03',
    title: 'Speech Therapy & Child Development',
    description:
      'Dedicated speech-language therapists begin tailored sessions from age three, empowering children to speak clearly, attend school confidently, and thrive socially.',
  },
  {
    step: '04',
    title: 'Follow-Up & Orthodontic Planning',
    description:
      'Long-term clinical follow-up coordinates secondary palate repair, nasal reconstruction, alveolar bone grafting, and ongoing dental and psychosocial care.',
  },
]);

export const PROGRAM_PILLARS: readonly string[] = Object.freeze([
  'Comprehensive maternal and child healthcare services',
  'Free reconstructive surgery and treatment for underprivileged families',
  'Nationwide birth-defect prevention and health awareness campaigns',
  'Child development, speech therapy, and educational support',
  'Public health research, hospital capacity building, and scientific publications',
]);

export const PROGRAM_GOALS: readonly ProgramGoal[] = Object.freeze([
  {
    number: 'Goal 01',
    title: 'Comprehensive, Sustainable Cleft Lip & Palate Care',
    strategies: [
      'Scale integrated surgical models covering cleft lip, cleft palate, and craniofacial reconstruction.',
      'Build durable alliances with government institutions, NGOs, and private partner hospitals.',
      'Strengthen surgical and clinical capacity through structured training and mentorship.',
    ],
  },
  {
    number: 'Goal 02',
    title: 'Integrated Post-Operative Speech Therapy',
    strategies: [
      'Deliver holistic, pro-poor rehabilitation anchored around long-term functional outcomes.',
      'Expand family access to certified speech-language therapists following surgical repair.',
      'Educate parents and rural communities on speech therapy milestones and childhood anomalies.',
    ],
  },
  {
    number: 'Goal 03',
    title: 'Health Education & Preventive Awareness',
    strategies: [
      'Prioritize maternal nutrition and antenatal awareness for expectant mothers across Bangladesh.',
      'Bring primary health checkups to underserved urban workers, mothers, and low-income families.',
      'Provide nutrition education for children, adolescents, and young adults.',
    ],
  },
  {
    number: 'Goal 04',
    title: 'Community Mobilization & Ending Stigma',
    strategies: [
      'Partner with policymakers and civil society to prioritize congenital birth defect care.',
      'Empower women and marginalized families to participate in health decisions free from stigma.',
      'Promote social inclusion and protect the dignity of children with congenital conditions.',
    ],
  },
  {
    number: 'Goal 05',
    title: 'Institutional Resilience & Primary Care Expansion',
    strategies: [
      'Develop skilled clinical and administrative human resources through a central resource hub.',
      'Strengthen governance, financial accountability, and leadership across CHAF programs.',
      'Expand maternal-child primary healthcare, counseling, and referral networks nationwide.',
    ],
  },
]);

export const ACTIVITY_MILESTONES: readonly ActivityMilestone[] = Object.freeze([
  {
    id: 1,
    title: 'Over 12,000 Free Cleft Lip & Palate Surgeries',
    category: 'Surgical Care',
    description:
      'Delivered comprehensive, zero-cost reconstructive surgeries across Bangladesh in partnership with Smile Train.',
    imageUrl: resolveWpMedia('/wp-content/uploads/2020/04/1-CHAF.jpg'),
  },
  {
    id: 2,
    title: '7,000+ Garment Workers Screened & Treated',
    category: 'Community & Occupational Health',
    description:
      'Conducted workplace medical screenings and established clinic referral pathways across Gazipur and Dhaka factories.',
    imageUrl: resolveWpMedia('/wp-content/uploads/2020/04/2-CHAF.jpg'),
  },
  {
    id: 3,
    title: 'Primary Healthcare for Rickshaw Pullers',
    category: 'Community & Occupational Health',
    description:
      'Provided essential medical consultations, medications, and preventive care for urban daily-wage workers.',
    imageUrl: resolveWpMedia('/wp-content/uploads/2020/04/3-CHAF.jpg'),
  },
  {
    id: 4,
    title: '500+ Corporate Preventive Health Screenings',
    category: 'Community & Occupational Health',
    description:
      'Partnered with organizations including Dhaka Bank Ltd. and Prothom Alo to host on-site preventive medical camps.',
    imageUrl: resolveWpMedia('/wp-content/uploads/2020/04/4-CHAF.jpg'),
  },
  {
    id: 5,
    title: '4,000+ Community Health Checkups',
    category: 'Community & Occupational Health',
    description:
      'Delivered neighborhood clinics bringing diagnostic screenings and primary medicine directly to underserved families.',
    imageUrl: resolveWpMedia('/wp-content/uploads/2020/04/5-CHAF.jpg'),
  },
  {
    id: 6,
    title: '400+ Vascular & Congenital Anomaly Cases Treated',
    category: 'Surgical Care',
    description:
      'Provided specialized surgical evaluation, counseling, and treatment for children with complex vascular and congenital anomalies.',
    imageUrl: resolveWpMedia('/wp-content/uploads/2020/04/6-CHAF.jpg'),
  },
  {
    id: 7,
    title: '35 Post-Burn Deformity Reconstructions',
    category: 'Surgical Care',
    description:
      'Performed specialized plastic and reconstructive procedures restoring mobility and confidence to burn survivors.',
    imageUrl: resolveWpMedia('/wp-content/uploads/2020/04/7-CHAF.jpg'),
  },
  {
    id: 8,
    title: '25,000+ Rohingya Refugee Screenings & Care',
    category: 'Humanitarian Relief',
    description:
      'Provided primary medical screening, maternal-child care, and urgent treatment to displaced families.',
    imageUrl: resolveWpMedia('/wp-content/uploads/2020/04/8-CHAF.jpg'),
  },
  {
    id: 9,
    title: '250+ Clubfoot Support Cases at NITOR',
    category: 'Rehabilitation & Research',
    description:
      'Supported early pediatric clubfoot intervention and orthopedic rehabilitation in collaboration with NITOR specialists.',
    imageUrl: resolveWpMedia('/wp-content/uploads/2020/04/9-CHAF.jpg'),
  },
  {
    id: 10,
    title: 'Emergency Food Relief for 2017 Flood Survivors',
    category: 'Humanitarian Relief',
    description:
      'Mobilized emergency food packages and essential supplies to families displaced by severe seasonal flooding.',
    imageUrl: resolveWpMedia('/wp-content/uploads/2020/04/10-CHAF.jpg'),
  },
  {
    id: 11,
    title: 'Winter Blanket Distribution Campaigns',
    category: 'Humanitarian Relief',
    description:
      'Distributed warm winter blankets to vulnerable rural households across coastal and northern districts.',
    imageUrl: resolveWpMedia('/wp-content/uploads/2020/04/11-CHAF.jpg'),
  },
  {
    id: 12,
    title: 'Medical Seminars & Birth Defect Publications',
    category: 'Rehabilitation & Research',
    description:
      'Published clinical reference books on vascular anomalies and birth defects and convened national medical symposia.',
    imageUrl: resolveWpMedia('/wp-content/uploads/2020/04/12-CHAF.jpg'),
  },
  {
    id: 13,
    title: 'International Mother Language Day Observances',
    category: 'Advocacy & Education',
    description:
      'Honored February 21st alongside patients, families, and community volunteers to foster solidarity and inclusion.',
    imageUrl: resolveWpMedia('/wp-content/uploads/2020/04/13-CHAF.jpg'),
  },
  {
    id: 14,
    title: 'World Birth Defects Day Awareness Rallies',
    category: 'Advocacy & Education',
    description:
      'Led March 3rd national marches and policy forums highlighting early prevention and timely pediatric surgical care.',
    imageUrl: resolveWpMedia('/wp-content/uploads/2020/04/14-CHAF.jpg'),
  },
  {
    id: 15,
    title: 'World Smile Day Celebrations',
    category: 'Advocacy & Education',
    description:
      'Celebrated restored smiles each October with recovered children, families, and partner hospital teams.',
    imageUrl: resolveWpMedia('/wp-content/uploads/2020/04/15-CHAF.jpg'),
  },
  {
    id: 16,
    title: 'Rural & Urban Health Awareness Camps',
    category: 'Advocacy & Education',
    description:
      'Equipped parents with practical education on maternal nutrition, folic acid intake, and curable congenital conditions.',
    imageUrl: resolveWpMedia('/wp-content/uploads/2020/04/16-CHAF.jpg'),
  },
  {
    id: 17,
    title: 'Speech Therapy & Child Development Care',
    category: 'Rehabilitation & Research',
    description:
      'Delivered ongoing post-operative speech therapy and developmental support through CARe Medical College Cleft Center.',
    imageUrl: resolveWpMedia('/wp-content/uploads/2020/04/17-CHAF.jpg'),
  },
  {
    id: 18,
    title: 'Certified Nutritional Counseling for Mothers',
    category: 'Rehabilitation & Research',
    description:
      'Provided specialized infant feeding guidance and nutritional supplements so babies qualify safely for surgery.',
    imageUrl: resolveWpMedia('/wp-content/uploads/2020/04/18-CHAF.jpg'),
  },
  {
    id: 19,
    title: 'Pilot Survey of Birth Defects in Bangladesh',
    category: 'Rehabilitation & Research',
    description:
      'Collected foundational epidemiological data to strengthen early birth-defect surveillance and referral planning.',
    imageUrl: resolveWpMedia('/wp-content/uploads/2020/04/19-CHAF.jpg'),
  },
]);

export const PARTNER_CENTERS: readonly PartnerCenter[] = Object.freeze([
  {
    name: 'CARe Medical College Hospital',
    location: 'Mohammadpur, Dhaka',
    region: 'Dhaka Division',
  },
  {
    name: 'Child Development Center, CARe Medical College Hospital',
    location: 'Mohammadpur, Dhaka',
    region: 'Dhaka Division',
  },
  {
    name: 'Central Hospital Ltd.',
    location: 'Green Road, Dhanmondi, Dhaka',
    region: 'Dhaka Division',
  },
  {
    name: "Ad-din Women's Medical College",
    location: 'Maghbazaar, Dhaka',
    region: 'Dhaka Division',
  },
  {
    name: 'Shin Shin Japan Hospital',
    location: 'Uttara, Dhaka',
    region: 'Dhaka Division',
  },
  {
    name: 'Enam Medical College Hospital',
    location: 'Savar, Dhaka',
    region: 'Dhaka Division',
  },
  {
    name: 'Comilla Medical Center',
    location: 'Kandirpar, Cumilla',
    region: 'Barishal & Cumilla',
  },
  {
    name: 'Delta Health Care Chattogram Ltd.',
    location: 'Panchlaish, Chattogram',
    region: 'Chattogram Division',
  },
  {
    name: 'Chattogram Maa-O-Shishu Hospital Medical College',
    location: 'Agrabad, Chattogram',
    region: 'Chattogram Division',
  },
  {
    name: 'Hope Hospital',
    location: "Cox's Bazar",
    region: 'Chattogram Division',
  },
  {
    name: 'Good Heal Hospital',
    location: 'Noakhali',
    region: 'Chattogram Division',
  },
  {
    name: 'Nargis Memorial Hospital',
    location: 'Khulna',
    region: 'Khulna & Rajshahi',
  },
  {
    name: 'Lalon Shah Diagnostic Centre & Hospital',
    location: 'Kushtia',
    region: 'Khulna & Rajshahi',
  },
  {
    name: 'Islami Bank Hospital',
    location: 'Barishal',
    region: 'Barishal & Cumilla',
  },
  {
    name: 'Islami Bank Medical College Hospital',
    location: 'Rajshahi',
    region: 'Khulna & Rajshahi',
  },
  {
    name: 'Pranto Specialized Hospital',
    location: 'Mymensingh',
    region: 'Northern & Central',
  },
  {
    name: 'Zaman Modern Hospital',
    location: 'Sherpur',
    region: 'Northern & Central',
  },
  {
    name: 'Avisina Hospital',
    location: 'Sirajganj',
    region: 'Northern & Central',
  },
  {
    name: 'Good Health Hospital',
    location: 'Dhap, Rangpur',
    region: 'Northern & Central',
  },
  {
    name: 'Dinajpur Diabetes & Swasthoseba Hospital',
    location: 'Dinajpur',
    region: 'Northern & Central',
  },
]);

export const CLEFT_CLINICAL_GUIDES: readonly CleftGuideSection[] = Object.freeze([
  {
    title: 'What Are Cleft Lip and Cleft Palate?',
    summary:
      'Cleft lip and cleft palate occur when facial tissues do not fully fuse during early pregnancy. They can appear individually or together—affecting one side (unilateral) or both sides (bilateral) of the upper lip, gum line (alveolus), and roof of the mouth (palate).',
  },
  {
    title: 'Cleft Lip Repair',
    timing: 'Ideal timing: 1–3 months of age (treatable at any age)',
    summary:
      'A cleft lip is a separation in the upper lip ranging from a small notch to a wider opening. Early surgical lip repair restores facial symmetry and lip function, with additional staged plastic surgery available when wide gum or palate involvement is present.',
  },
  {
    title: 'Cleft Palate Repair (Palatoplasty)',
    timing: 'Ideal timing: 6–12 months (before 18 months)',
    summary:
      'An opening in the roof of the mouth can make infant feeding difficult and increase risks of malnutrition, ear infections, and pneumonia. Timely palatoplasty closes the palate so children can feed safely, breathe clearly, and develop intelligible speech as they grow.',
  },
  {
    title: 'Cleft Nasal Reconstruction',
    timing: 'Typical timing: Ages 4–5 years',
    summary:
      'When a cleft lip alters nasal cartilage alignment, targeted secondary nasal surgery between four and five years of age refines breathing symmetry and confidence before primary school.',
  },
  {
    title: 'Alveolar (Gum) Bone Grafting',
    timing: 'Typical timing: Ages 6–7 years',
    summary:
      'Gaps in the upper gum ridge affect permanent tooth eruption and dental stability. An alveolar bone graft performed around ages six to seven stabilizes the upper jaw for healthy tooth alignment.',
  },
  {
    title: 'Complex Facial Clefts',
    timing: 'Staged individualized care',
    summary:
      'Rare craniofacial clefts involving the cheek, nose, or eye region require experienced surgical planning and staged reconstructions, all provided free of charge through CHAF specialist teams.',
  },
  {
    title: 'Speech Therapy & Nutritional Support',
    timing: 'Nutrition from infancy · Speech therapy from age 3+',
    summary:
      'At CARe Medical College Hospital, certified nutritionists support infant feeding from day one, while speech-language therapists work directly with children aged three and older to build clear, confident communication.',
  },
]);

export const ACHIEVEMENTS_MEDIA = Object.freeze({
  beforeSurgery: resolveWpMedia('/wp-content/uploads/2019/12/before_surgery.png'),
  afterSurgery: resolveWpMedia('/wp-content/uploads/2019/12/after-surgery.png'),
  garmentsScreening: resolveWpMedia(
    '/wp-content/uploads/2019/12/Health-screening-and-treatment-to-garments-workers.png',
  ),
  postBurnDeformity: resolveWpMedia('/wp-content/uploads/2019/12/Post-Burn-Deformity.png'),
});

export const PATIENT_STORIES: readonly PatientStory[] = Object.freeze([
  {
    slug: 'israt-jahan-shifa',
    name: 'Israt Jahan Shifa',
    location: 'Uzirpur, Barishal District',
    condition: 'Unilateral Cleft Lip, Alveolus & Palate',
    summary:
      'After social stigma left baby Shifa and her mother isolated, her uncle connected them with CARe Medical College Hospital for three transformative, zero-cost surgeries.',
    narrative: [
      'Across Bangladesh, an estimated 200,000 individuals live with untreated cleft lip and palate, many unable to afford specialized surgery or rehabilitation.',
      'Israt Jahan Shifa was born in Uzirpur, Barishal with a unilateral cleft lip, alveolus, and palate that made clear speech and feeding deeply challenging. Misconceptions and social stigma initially left her mother without support.',
      'Determined to secure care for his niece, Shifa’s maternal uncle learned from a relative in Dhaka about the Smile Train–CARe Medical College Hospital Cleft Project and brought Shifa and her mother to Dhaka on February 23, 2016.',
      'Over three staged procedures—lip repair, palate repair, and fistula closure—CHAF’s surgical team completely restored Shifa’s smile and speech foundation, giving both child and mother a confident new future.',
    ],
    coverImageUrl: resolveWpMedia('/wp-content/uploads/2019/12/Happy-mother_Shifa2.png'),
    galleryImages: [
      {
        url: resolveWpMedia('/wp-content/uploads/2019/12/Happy-mother_Shifa2.png'),
        caption: 'Shifa and her mother smiling together after cleft care in Dhaka',
      },
      {
        url: resolveWpMedia('/wp-content/uploads/2019/12/Shifa-After-pp-scaled.jpg'),
        caption: 'Israt Jahan Shifa following reconstructive palate repair',
      },
    ],
  },
  {
    slug: 'sadia-akter',
    name: 'Sadia Akter',
    location: 'Dohar Upazila, Dhaka District',
    condition: 'Left-Sided Cleft Lip (with Younger Twin Siblings in Care)',
    summary:
      'When private surgery costs proved far out of reach for an auto-rickshaw driver’s family, Smile Train–CHAF care restored Sadia’s smile and opened care for her twin brothers.',
    narrative: [
      'Sadia Akter was born on April 12, 2009 to Mostafa Molla, an auto-rickshaw driver, and Shirin Akter in Dohar, Dhaka. Seven years later, her younger twin brothers, Imam Uddin and Abu Hanif, were also born with bilateral cleft lip, alveolus, and palate.',
      'In their neighborhood, misinformation led to cruel teasing and exclusion, and private hospital surgical quotes were far beyond the family’s daily income.',
      'A neighbor told Sadia’s parents about free Smile Train surgical care at CARe Medical College Hospital in Mohammadpur. After Sadia’s successful lip repair, her family gained complete trust in the surgical team—and scheduled her younger twin brothers for staged care at the same center.',
    ],
    coverImageUrl: resolveWpMedia('/wp-content/uploads/2019/12/Sadia1.png'),
    galleryImages: [
      {
        url: resolveWpMedia('/wp-content/uploads/2019/12/Sadia1.png'),
        caption: 'Sadia Akter prior to cleft lip reconstruction',
      },
      {
        url: resolveWpMedia('/wp-content/uploads/2019/12/Sadia2.png'),
        caption: 'Sadia Akter smiling after successful cleft lip surgery',
      },
    ],
  },
  {
    slug: 'mostafizur-rahman',
    name: 'Mostafizur Rahman',
    location: 'Rangpur Division',
    condition: 'Cleft Lip & Palate',
    summary:
      'Two free surgeries in 2014 and 2015 ended years of painful teasing for Mostafizur and restored peace and dignity to his family.',
    quote:
      'Surgery changed my child’s name. He used to be called “Lip-Cut Mostafiz”—now he is simply Mostafiz.',
    quoteAttribution: 'Md. Shahedul Islam, Mostafizur’s father',
    narrative: [
      'Md. Shahedul Islam works hard in Rangpur supporting his family on a modest income. When his first son Mostafizur was born with a cleft lip and palate, community stigma weighed heavily on both parents.',
      'Upon hearing that the Smile Train Center at CARe Medical College Hospital offered free, specialist cleft surgery, the family traveled to Dhaka with renewed hope.',
      'Mostafizur completed cleft lip repair in 2014 followed by palatoplasty in 2015. Seeing their son heal completely moved Mr. Islam to tears of joy—and transformed how their community respected and welcomed the family.',
    ],
    coverImageUrl: resolveWpMedia('/wp-content/uploads/2019/12/Father-Mother-Aunti-scaled.jpg'),
    galleryImages: [
      {
        url: resolveWpMedia(
          '/wp-content/uploads/2019/12/Father-crying-with-happiness_1-scaled.jpg',
        ),
        caption: 'Md. Shahedul Islam overcome with joy after his son’s successful repair',
      },
      {
        url: resolveWpMedia('/wp-content/uploads/2019/12/Pre_1.jpg'),
        caption: 'Mostafizur Rahman prior to surgery',
      },
      {
        url: resolveWpMedia('/wp-content/uploads/2019/12/post-edit.jpg'),
        caption: 'Mostafizur Rahman after reconstructive cleft surgery',
      },
      {
        url: resolveWpMedia('/wp-content/uploads/2019/12/Father-Mother-Aunti-1-scaled.jpg'),
        caption: 'Mostafizur with his father, mother, and aunt after recovery',
      },
    ],
  },
  {
    slug: 'mr-bisnu-mondal',
    name: 'Bijoy Mondal (Son of Late Bisnu Mondal)',
    location: 'Gopalganj District',
    condition: 'Cleft Lip & Cleft Palate',
    summary:
      'CHAF stood beside six-year-old Bijoy and his mother with two free surgeries and travel assistance—even after the sudden loss of his father mid-treatment.',
    narrative: [
      'The late Bisnu Mondal, a village carpenter in Gopalganj, lived modestly with his extended family until his son Bijoy was born with a cleft lip and palate. Unable to speak clearly or afford private surgery, six-year-old Bijoy had been kept out of school.',
      'After a neighbor shared news of the Smile Train–CARe Medical College Cleft Center, the family traveled to Dhaka where surgeons completed the first stage of Bijoy’s reconstruction.',
      'Tragically, Mr. Mondal passed away from a sudden heart attack before the second procedure. CHAF stepped in to cover not only Bijoy’s second surgery, hospital stay, and medications, but also the mother and child’s travel expenses—helping Bijoy heal and return to childhood with confidence.',
    ],
    coverImageUrl: resolveWpMedia('/wp-content/uploads/2019/12/DSC09812.jpg'),
    galleryImages: [
      {
        url: resolveWpMedia('/wp-content/uploads/2019/12/DSC09812.jpg'),
        caption: 'Six-year-old Bijoy Mondal supported through staged cleft care',
      },
    ],
  },
]);
