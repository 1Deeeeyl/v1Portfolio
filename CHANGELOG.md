# Changelog

All notable changes to this portfolio are recorded here, newest first.
Each entry lists what changed, which files were added, changed or removed, and how it was tested.

## 2026-12-22 — Accenture role title

### Changed
- **Site:** the Accenture heading reads "Internship Trainee @ Accenture Technology Academy" (was "Intern @ Accenture Technology Academy"). Dates and bullets are unchanged.
- **Résumé PDF:** the role line under Accenture Technology Academy reads "Internship Trainee" (was "Intern"). Nothing else changed.

### Files
- Changed: `src/json/experience.json`, `public/pdf/Porciuncula-Randale-Resume.pdf`, `CHANGELOG.md`
- Added: none
- Removed: none

### Testing
- Lint clean, build succeeds; the built résumé file is byte-for-byte the new PDF.
- Résumé: one page, all six links still present; compared with the previous PDF, only the role title differs.

## 2026-12-22 — Role timeline at Elite Worldgroup and APEX GLOBAL

Both jobs began in a design role and moved to a development role part-way through. The site and the résumé now show that, with a date range for each role.

### Changed (site)
- **Elite Worldgroup:** the heading stays "Full-Stack Developer @ Elite Worldgroup", now dated August 2026 – Present, with a new line under it: "Previously UI/UX Designer, March 2026 – August 2026". (It read March 2026 – Present.)
- **APEX GLOBAL:** "Freelance UI/UX Designer and Front-End Developer" is now dated September 2025 – November 2025, with "Previously Freelance UI/UX Designer, May 2025 – September 2025" under it. (It read May 2025 – November 2025.)
- The bullets under both jobs are unchanged.
- An experience entry can now list earlier roles at the same company (`previousRoles` in `experience.json`); entries without it look the same as before.

### Changed (résumé PDF)
- **Elite Worldgroup** (March 2026 – Present) lists two role lines, each with its dates: Full-Stack Developer, August 2026 – Present, and UI/UX Designer, March 2026 – August 2026.
- **APEX GLOBAL** (May 2025 – November 2025) lists Freelance UI/UX Designer and Front-End Developer, September 2025 – November 2025, and Freelance UI/UX Designer, May 2025 – September 2025.
- To keep the two extra lines on one page, line spacing went from 1.23 to 1.2 and the top and bottom page margins from 36pt/32pt to 34pt/28pt. No wording changed.

### Files
- Changed: `src/json/experience.json`, `src/components/jobs/Jobs.jsx`, `src/components/experience/Experience.jsx`, `public/pdf/Porciuncula-Randale-Resume.pdf`, `CHANGELOG.md`
- Added: none
- Removed: none

### Testing
- Lint clean, build succeeds; the built résumé file is byte-for-byte the new PDF.
- Résumé: one page, all six links still present, preview checked by eye.
- Site: the Experience section checked by eye in the built site at desktop width (1280px) and phone width (390px); the new line wraps cleanly on the phone and the other two jobs are unchanged.

## 2026-12-18 — Résumé and site brought into line

Follow-up to the entry below: the differences found between the site and the résumé are now settled.

### Changed (résumé PDF)
- **APEX GLOBAL added:** Freelance UI/UX Designer and Front-End Developer, May 2025 – November 2025, with two bullets (responsive client websites in Figma and Framer; working with clients, GoHighLevel integration, launching each site). It sits between Elite Worldgroup and iPhiTech.
- **iPhiTech start date:** August 2023 → July 2023.
- **AI quality-check bullet reworded:** "Created a quality-assurance workspace with an in-browser PDF viewer, review marks, and document search, and integrated a teammate’s AI quality-check agent into it after a security audit."
- The résumé had no editable source (it was a PDF printed from a web page that no longer exists), so it was rebuilt as `resume/resume.html` in the workspace, outside this repo, and printed to PDF. Same fonts, sizes and layout; line spacing is a hair tighter (1.25 → 1.23) so the extra role still fits on one page. All other wording is unchanged.

### Changed (site)
- **iPhiTech** now reads "iPhiTech IT and Digital Solutions" (date stays July 2023 – November 2023).
- **Accenture role** reads "Intern" (was "Internship"), so the heading says "Intern @ Accenture Technology Academy".
- **Elite Worldgroup, second bullet:** "Develop AI-powered quality checks and workflow automations…" → "Integrated a teammate’s AI quality-check agent after a security audit, and built workflow automations, like auto-generated documents and email notifications, that cut manual work for the team, taking each feature from plan to production." The site and the résumé now make the same claim.

### LinkedIn (settled in a second push the same day)
- The correct profile is `linkedin.com/in/randale-p`, confirmed by the owner. The site already linked to it. The résumé printed `linkedin.com/in/r-porciuncula`; its link and printed text now use `randale-p`.

### Files
- Changed: `public/pdf/Porciuncula-Randale-Resume.pdf` (rebuilt résumé), `src/json/experience.json`, `CHANGELOG.md`
- Added: none in this repo (`resume/resume.html` and `resume/Porciuncula-Randale-Resume-2026.pdf` are in the workspace folder beside it)
- Removed: none

### Testing
- Résumé: one page; text compared sentence by sentence with the previous PDF, and only the edits above differ; all six links (email, LinkedIn, GitHub, portfolio ×2, OtoFocus) still present, with LinkedIn pointing to `randale-p`; preview checked by eye against the original.
- Site: lint clean, build succeeds; the built page shows the new company name, role title and bullet, and the built résumé file is byte-for-byte the rebuilt PDF.

## 2026-12-18 — New résumé (2026) and company name

### Changed
- **Résumé:** "My Résumé" now opens the 2026 résumé (Full-Stack Developer at Elite Worldgroup, with the Memo work, updated skills and projects). The link address is unchanged (`/pdf/Porciuncula-Randale-Resume.pdf`), so links already shared keep working.
- **Experience:** the current role's company now reads "Elite Worldgroup" (was "Elite Translations (Elite Worldgroup Inc.)"), matching the résumé.

### Checked, not changed
The site was compared against the new résumé. These differ and were left as they are, pending a decision:
- LinkedIn: the site links to `linkedin.com/in/randale-p`; the résumé prints `linkedin.com/in/r-porciuncula`.
- iPhiTech: the site says "iPhiTech", July 2023 – November 2023; the résumé says "iPhiTech IT and Digital Solutions", August 2023 – November 2023.
- Accenture role title: "Internship" on the site, "Intern" on the résumé.
- The APEX GLOBAL freelance role (May 2025 – November 2025) is on the site but not on the résumé.
- The site says "Develop AI-powered quality checks"; the résumé says a coworker's AI quality-check agent was integrated.

### Files
- Changed: `public/pdf/Porciuncula-Randale-Resume.pdf` (replaced with the 2026 résumé), `src/json/experience.json`, `CHANGELOG.md`
- Added: none
- Removed: none

### Testing
- Lint clean, build succeeds.
- The built site's résumé file is byte-for-byte the new PDF, and the built page shows "Elite Worldgroup" with no leftover "Elite Translations".
- Links printed on the résumé checked: the portfolio, OtoFocus and GitHub load. LinkedIn refuses automated checks, so neither profile address could be confirmed.

## 2026-12-02 — Interface review fixes (accessibility, contrast, copy)

From a full interface review (accessibility, layout, writing, typography, colour, UI, motion).

### Fixed
- **Nav links work with the keyboard.** They were `react-scroll` links with no `href`, so Tab skipped them. They are now real links (`#about`, `#experience`, `#projects`): reachable by Tab, openable in a new tab, and they still scroll smoothly and land 100px from the top. The highlighted section is tracked with an IntersectionObserver instead of a scroll listener. The `react-scroll` dependency is removed.
- **Waving hand** no longer becomes an empty, unnamed Tab stop (a side effect of tap-to-wave); it's decorative and hidden from keyboard and screen readers.
- **Readable contrast** (WCAG 4.5:1): inactive nav labels slate-500 → slate-400 (3.7 → 6.9:1); project tags lightened within their own hue: TypeScript #1976d2 → #63A2E0, Vite #9575CD → #AA91D7, MongoDB #589636 → #78AA5C, Node.js #3c873a → #75AA73 (all now ≥ 4.6:1).
- **"Source Code Only" project images** linked to expired demo apps; they now open the GitHub repo. Each project link now has an accurate, unique name for screen readers ("Live Demo: OtoFocus", "Source Code for OtoFocus") instead of "Opens Live Demo" on every card.
- **Images:** the 11 tech logos had no alt text (screen readers read out the file data); they're now marked decorative, as are the pin and envelope emoji.
- **Résumé link** is announced by its visible text, "My Résumé" (was "Opens résumé.").
- **Text weight:** tech card descriptions and the footer used weight 200 at 13–16px; now 400 so they stay legible.
- **Offline Framer projects:** the Apex Global (`goapexglobal.com`, Framer "Site Not Found") and One Lab (`onelabagency.com`, domain no longer exists) demos are offline and have no code repo. Both cards stay as portfolio pieces, end with "(Site no longer live)", and their screenshot is no longer a link. They also pointed to the Basic To-Do repo by mistake as their source code; cleared. Relinking them is a pending task (`plan-2026-12-02-framer-sites.md` in the workspace).
- **Project links now follow one rule:** a live demo opens the demo; an expired demo opens its GitHub code; neither means the screenshot isn't a link. All 9 remaining links checked and loading.

### Changed (copy)
- One Lab description reworded so it doesn't read as APEX Global's own site: "A sample agency website I built in Framer for APEX Global, showing their clients the kind of animated, responsive sites the agency can deliver."
- "MonggoDB" → "MongoDB", "Typescript" → "TypeScript" on project tags.
- React and Supabase tags use the same colours as their logos in Technologies (#58C4DC, #3ECF8E).
- Footer "Inspired from" → "Inspired by"; curly apostrophes in "I’m" and "Chiang’s"; date ranges use an en dash (May 2025 – November 2025); consistent "(Supabase project expired)"; missing full stop on the last internship bullet.

### Files
- Changed: `package.json`, `package-lock.json` (removed `react-scroll`), `src/components/nav/Nav.jsx`, `src/components/aboutMe/AboutMe.jsx`, `src/components/experience/Experience.jsx`, `src/components/projects/Projects.jsx`, `src/components/header/Header.jsx`, `src/components/links/Links.jsx`, `src/components/toolsUsed/ToolsUsed.jsx`, `src/components/footer/Footer.jsx`, `src/components/projectCard/ProjectCard.jsx`, `src/components/projectCardElements/ProjectCardElements.jsx`, `src/json/experience.json`, `src/json/project.json`, `CHANGELOG.md`
- Added: none
- Removed: none

### Testing
- Interface audit in Chrome: keyboard Tab walk reaches all 25 controls in order with a visible focus ring and an accurate name; 0 text contrast failures (every text node measured against its rendered background); 0 images without alt; no thin text under 18px; no horizontal scrolling at 320, 375, 720 (= 200% zoom), 768, 900 or 1024px.
- Nav: correct section highlighted on load and while scrolling to each section; keyboard Enter on a nav link jumps to its section (100px from the top); with reduced motion the jump is instant.
- Site smoke test, the 21 behaviour checks and the tech-card hover test (11/11): all passed. Lint clean, build succeeds. Frame pacing unchanged (0% dropped on scroll).

## 2026-12-02 — Content: current role, About Me, title

### Changed
- **Experience:** added the current role at the top: Full-Stack Developer @ Elite Translations (Elite Worldgroup Inc.), March 2026 - Present, with two bullets (internal web apps with Next.js, TypeScript and Supabase; AI-powered quality checks and workflow automations).
- **About Me:** first paragraph now reads "former UI/UX designer turned full-stack developer" and describes building web apps end to end. The hobbies paragraph is unchanged.
- **Header title:** "Front-End Developer" → "Full-Stack Developer", to match the current role.

### Removed
- The "I am currently learning Node.js, Express.js, and MongoDB." line under Technologies I Work With.

### Files
- Changed: `src/json/experience.json`, `src/components/aboutMe/AboutMe.jsx`, `src/components/header/Header.jsx`, `CHANGELOG.md`
- Added: none
- Removed: none

### Testing
- `npm run lint` clean, `npm run build` succeeds.
- Site smoke test and the 21 behaviour checks: all passed.
- Checked the new Experience entry and About Me paragraph on desktop and phone: they render cleanly, and the long company name wraps neatly.

## 2026-12-02 — Smooth 60fps scrolling on phones, 94% lighter images

### Changed
- **Project screenshots** resized to 1200px wide (the largest they're ever shown, on a high-resolution screen) and converted to WebP: 3,057 KB → 168 KB total. They load faster and are quicker to draw while scrolling.
- **Removed blur effects that changed nothing visible** but cost the graphics chip work on every frame: the full-screen blur layer behind the page, and the "frosted glass" blur on the 11 tech cards and 6 project cards. Both sat on top of the plain background/glow, so blurring it made no difference (screenshots identical to within 6/255 on a single colour channel). The project-image overlay now blurs only while it's hovered (it was blurring while invisible). The frosted sticky section headers on phones are kept; they blur real text.

### Files
- Added: `src/assets/images/projects/apexglobal.webp`, `basictodo.webp`, `login.webp`, `onelab.webp`, `OtoFocus.webp`, `YelpCamp.webp`
- Removed: `src/assets/images/projects/apexglobal.png`, `basictodo.png`, `login.png`, `onelab.png`, `OtoFocus.png`, `YelpCamp.png`
- Changed: `src/json/project.json` (image names), `src/components/projects/Projects.jsx` (loads `.webp`), `src/components/blob/Blob.jsx`, `src/components/toolsUsed/ToolsUsed.jsx`, `src/components/projectCard/ProjectCard.jsx`, `CHANGELOG.md`

### Testing
Measured with Chrome's frame data (the same data DevTools uses), real GPU, 3 runs each, median.
- Fast flick through the projects on a phone (CPU slowed 4×): frames showing blank, not-yet-drawn patches **43 → 2**; image decode time 272ms → 75ms; dropped frames 0.
- At normal CPU speed: desktop scroll, cursor glow, card hovers and phone scroll all drop **0%** of frames.
- Screenshots before vs after: identical at rest and on hover except inside the project screenshots (resizing; average difference under 1/255). Checked a project image side by side: same quality.
- Site smoke test, tech-card hover test (11/11) and the 21 behaviour checks: all passed. Lint clean, build succeeds.
- Considered and not done: Lenis smooth scrolling. It replaces the browser's own scrolling (which runs separately from the page's code) with JavaScript on the main thread, so any hiccup would stutter the scroll; phones and trackpads wouldn't benefit.

## 2026-12-02 — Motion polish (animation review)

From a review of every animation against Emil Kowalski's design-engineering guidelines.

### Changed
- **Cursor glow is now smooth.** It was a 300px circle with a 300px CSS blur, re-blurred on every frame it moved: 29–52% of frames were late on a throttled (mid-range) CPU. It is now a gradient drawn once to match that blur, on its own GPU layer: 1–2% late frames. Looks the same (average pixel difference under 1/255).
- **Respects "reduce motion".** For visitors whose device asks for less motion: the hand doesn't wave, the glow doesn't follow the cursor, scrolling jumps instead of gliding, and project images don't zoom. Colour hovers still work.
- **Hover effects only on devices that can hover.** On phones, a tapped project image no longer stays zoomed under the "Live Demo" overlay, and tech cards no longer keep their coloured border after a tap.
- **Nav indicator** grows with a transform instead of animating its width and letter-spacing, so it no longer re-lays out the page every frame. Looks the same at rest and on hover; the active label no longer widens its letter-spacing.
- **Fixed:** the "EXPERIENCES" nav label always had wider letter-spacing than the other two (missing `group-hover:`). The three nav links are now one list, so they can't drift apart again.
- **Easing and timing:** colour hovers use `ease` and only transition colours (was `transition-all ease-in-out` in 19 places). Moving things use a strong ease-out curve. Project image zoom 110% → 105% and 300ms → 250ms; overlay fade 300ms → 200ms; pointing finger 300ms → 200ms.
- **Motion library** `motion` 11 → 14 (hardware-accelerated transforms), imported from `motion/react` (the code imported `framer-motion`, which wasn't in `package.json`).

### Added
- **Press feedback:** the Source Code button, Résumé link, email link, social icons and nav links shrink slightly (97%) while pressed.
- **Waving hand** also waves when tapped or clicked (phones can't hover).
- **Phone polish:** no grey flash when tapping links; the phone's browser bar matches the site's dark blue (`theme-color`).

### Fixed (not animation)
- Every project screenshot had the alt text "OtoFocus website image"; each now says "Screenshot of <project>".
- Project screenshots loaded after the page rendered and popped in; they are now part of the first render.

### Files
- Changed: `tailwind.config.js`, `index.html`, `package.json`, `package-lock.json`, `src/index.css`, `src/container/Container.jsx`, `src/components/blob/Blob.jsx`, `src/components/header/Header.jsx`, `src/components/nav/Nav.jsx`, `src/components/links/Links.jsx`, `src/components/toolsUsed/ToolsUsed.jsx`, `src/components/projectCard/ProjectCard.jsx`, `src/components/projectCardElements/ProjectCardElements.jsx`, `src/components/projects/Projects.jsx`, `src/components/aboutMe/AboutMe.jsx`, `src/components/footer/Footer.jsx`, `CHANGELOG.md`
- Added: none
- Removed: none

### Testing
- `npm run lint` clean, `npm run build` succeeds, `npm audit` 0 vulnerabilities.
- Site smoke test (desktop + mobile, production build and dev server): all passed. Tech-card hover test: 11/11.
- Screenshots before vs after with the page at rest: mobile identical; desktop differs only in the nav labels' letter-spacing.
- Frame pacing with the cursor moving (Chrome, CPU throttled 4×), 3 runs: 1–2% late frames (was 29–52%).
- 21 behaviour checks, all passed: glow follows cursor; nav line/label positions match the old design at rest (15px, +23px) and on hover (75px, +83px); press feedback on button, Résumé and GitHub icon (scale 0.97); image zoom 1.05; images load with correct alt text; hand waves on press; with reduced motion the hand, glow, smooth scroll and image zoom are off while colour hovers still work; on a phone, card and overlay hovers don't stick after a tap; theme-color and transparent tap highlight present.
- Still worth checking on a real phone: tap feel and the browser-bar colour.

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
