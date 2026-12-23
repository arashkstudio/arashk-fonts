# Test report and implementation inventory (23 December 2026)

## Inventory
**Already complete and preserved:** navigation, logo, hero composition, categories, library (grid/list, search, filters, sorting), font detail, playground, favorites, themes, installation guide, footer, lazy font loading, 55 font records.

**Improved:** hero description and primary button wording; comparison columns now include download links; social meta tags.

**Repaired:** damaged or outdated saved comparison data could leave fewer than two columns; duplicate saved favorites are now ignored.

**Newly implemented:** brand philosophy section; sitemap.xml and robots.txt; full type check in the deploy workflow.

**Blocked or unverified:** see "Not verified".

## Passed
- TypeScript strict check: 0 errors (React type declarations taken from the DefinitelyTyped and csstype repositories, outside npm).
- Production build (esbuild).
- Persian glyph, digit and joining check on all 55 families' Regular or default files.
- Chromium, with local copies of the font files served in place of the CDN: no horizontal overflow at 360, 390, 430, 768, 1024, 1280, 1440 px; search, filters, sorting, grid/list, favorites after reload, 2 to 4 comparison, playground selection and reset, theme after reload, mobile menu, weight 900 applied, failure notice when fonts are blocked, no page errors.
- Visual review of selected screens.

## Not verified
- `npm install` from a clean clone (package registry not reachable). The first GitHub Actions run is the real test.
- Live loading from fonts.googleapis.com and the fonts.google.com download links (hosts not reachable).
- Weights other than the default file were taken from metadata, not rendered one by one.
- Safari, Firefox and physical devices. No Lighthouse or axe audit.
- Public deployment: not done.

## Deliberate deviations and limits
- Muted text uses #8A879B instead of #777487, which falls below 4.5:1 contrast on the dark surfaces.
- esbuild, plain CSS and react-icons (Lucide set) instead of Vite and Tailwind.
- Hash routing: search engines see one page. On a GitHub project page, robots.txt sits in a subfolder, where crawlers do not read it; submit the sitemap in Search Console.
