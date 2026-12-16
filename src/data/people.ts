import { resolveWpMedia } from '../config/site.ts';

export interface PersonProfile {
  readonly name: string;
  readonly credentials: string;
  readonly role: string;
  readonly affiliation?: string;
  readonly email?: string;
  readonly socialUrl?: string;
  readonly photoUrl: string;
}

export interface AmbassadorProfile {
  readonly name: string;
  readonly title: string;
  readonly subtitle: string;
  readonly bio: string;
  readonly videoUrl: string;
}

export const GOODWILL_AMBASSADOR: AmbassadorProfile = Object.freeze({
  name: 'Pandit Gaurav Mazumdar',
  title: 'Goodwill Ambassador',
  subtitle: 'Sitar Virtuoso — Performer, Composer, and Educator',
  bio: 'An acclaimed Indian classical sitar maestro and disciple of Bharat Ratna Pandit Ravi Shankar, Pandit Gaurav Mazumdar lends his international voice to Child Health Awareness Foundation, championing awareness and compassionate care for children born with cleft lip and palate.',
  videoUrl: resolveWpMedia('/wp-content/uploads/2020/04/Gourav-Mazumdar.mp4'),
});

export const BOARD_MEMBERS: readonly PersonProfile[] = Object.freeze([
  {
    name: 'Prof. Dr. Shamim Ara Khan Chowdhury',
    credentials: 'MBBS, MPhil, PhD',
    role: 'Chairman',
    photoUrl: resolveWpMedia('/wp-content/uploads/2020/04/Prof.-Dr.-Shamim-Ara-Khan-Chowdury.jpg'),
  },
  {
    name: 'Syed Mahbubur Rahman',
    credentials: 'MBA',
    role: 'Vice Chairman (Finance)',
    photoUrl: resolveWpMedia('/wp-content/uploads/2020/05/2-Syed-Mahbubur-Rahman..jpg'),
  },
  {
    name: 'Prof. Dr. Bijoy Krishna Das',
    credentials: 'MBBS, MS, FICS',
    role: 'Executive Director',
    photoUrl: resolveWpMedia('/wp-content/uploads/2020/04/Prof-Dr-Bijoy-Krishna-Das.jpg'),
  },
  {
    name: 'Dr. Rezaul Islam Firoz',
    credentials: 'MBBS, MD',
    role: 'Board Member',
    photoUrl: resolveWpMedia('/wp-content/uploads/2020/10/Rezaul-Islam-Firoz.jpg'),
  },
  {
    name: 'Dr. Nasreen Banu',
    credentials: 'MBBS, Research Fellow (Kyushu University, Japan)',
    role: 'Board Member',
    photoUrl: resolveWpMedia('/wp-content/uploads/2020/10/Nasreen-Banu.jpg'),
  },
  {
    name: 'Dr. Momtazul Hoque Mukta',
    credentials: 'MBBS, MPH',
    role: 'Board Member',
    photoUrl: resolveWpMedia('/wp-content/uploads/2020/10/Dr.-Momtazul-Hoque-Mukta-1.jpg'),
  },
]);

export const TEAM_MEMBERS: readonly PersonProfile[] = Object.freeze([
  {
    name: 'Prof. Dr. Shahidul Bari',
    credentials: 'MBBS, FCPS',
    role: 'Plastic & Cosmetic Surgeon',
    affiliation: 'City Hospital Ltd., Lalmatia, Dhaka',
    email: 'dr.sbari1@gmail.com',
    photoUrl: resolveWpMedia('/wp-content/uploads/2020/05/Dr.-Shahidul-Bari.jpg'),
  },
  {
    name: 'Prof. Dr. Sazzad Khondoker',
    credentials: 'MBBS, FCPS, MS (Surgery), MS (Plastic Surgery)',
    role: 'Plastic & Cosmetic Surgeon',
    affiliation: 'CARe Medical College Hospital, Mohammadpur, Dhaka',
    email: 'skhondoker@yahoo.com',
    photoUrl: resolveWpMedia('/wp-content/uploads/2020/04/Sazzad.jpg'),
  },
  {
    name: 'Prof. Dr. Ayub Ali',
    credentials: 'MBBS, FCPS, MS, FACS (USA)',
    role: 'Former Professor & Head, Dept. of Plastic Surgery',
    affiliation: 'NITOR & Green Life Hospital, Green Road, Dhaka',
    photoUrl: resolveWpMedia('/wp-content/uploads/2020/04/Ayub-Ali.jpg'),
  },
  {
    name: 'Prof. Dr. SM Rezaul Karim Maruf',
    credentials: 'MBBS, MS',
    role: 'Professor & Head, Dept. of Pediatric Surgery',
    affiliation: "Ad-din Women's Medical College & Islami Bank Hospital, Motijheel, Dhaka",
    email: 'maruf.70.rkm@gmail.com',
    photoUrl: resolveWpMedia('/wp-content/uploads/2020/04/Rezaul-Karim-Maruf.jpg'),
  },
  {
    name: 'Dr. Pradip Chandra Dash',
    credentials: 'MBBS, MS',
    role: 'Associate Professor of Plastic Surgery',
    affiliation: 'Sheikh Hasina National Institute of Burn and Plastic Surgery, Dhaka',
    email: 'drpcdash77@gmail.com',
    photoUrl: resolveWpMedia('/wp-content/uploads/2020/04/Dr.-Pradip-Chandra-Dash.jpg'),
  },
  {
    name: 'Dr. Maruf Alam Chowdhury',
    credentials: 'MBBS, FCPS (Surgery), FCPS (Plastic Surgery)',
    role: 'Assistant Professor & Head, Dept. of Plastic Surgery',
    affiliation: 'National Institute of Trauma & Orthopaedic Rehabilitation (NITOR), Dhaka',
    photoUrl: resolveWpMedia('/wp-content/uploads/2020/04/Maruf-Alom-Chy.jpg'),
  },
  {
    name: 'Dr. Md. Tarikul Islam',
    credentials: 'FCPS, MS, FACS',
    role: 'Plastic & Reconstructive Surgeon & Project Director',
    affiliation: 'Khulna Medical College & Smile Train–Nargis Memorial Hospital Cleft Project',
    email: 'tarikpsbd@gmail.com',
    photoUrl: resolveWpMedia('/wp-content/uploads/2020/04/Torikul.jpg'),
  },
  {
    name: 'Dr. Mirza Mohammad Tyeabul Islam',
    credentials: 'MBBS, MS',
    role: 'Assistant Professor & Head, Dept. of Plastic Surgery',
    affiliation: 'Cumilla Medical College & Comilla Medical Centre, Kandirpar, Cumilla',
    email: 'tyemirza@hotmail.com',
    photoUrl: resolveWpMedia('/wp-content/uploads/2020/04/Mirza.jpg'),
  },
  {
    name: 'Dr. Md. Mahbubur Rahman',
    credentials: 'MBBS, FCPS',
    role: 'Assistant Professor of Plastic Surgery',
    affiliation: 'National Institute of Burn & Plastic Surgery & Central Hospital Ltd., Dhaka',
    email: 'masumscare@gmail.com',
    photoUrl: resolveWpMedia('/wp-content/uploads/2020/04/Md-Mahbubur-Rahman-PP.jpg'),
  },
  {
    name: 'Shirajam Munira',
    credentials: 'B.Sc. & M.Sc. in Nutrition & Food Tech. (IU)',
    role: 'Consultant Nutritionist',
    affiliation: 'CARe Medical College Cleft Center, Dhaka',
    email: 'munira.muns.48@gmail.com',
    socialUrl: 'https://www.facebook.com/dietitian.munira',
    photoUrl: resolveWpMedia('/wp-content/uploads/2020/04/Sirazam-1.jpg'),
  },
  {
    name: 'Hasiba Hasan Joya',
    credentials: 'MSc, M.Ed. (DU)',
    role: 'Speech & Child Development Specialist',
    affiliation: 'Smile Train–CARe Medical College Cleft Center, Mohammadpur, Dhaka',
    email: 'joyjoya2000@gmail.com',
    photoUrl: resolveWpMedia('/wp-content/uploads/2020/04/Hasiba-Hasan-Joya-3jpg.jpg'),
  },
  {
    name: 'Nazma Akter',
    credentials: 'B.Sc. (Speech & Language Therapy), MSS (Social Science)',
    role: 'Speech & Language Therapist',
    affiliation: 'Smile Train–CARe Medical College Cleft Center, Mohammadpur, Dhaka',
    email: 'shopnaslp@gmail.com',
    photoUrl: resolveWpMedia('/wp-content/uploads/2020/08/11.-Nazma.pdf.jpg'),
  },
]);

export const ADVISOR_PROFILE: PersonProfile = Object.freeze({
  name: 'Dr. Iftikher Mahmood Minar',
  credentials: 'Founder & Chairman, HOPE Foundation for Women and Children of Bangladesh',
  role: 'International Advisor',
  affiliation: 'Cooper City, Florida, USA',
  socialUrl: 'https://www.hopeforbangladesh.org',
  photoUrl: resolveWpMedia('/wp-content/uploads/2020/06/Iftikher-Mahmood.jpg'),
});
