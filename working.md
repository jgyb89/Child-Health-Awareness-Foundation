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
   - All Stage 1 directories (`src/{assets,components,config,data,layouts,lib,pages,styles}`, `public/fonts`), `envPrefix: 'PUBLIC_'`, `server.port: 4321`, `build.outDir: 'dist'`, and `vercel.json` (`trailingSlash: true`, `/home/` -> `/` `301`, `/index.php/*` -> `/*` `301`) are preserved so migrating to Astro later requires minimal structural change.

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

5. **SiteGround + Vercel DNS Cutover & Media Origin**
   - WordPress lives on SiteGround (`wp.bd-chaf.com`).
   - Do **not** create a webroot/addon domain for `bd-chaf.com` inside SiteGround/cPanel Domains if DNS points to Vercel; manage the apex `A` record / `www` or staging `CNAME` directly in DNS Zone Editor per the Stage 1 Golden Rule.
   - `PUBLIC_WORDPRESS_MEDIA_ORIGIN` defaults to `https://bd-chaf.com` prior to DNS cutover so existing WordPress media paths load immediately; switch `PUBLIC_WORDPRESS_MEDIA_ORIGIN=https://wp.bd-chaf.com` in Vercel environment variables at cutover.

6. **Visual System Rules**
   - **Zero pill shapes:** No `9999px`, `50px`, or circular/pill buttons or badges anywhere in CSS.
   - **Consistent `8px` radius:** Buttons, images, cards, inputs, badges, video containers, and dialogs share `border-radius: 8px` (`--radius`).
   - **Negative space:** Preserve generous editorial breathing room around typography, 50/50 split sections, and white surface cards.

---

## 3. Hero Background Video & Media Optimization Notes

### Compression Results (`CHAF-Banner-Loop-web-safe.mp4`)

| File                                                                                   | Resolution  | Bitrate      | File Size                  | `moov` Placement                    | Notes                                                                                       |
| -------------------------------------------------------------------------------------- | ----------- | ------------ | -------------------------- | ----------------------------------- | ------------------------------------------------------------------------------------------- |
| `public/CHAF-Banner-Loop-web-safe.mp4` (original)                                      | `1920×1080` | `~20.1 Mbps` | `88.9 MB` (`88,928,690 B`) | Fast-start (`ftyp -> moov -> mdat`) | Kept locally & ignored in `.gitignore`; too heavy for web autoplay.                         |
| `public/CHAF-Banner-Loop-optimized.mp4` (via `avconvert --preset PresetMediumQuality`) | `568×320`   | `712 kbps`   | `3.0 MB` (`3,167,031 B`)   | Fast-start (`ftyp -> moov -> mdat`) | **96.4% smaller**; suitable behind dark hero scrim (`rgba(21, 24, 71, 0.72)`).              |
| `public/images/hero-poster.jpg` (via `qlmanage` + `sips`)                              | `1920×1080` | —            | `189 KB`                   | —                                   | Immediate LCP poster image before video streams or when `prefers-reduced-motion` is active. |

### Optional Further Video Compression (`ffmpeg`)

`ffmpeg` is not currently installed on this machine, so `avconvert` (`PresetMediumQuality`) was used. If you install `ffmpeg` later (`brew install ffmpeg`), you can produce a crisp `1280×720` **video-only** (muted, audio track stripped) MP4 around ~2.5–4 MB with:

```bash
ffmpeg -i public/CHAF-Banner-Loop-web-safe.mp4 \
  -an -vf "scale=1280:-2" -c:v libx264 -crf 28 -preset slow -movflags +faststart \
  public/CHAF-Banner-Loop-optimized.mp4
```

### Should We Use YouTube Instead of Self-Hosted Video?

- **Hero Background Loop (`/`):** **Keep self-hosted / CDN MP4 (do NOT use YouTube).**
  - A muted looping hero background should remain a native `<video muted autoplay loop playsinline preload="metadata" poster="/images/hero-poster.jpg">`.
  - Embedding a YouTube `<iframe>` for a background loop loads ~800 KB+ of third-party scripts, flashes YouTube chrome/titles/related-video overlays, fails autoplay on iOS Low Power Mode or strict content blockers, and hurts LCP/TBT.
  - **Before deploying to Vercel:** Move the raw `85 MB` `public/CHAF-Banner-Loop-web-safe.mp4` out of `public/` into an external archive folder (or ensure build excludes it), because Vite copies everything inside `public/` into `dist/`.
- **Feature / Broadcast Videos (`/goodwill-ambassador/` and `/video/`):** **YouTube is recommended once CHAF's channel is set up.**
  - Hosting the Pandit Gaurav Mazumdar clip and BTV/MyTV broadcasts on YouTube (`youtube-nocookie.com`) with a lightweight click-to-play poster facade saves WordPress bandwidth and gives visitors adaptive streaming + captions. Until the channel is ready, those `<video>` elements use `loading="lazy"` and `preload="metadata"` directly from WordPress media.

---

## 4. TypeScript Alignment Guide (First TS Rendition)

Follow these conventions as the codebase grows:

1. **File Extensions & Naming:** Use `.ts` for modules (`src/config/site.ts`, `src/data/*.ts`, `src/components/*.ts`, `src/pages/*.ts`) and `.d.ts` / `src/types/*.ts` for shared domain contracts.
2. **Strict Compiler Rules (`tsconfig.json`):** `strict: true`, `noUnusedLocals: true`, `noUnusedParameters: true`, `noFallthroughCasesInSwitch: true`, and `noUncheckedIndexedAccess: true` are enabled. Narrow indexed lookups explicitly rather than using `!`.
3. **Environment Variables (`src/vite-env.d.ts`):** Register every `PUBLIC_*` variable as `readonly` inside `ImportMetaEnv`. Never store secrets or SMTP credentials in `PUBLIC_*` variables.
4. **Native HTML & Accessibility Patterns:** Use `<dialog>` for modals/lightboxes, `<button type="button">` with `aria-expanded` for navigation dropdowns, visible `<label>` elements stacked above form inputs, `:user-invalid` instead of raw `:invalid`, and `prefers-reduced-motion` guards on autoplaying media.
5. **Static Pre-Rendering:** `vite.config.ts` pre-renders every canonical route in `dist/<route>/index.html` with route-specific `<title>`, `<meta name="description">`, `<link rel="canonical">`, and `noindex,follow` on `/thankyou/`.
6. **Future Astro Migration Path:** `src/config/site.ts`, `src/types/wordpress.ts`, `src/data/*`, and `src/styles/global.css` carry directly into Astro with `tsconfig.json` extending `astro/tsconfigs/strict`.

---

## 5. Open Items & Next Steps

- [ ] Move `public/CHAF-Banner-Loop-web-safe.mp4` out of `public/` before final Vercel production push (so `dist/` ships only the 3 MB optimized loop).
- [ ] Confirm recipient email address for WordPress `wp_mail()` contact form forwarding on SiteGround (`https://wp.bd-chaf.com/wp-json/chaf/v1/contact`).
- [ ] Confirm any updates to organization phone, street address (`Dhaka-1205` vs `Dhaka-1207`), or office hours in `src/config/site.ts`.
- [ ] Upload broadcast clips (`Gourav-Mazumdar.mp4`, `MyTv.mp4`, `Btv.mp4`) to YouTube if desired and swap in `youtube-nocookie.com` embeds.
- [ ] Circle back to GA4 / conversion analytics (`TrackingHead` + `PUBLIC_GA_MEASUREMENT_ID`) after design sign-off.
