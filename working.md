# Working Architecture & Setup Notes — Child Health Awareness Foundation

**Last Updated:** 2026-12-11
**Reference Template:** `SOP-TEMPLATE-STAGE-1` (`Stage1-Headless-WP-Astro-Vercel-Template-Setup-Guide.md` v1.1.0)
**Target Stack:** Decoupled Headless WordPress + Vite / TypeScript (first TS rendition, Astro-migration-ready) on Vercel

---

## 1. Project Overview & Domain Architecture

| Component                | Host / Platform         | URL                      | Notes                                                                                                  |
| ------------------------ | ----------------------- | ------------------------ | ------------------------------------------------------------------------------------------------------ |
| **Public Frontend**      | Vercel (Static / Edge)  | `https://bd-chaf.com`    | Basic static marketing site; form fills are the primary conversion gateway.                            |
| **Headless CMS Backend** | WordPress on SiteGround | `https://wp.bd-chaf.com` | Content management, REST API (`/wp-json/wp/v2`), WPGraphQL (`/graphql`), and native mail form handler. |
| **Local Dev Server**     | Vite + TypeScript       | `http://localhost:4321`  | Matches WordPress MU-plugin CORS allowlist (`http://localhost:4321`).                                  |

### Current Phase Focus

- **Active focus:** Development, layout structure, and visual design.
- **Deferred:** Analytics (`GA4` / Meta Pixel) will be revisited after core design and development are complete.

---

## 2. Deviations from Stage 1 Reference Template

Where project requirements diverge from the Good Rep Media Stage 1 template, the project follows these rules:

1. **Vite + TypeScript (First TS Rendition) instead of Astro + JS/JSX**
   - The Stage 1 guide scaffolds directly with Astro (`astro.config.mjs`) and `.js` / `.jsx` modules.
   - This project starts on **Vite + strict TypeScript** (`strict: true`, `noUncheckedIndexedAccess: true`) as our first TypeScript rendition of the decoupled template.
   - All Stage 1 directories (`src/{assets,components,config,data,layouts,lib,pages,styles}`, `public/fonts`), `envPrefix: 'PUBLIC_'`, `server.port: 4321`, `build.outDir: 'dist'`, and `vercel.json` (`trailingSlash: true`, `/home/` -> `/` `301`) are preserved so migrating to Astro later requires minimal structural change.

2. **No Gravity Forms — WordPress Native Form Handling + SiteGround Mail**
   - Omit `gravityforms` and `wp-graphql-gravity-forms` plugins and the `submitGfForm` GraphQL mutation.
   - Instead, use WordPress's native form/mail handling (for example, a custom REST route in the WordPress MU-plugin such as `POST /wp-json/chaf/v1/contact`) that validates, sanitizes, and forwards submissions via `wp_mail()` through **SiteGround's mail service** to a designated recipient email.
   - The destination email address must stay configured server-side in WordPress (never exposed in `PUBLIC_*` frontend environment variables).
   - Ensure the WordPress MU-plugin CORS allowlist permits `https://bd-chaf.com`, `https://www.bd-chaf.com`, `https://*.vercel.app`, and `http://localhost:4321` for `POST, GET, OPTIONS` and resolves `OPTIONS` preflight requests with HTTP `200`.

3. **Analytics Deferred**
   - Do not mount `TrackingHead` or GA4 / Meta Pixel scripts yet.
   - `PUBLIC_GA_MEASUREMENT_ID` is kept commented out in `.env.example` and typed as optional in `src/vite-env.d.ts` until analytics integration begins.

4. **Prettier & `@types/*` Dependency Hygiene**
   - Added **Prettier** (`.prettierrc`, `.prettierignore`, `format` / `format:check` scripts) for consistent formatting across `.ts`, `.tsx`, `.css`, `.html`, `.json`, and `.md` files.
   - All `@types/*` packages (e.g., `@types/node`, and later `@types/react`, `@types/react-dom`) must be installed in `devDependencies`, **not** `dependencies` (correcting the Stage 1 guide's `package.json` example).

5. **SiteGround + Vercel DNS Cutover**
   - WordPress lives on SiteGround (`wp.bd-chaf.com`).
   - Do **not** create a webroot/addon domain for `bd-chaf.com` inside SiteGround/cPanel Domains if DNS points to Vercel; manage the apex `A` record / `www` or staging `CNAME` directly in DNS Zone Editor per the Stage 1 Golden Rule.

---

## 3. TypeScript Alignment Guide (First TS Rendition)

Follow these conventions as the codebase grows:

1. **File Extensions & Naming**
   - Use `.ts` for modules (`src/config/site.ts`, `src/lib/api.ts`) and `.d.ts` / `src/types/*.ts` for shared domain contracts (`src/types/wordpress.ts`).
   - Use `.tsx` if/when React islands are introduced.
   - Avoid `.js`/`.jsx` files so all code benefits from TypeScript checking.

2. **Strict Compiler Rules (`tsconfig.json`)**
   - `strict: true`, `noUnusedLocals: true`, `noUnusedParameters: true`, `noFallthroughCasesInSwitch: true`, and `noUncheckedIndexedAccess: true` are enabled.
   - Always narrow array/record lookups (`arr[0]`, `obj[slug]`) and handle `undefined` explicitly rather than using non-null assertions (`!`).
   - Run `npm run typecheck` (`tsc --noEmit`) before builds and commits.

3. **Environment Variables (`src/vite-env.d.ts`)**
   - Vite only exposes environment variables prefixed with `PUBLIC_` (`envPrefix: 'PUBLIC_'` in `vite.config.ts`).
   - Never put secrets, SMTP credentials, or private WP keys in `PUBLIC_*` variables.
   - Register every new `PUBLIC_*` variable as `readonly` inside `ImportMetaEnv` in `src/vite-env.d.ts`.

4. **WordPress API & Form Contracts (`src/types/wordpress.ts`)**
   - Keep REST/GraphQL response types and form submission payloads centralized in `src/types/wordpress.ts`.
   - Validate external API JSON at runtime before trusting optional fields (`yoast_head_json`, `acf`, `_embedded['wp:featuredmedia']`, `templatePageFields`).

5. **`devDependencies` vs `dependencies`**
   - Keep `typescript`, `vite`, `prettier`, and all `@types/*` packages in `devDependencies`.
   - Runtime libraries (e.g., `isomorphic-dompurify`, `@fontsource/*`, `gsap`, `react`) go in `dependencies` only when needed.

6. **Future Astro Migration Path**
   - When transitioning to Astro:
     - Install `astro`, `@astrojs/react`, `@astrojs/sitemap` (keeping `@types/*` in `devDependencies`).
     - Update `tsconfig.json` to `"extends": "astro/tsconfigs/strict"` while preserving `noUncheckedIndexedAccess` and `src/types/`.
     - Replace `vite.config.ts` with `astro.config.mjs` (carrying over `envPrefix`, `resolve.dedupe`, and `trailingSlash: 'always'`).
     - Reuse `src/config/site.ts`, `src/types/wordpress.ts`, `src/lib/api.ts`, and `src/styles/global.css` directly.

---

## 4. Open Items & Next Steps

- [ ] Confirm recipient email address for WordPress `wp_mail()` contact form forwarding (configured on `wp.bd-chaf.com`).
- [ ] Confirm brand identity values for `src/config/site.ts` (phone, contact email, street/city/state/postal/country, brand palette, typography).
- [ ] Confirm whether WP content will be fetched via `/wp-json/wp/v2` (default) or `/graphql`, and verify CORS + MU-plugin endpoint on `https://wp.bd-chaf.com`.
- [ ] Design & implement static layout, pages (`/`, `/about/`, `/contact/`, `/thankyou/`), and native WordPress form UI.
- [ ] Circle back to GA4 / conversion analytics after design and development are complete.
