# ZenithEngineWeb

Official website of **Zenith Engine** (0.9-beta): landing, downloads and documentation.

Static site built with **Astro + Starlight**, deployed on Vercel at
`https://zenith-engine.vercel.app`.

## Status

- **Phase 1 (done):** Astro + Starlight skeleton, custom dark theme inspired by
  the icon (obsidian, white of the «Z» and gizmo axes red/green/blue), complete
  landing and initial documentation page.
- **i18n (done):** English as main language at root (`/`) and Spanish at
  `/es/`, with language selector on the landing (desktop and mobile menu) and
  in the documentation. The language selection is persisted in IndexedDB and
  restored when you come back.
- **Phase 2 (pending):** sync GameNgine documentation (`docs/*.md` + README)
  and split `DECISIONES.md` into index + pages.
- **Phase 3 (pending):** downloads page with `releases.json` (latest version
  highlighted + history).
- **Phase 4 (pending):** polish, own OG image, accessibility and 404.

## Commands

```powershell
npm install        # install dependencies
npm run dev        # dev server (http://localhost:4321)
npm run build      # static build in dist/
npm run preview    # preview the build
```

## Structure

```text
astro.config.mjs          # Astro + Starlight config (site, sidebar, theme)
public/
  favicon.svg             # brand icon (the «Z» with 3D axes; zenith.svg)
  favicon.ico             # favicon 16–256 px, regenerated from favicon.svg
  fonts/                  # Inter Regular/SemiBold + OFL (copied from GameNgine)
  screenshots/            # gallery screenshots (GameDitor editor + real gn-app renders)
src/
  components/
    Icon.astro            # line icons for the landing
    Logo.astro            # brand with wordmark
    landing/              # Nav, Hero, Stats, Features, CodeShowcase, Gallery, Cta, Footer
    starlight/            # ThemeProvider (fixed dark theme) and empty ThemeSelect
  content/docs/docs/      # documentation in English (Starlight) — Phase 2 generates it from GameNgine
  content/docs/es/docs/   # documentation in Spanish
  data/
    site.ts               # external links, version, download
    gallery.ts            # gallery screenshot list
  i18n/translations.ts    # languages and all landing texts (es + en)
  layouts/BaseLayout.astro # <head>, SEO, hreflang, nav and footer of the landing
  pages/index.astro       # landing in English (/)
  pages/es/index.astro    # landing in Spanish (/es/)
  scripts/
    lang.js               # language persistence in IndexedDB and redirection
  styles/
    theme.css             # tokens + @font-face (shared)
    landing.css           # landing styles
    docs-theme.css        # Starlight theme
```

## Where to edit

- **Links, version and download:** `src/data/site.ts`. Download points directly
  to GitHub Releases:
  `https://github.com/zzRinexD/ZenithEngine/releases/download/v0.9.0-beta/ZenithEngine-0.9-beta-win64.zip`.
- **Texts and languages:** `src/i18n/translations.ts`. The `en` dictionary is
  typed as `typeof es`, so TypeScript warns if a translation is missing. The
  language selector is in `Nav.astro` (desktop + mobile); in the documentation
  it is provided by Starlight (`locales` in `astro.config.mjs`). To add a
  language: add it to `languages`, create its dictionary, register its docs in
  `astro.config.mjs` and add `src/pages/<code>/index.astro` and
  `src/content/docs/<code>/docs/index.mdx`.
- **Language persistence:** `src/scripts/lang.js` saves the selection in
  IndexedDB (`zenith_lang`) and redirects to the saved language on page load.
- **Gallery:** `src/data/gallery.ts` + images in `public/screenshots/`. The
  text for each screenshot is in `translations.ts` (`gallery.items`). The grid
  adapts to any number of screenshots.
- **Colors, typography and logo motifs:** `src/styles/theme.css` defines the
  tokens (obsidian `#08080a`, white and gizmo axes: red `#ff3b5c` X, green
  `#00e676` Y and blue `#2979ff` Z). The landing (`landing.css`) translates the
  icon into UI: red/green/blue orbital rings around the hero and the CTA, three
  axis dots in eyebrows, pills and chips, red→green→blue edges in stats, CTA and
  footer, cards and axis-colored scripting checks, primary white button like the
  «Z» and squircle corners on the icon. Documentation (`docs-theme.css`) shares
  the palette and Z axis blue accent.
- **Documentation:** `astro.config.mjs` (sidebar and languages) and
  `src/content/docs/docs/` (English) / `src/content/docs/es/docs/` (Spanish).

## Deployment on Vercel

1. Import the `ZenithEngineWeb` repository in Vercel (project `zenith-engine`).
2. Framework preset: **Astro**. Build: `npm run build`. Output: `dist/`.
3. No environment variables: the site is 100 % static and does not call the
   GitHub API at runtime.

## Credits

- Typeface **Inter** (SIL Open Font License 1.1, see `public/fonts/OFL.txt`).
- Brand icon: `zenith.svg` → `public/favicon.svg` and `zenith.ico` →
  `public/favicon.ico` (the white «Z» with the 3D axes), used as landing and
  documentation logo and as favicon. So it reads larger at small sizes, the SVG
  is cropped to the squircle (`viewBox="30 30 452 452"`) with the inner group
  scaled 1.50×, and the ICO was regenerated from that SVG at seven sizes (16,
  24, 32, 48, 64, 128 and 256 px, PNG entries).
- Gallery screenshots: `editor-gameditor.webp` is a real capture of GameDitor;
  the rest are real renders from the golden tests of `gn-app` in
  [GameNgine](https://github.com/zzRinexD/ZenithEngine). The editor capture is
  also used in the hero.
