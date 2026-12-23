# Test report (23 December 2026)

Live site: https://arashkstudio.github.io/arashk-fonts/

Current results for every push are on the `qa-reports` branch.

## Passed (run 51367677779, GitHub Actions)
- Clean install, TypeScript strict check, production build.
- 55 of 55 families: catalogue listing (Thabit: official source folder), and Persian letters and digits in the served file at every listed weight.
- Live site in Chromium, Firefox and WebKit: 144 checks, 0 failures. Widths 320, 375, 390, 430, 768, 1024, 1280, 1440 px; no overflow or console errors; search, filter, sort, favorites, comparison, playground, theme and deep link at 390 and 1440 px; all 55 families render at 1440 px; sitemap, robots, social image and canonical URL.

## Choices
- Cairo and Cairo Play weight 1000 is omitted: the served file has no Persian glyphs.
- Muted text is #8A879B (not #777487) for contrast.
- Built with esbuild, plain CSS and react-icons (Lucide set).

## Not verified
- Physical iPhone or Android devices. WebKit on Linux is not the same as Safari on iOS.
- Download buttons were checked by address and catalogue listing, not by downloading each family.
- No Lighthouse or axe audit. The social preview was not tried on a social network.

## Known limits
- Hash routing: search engines see one page.
- robots.txt under a project path is not read by crawlers; submit the sitemap in Google Search Console.
