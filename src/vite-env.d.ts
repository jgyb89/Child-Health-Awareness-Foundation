/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly PUBLIC_SITE_URL?: string;
  readonly PUBLIC_WORDPRESS_MEDIA_ORIGIN?: string;
  readonly PUBLIC_WORDPRESS_API_URL?: string;
  readonly PUBLIC_WORDPRESS_GRAPHQL_URL?: string;
  readonly PUBLIC_WORDPRESS_FORM_ENDPOINT?: string;
  readonly PUBLIC_GA_MEASUREMENT_ID?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
