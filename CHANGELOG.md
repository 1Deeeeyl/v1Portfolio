# Changelog

All notable changes to this portfolio are recorded here, newest first.
Each entry lists what changed, which files were added, changed or removed, and how it was tested.

## 2026-12-02 — Fix hover colours in "Technologies I Work With"

### Fixed
- **Next.js and TypeScript cards had no hover effect.** Each card's hover colour was looked up by its title, and the lookup was spelled `"Next.JS"` and `"Typescript"` while the cards (`src/json/tech.json`) say `"Next.js"` and `"TypeScript"`. No match meant no hover classes (the card's class list literally contained the word `undefined`).
- Colours are now looked up by each tool's `logo` id in `tech.json` (e.g. `NextJSLogo`), the same id that picks the logo image. Logo and hover colour live in one entry per tool, so renaming a title can't break the hover again.
- **Supabase** hover colour corrected from `#42D388` to `#3ECF8E`, the actual green in its logo.
- **Framer** glow colour corrected from `rgba(225,225,225)` to `rgba(255,255,255)` to match its white border (typo).

### Files
- Changed: `src/components/technologies/Technologies.jsx`, `CHANGELOG.md`
- Added: none
- Removed: none

### Testing
- Hovered all 11 cards in Chrome (1440px) and read the computed border and glow: before the fix, Next.js and TypeScript stayed grey with no glow; after, all 11 show a border and glow in their logo's colour.
- Checked each hover colour against the colours in its logo SVG (`src/assets/svg/icon/`).
- `npm run lint`: clean. `npm run build`: succeeds. Full site smoke test (desktop + mobile): all checks passed.

## 2026-12-01 — Security upgrades, lint fix, Node pin

### Changed
- **Security:** upgraded dependencies to clear every `npm audit` finding (9 → 0).
  - `react-router-dom` 6.28.0 → 7.18.7 (major). Fixes open-redirect and SSR advisories in React Router. No code changes needed; the site only uses `BrowserRouter`, `Routes`, `Route` and `Navigate`.
  - `vite` 5.4 → 8.4.0 (major) and `@vitejs/plugin-react` 4.3 → 6.3.0. Fixes the esbuild dev-server advisory and Vite's own advisories. `vite.config.js` unchanged.
  - `tailwindcss` 3.4.14 → 3.4.19 (still v3, config unchanged). Drops the vulnerable `glob` dependency.
  - `eslint-plugin-react` 7.37.2 → 7.37.5. Pulls patched `minimatch` / `brace-expansion`.
- **Footer:** escaped the apostrophe in "Brittany Chiang's" (`&apos;`, fixes the only `npm run lint` error) and fixed the typo "Wesbite" → "Website".

### Added
- `.nvmrc` pinning Node 22, because Vite 8 needs Node 20.19+ or 22.12+. Cloudflare Pages reads this file to choose the build's Node version.
- `CHANGELOG.md` (this file).

### Files
- Added: `.nvmrc`, `CHANGELOG.md`
- Changed: `package.json`, `package-lock.json`, `src/components/footer/Footer.jsx`
- Removed: none

### Testing
- `npm audit`: 0 vulnerabilities. `npm run lint`: clean. `npm run build`: succeeds with no warnings.
- Browser smoke test (Chrome, desktop 1440px and mobile 390px) against both the production build and the dev server: page loads, all three sections (About, Experience, Projects) and the footer render, each desktop nav link scrolls to its section, an unknown URL redirects to `/`, and there are no console errors or failed requests. All passed.
- Full-page screenshots before and after the upgrade: the only differing pixels are the "Website" typo fix in the footer.
