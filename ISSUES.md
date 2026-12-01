# Issues & Improvements Checklist

This document tracks bugs, UX/accessibility gaps, SEO issues, performance optimizations, and tooling improvements to address in the Ka Lumières project.

---

## 1. Bugs & Broken Functionality

- [x] **Fix broken `#contact` navigation link**
  - `components/Header.vue` (L13) links to `#contact`, but `components/ContactSection.vue` (L2) renders `<section class="contact">` with no `id="contact"`.
  - **Fix:** Add `id="contact"` to the contact `<section>`.

- [x] **Fix unlinked legal pages**
  - `components/ContactSection.vue` (L29–L36) has `<a>` tags for *Conditions d'utilisation* and *Politique de confidentialité* with no `href`.
  - **Fix:** Link to actual legal pages/PDFs or remove placeholder links until published.

- [x] **Fix CSP blocking Google Fonts**
  - `layouts/default.vue` (L8) loads `Dancing Script` from `https://fonts.googleapis.com`, but the `Content-Security-Policy` in `nuxt.config.ts` (L12) only allows `style-src 'self' 'unsafe-inline'` and `font-src 'self' data:`.
  - **Fix:** Self-host fonts (recommended for performance and GDPR, e.g. via `@fontsource` or `@nuxt/fonts`) or update the CSP to allow `https://fonts.googleapis.com` and `https://fonts.gstatic.com`.

- [x] **Remove duplicate case-colliding GDPR component**
  - Both `components/RGdprConsent.vue` and `components/RGDPRConsent.vue` exist in `components/`. Only `RGdprConsent.vue` is referenced (`components/HomeSection.vue` L4). Having two filenames differing only by case breaks macOS/Windows checkouts and risks Nuxt auto-import collisions.
  - **Fix:** Delete `components/RGDPRConsent.vue` (merge any desired styling into `components/RGdprConsent.vue` first).

- [x] **Fix invalid `#` prefix on first `ServiceCard` `id`**
  - `components/ServicesSection.vue` (L17) passes `link="#website-services"` while other cards omit `#` (`contract-services`, etc.). `components/ServiceCard.vue` (L12) binds `:id="link"`, producing `id="#website-services"`.
  - **Fix:** Change `link="#website-services"` to `link="website-services"`.

- [x] **Fix broken CSS declarations**
  - `assets/sass/app.scss` (L61–L63): Change `:hover` inside `button` to `&:hover` (currently compiles to `section button :hover`).
  - `components/HeroSection.vue` (L10–L12): Replace invalid `padding: relative;` with `position: relative;` and remove the double semicolon `;;`.
  - `components/ContactSection.vue` (L49): Replace non-existent `var(--bs-text-dark)` with `var(--bs-dark)`.

---

## 2. CSS & Asset Performance

- [x] **Eliminate duplicate Bootstrap & stylesheet loading**
  - `assets/sass/app.scss` selectively imports Bootstrap partials (L2–L26) and then imports the full Bootstrap bundle at the bottom (L140), overriding earlier custom styles and negating selective imports.
  - `pages/index.vue` (L13) re-imports `~/assets/sass/app.scss`, which is already registered globally in `nuxt.config.ts` (L47–L49).
  - **Fix:** Remove the `@import '~/assets/sass/app.scss';` block from `pages/index.vue`, and remove the full `@import "../node_modules/bootstrap/scss/bootstrap";` at the end of `assets/sass/app.scss` (importing only the needed Bootstrap partials before custom overrides).

- [x] **Remove ~8.6 MB of unused images from `assets/img/`**
  - Unreferenced files currently committed in the repository:
    - `assets/img/ka-lumieres-bg.jpeg` (6.5 MB)
    - `assets/img/ka-lumieres-bg-min.jpeg` (1.2 MB)
    - `assets/img/ka-lumieres-bg-xs.jpeg`, `-sm.jpeg`, `-md.jpeg`, `-lg.jpeg`, `-xl.jpeg` (~727 KB total)
    - `assets/img/ka-lumieres-lampe.png` (81 KB)
    - `assets/img/ka-lumieres-lng.png` (58 KB)
  - **Fix:** Delete unused assets (or archive outside the repo if needed).

- [x] **Optimize active images**
  - `assets/logo/ka-lumieres-logo-1..5.jpg` are 92–177 KB each (~655 KB total) for `100×100` thumbnails.
  - **Fix:** Resize to appropriate dimensions (e.g. `200×200` for 2x retina) and convert to WebP/AVIF (or adopt `@nuxt/image`).

---

## 3. SEO & Metadata (`nuxt.config.ts`)

- [x] **Fix invalid meta tag names and `head` options**
  - Replace `{ name: 'desc', ... }` (L14) with `{ name: 'description', ... }`.
  - Replace `{ name: 'lang', content: 'fr' }` (L15) with `htmlAttrs: { lang: 'fr' }`.
  - Remove invalid `favicon: 'favicon.ico'` property (L8).

- [x] **Fix broken `og:image` and wire up existing icons**
  - `og:image` (L34) points to `https://kalumieres.fr/images/logo.png`, which does not exist in `public/`. Add the actual Open Graph image in `public/` and update the URL.
  - Link the existing `public/apple-touch-icon.png`, `public/favicon-16x16.png`, and `public/favicon-32x32.png` files in `app.head.link`.

- [x] **Enhance social & search metadata**
  - Add canonical `<link rel="canonical" href="https://kalumieres.fr">`, `twitter:title`, `twitter:description`, `twitter:image`, sitemap generation, and `JSON-LD` (`LocalBusiness` / `LegalService`) structured data.

---

## 4. UX, Typography & Accessibility

- [x] **Improve body typography & readability**
  - `layouts/default.vue` (L10–L15) applies `Dancing Script` (cursive display font) at `1.5rem` to the entire `body` (while the comment references Merriweather).
  - **Fix:** Use a clean sans-serif or serif font for body text and reserve decorative script fonts for headings/accents if desired.

- [x] **Account for fixed header on anchor navigation**
  - `components/Header.vue` (L28) uses `position: fixed` on desktop, which hides the top of anchored sections (`#services`, `#about`, `#contact`).
  - **Fix:** Add `scroll-margin-top` to sections (matching header height) and consider `scroll-behavior: smooth`.

- [x] **Fix inconsistent language in navigation**
  - `components/Header.vue` (L10) uses `"Home"` while the rest of the site is in French.
  - **Fix:** Change `"Home"` to `"Accueil"`.

- [x] **Improve semantic HTML & ARIA**
  - Wrap main page content in `<main>` and use `<footer>` for the footer/legal area (`pages/index.vue`, `layouts/default.vue`).
  - Fix heading hierarchy: `components/HomeSection.vue` (L7–L18) skips from `<h1>` to `<h3>` (use `<p>` or `<h2>`), and `components/LogoSection.vue` (L3–L7) wraps a decorative logo image in an `<h2>`.
  - Replace repeated `alt="ka-lampe"` on service card images (`components/ServicesSection.vue` L19–L59) with descriptive alt text (or `alt=""` if purely decorative).
  - Add `aria-hidden="true"` to decorative SVG icons in `components/ContactSection.vue` (L11–L24) and add `target="_blank" rel="noopener noreferrer"` on external links if appropriate.

- [x] **Check and improve color contrast**
  - Gold (`#d6850c`) text on `#f5f5f5` and white text on `#d6850c` (~3.0:1 contrast ratio) fall below WCAG AA (4.5:1 for normal text).
  - **Fix:** Darken the gold shade used for text/backgrounds or use dark text on gold backgrounds to satisfy WCAG AA contrast.

---

## 5. Architecture, Maintainability & Code Hygiene

- [x] **Split `ContactSection` and `Footer`**
  - `pages/index.vue` (L7–L9) mounts `<ContactSection>` twice with `no-mentions` and `mentions-only`, and `components/ContactSection.vue` (L28–L37) duplicates the legal links markup for mobile vs. desktop.
  - **Fix:** Extract a dedicated `components/Footer.vue` component using responsive CSS classes instead of duplicated DOM blocks.

- [x] **Make `ServicesSection` data-driven and remove dead markup**
  - Remove the hidden `d-none` link list in `components/ServicesSection.vue` (L7–L15).
  - Define services in a typed array and render `<ServiceCard>` items via `v-for`.

- [x] **Clean up Vue & SCSS hygiene**
  - Remove redundant `import { defineProps } from 'vue'` in `components/ServiceCard.vue` (L24) and `components/ContactSection.vue` (L41) (`defineProps` is a built-in compiler macro in `<script setup>`).
  - Scope styles in `components/Header.vue` (L18) (`<style scoped>`) so `header`, `nav ul`, and `nav a` rules don't leak globally.
  - Rename misleading CSS custom property `--light-blue: #d6850c` in `assets/sass/app.scss` (L32) (it stores gold) and remove unused styles like `.text-yellow-gold-gradient` in `layouts/default.vue` (L31–L35).
  - Fix trailing comma in `.vscode/settings.json` (L2).

---

## 6. Package Manager Migration, Dependencies & Tooling

- [x] **Migrate package manager to `npm` (replacing `pnpm` / `yarn`)**
  - Note: The repository currently contains `yarn.lock`; if `pnpm` is also being used locally, standardize fully on `npm`.
  - **Fix:**
    - Remove `yarn.lock` (and any local `pnpm-lock.yaml` / `.npmrc` pnpm-specific settings).
    - Run `npm install` to generate and commit `package-lock.json`.
    - Optionally declare `"packageManager": "npm@<version>"` and `"engines": { "node": ">=20" }` in `package.json` to enforce consistency across environments.
    - Update any local scripts, deployment configs, or documentation to use `npm ci` / `npm run ...`.

- [x] **Upgrade outdated dependencies**
  - `package.json` is currently pinned to `nuxt: 3.0.0` (2022) and `sass: 1.54.5`.
  - **Fix:** Upgrade `nuxt`, `sass`, and `bootstrap` to current supported versions; move `nuxt-purgecss` to `devDependencies` (or remove it once Bootstrap partial imports are cleaned up).

- [x] **Clean up `package.json` scripts & add quality checks**
  - Change `"dev": "nuxt dev --host=0.0.0.0 -vvv"` (`package.json` L5) to standard `"nuxt dev"` (pass `--host` / `-vvv` only when needed).
  - Add `"typecheck": "nuxt typecheck"` and linting (`@nuxt/eslint`).
  - Add a basic CI workflow (install via `npm ci`, lint, typecheck, `npm run build` / `npm run generate`).
  - Complete `README.md` with setup/build/deploy instructions (using `npm`) and replace `# License: *TODO*`.
