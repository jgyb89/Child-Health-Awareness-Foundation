export interface WpFeaturedImage {
  readonly sourceUrl: string;
  readonly altText: string;
}

export interface WpSeoMeta {
  readonly title: string;
  readonly metaDesc: string;
}

export interface WpPageFields {
  readonly heroKicker: string;
  readonly heroHeadline: string;
  readonly heroSubheadline: string;
  readonly primaryCtaLabel: string;
  readonly primaryCtaUrl: string;
}

export interface WpPage {
  readonly title: string;
  readonly slug: string;
  readonly content: string;
  readonly seo: WpSeoMeta;
  readonly templatePageFields: WpPageFields;
}

export interface WpPost {
  readonly id: number;
  readonly title: string;
  readonly slug: string;
  readonly date: string;
  readonly excerpt: string;
  readonly featuredImage: WpFeaturedImage | null;
}

export interface ContactFormPayload {
  readonly firstName: string;
  readonly lastName: string;
  readonly email: string;
  readonly phone: string;
  readonly organization?: string;
  readonly message: string;
}

export interface ContactFormResponse {
  readonly success: boolean;
  readonly message: string;
}
