# Changelog

All notable changes to this portfolio are recorded here, newest first.
Each entry lists what changed, which files were added, changed or removed, and how it was tested.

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
