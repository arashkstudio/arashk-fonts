# ARASHK FONTS

«فونت مناسب، هویت متفاوت.» A Persian-first (RTL) font discovery and preview site by **Arashk Iranmanesh**.

## Run
Requires Node 20+.

    npm ci
    npm run dev        # http://localhost:5173, reload after edits
    npm run build      # static site in dist/
    npm run typecheck

## Deploy
Live address: https://arashkstudio.github.io/arashk-fonts/

One-time setup: repository Settings → Pages → Source → **GitHub Actions**.

Every push to `main` type-checks, builds, runs browser tests, checks all fonts against the live font service, deploys, then tests the public site in Chromium, Firefox and WebKit. Reports are written to the `qa-reports` branch.

## Structure
    src/data/        font records and category/style labels
    src/lib/         hash router, persisted stores, lazy font loader, helpers
    src/components/  header, footer, logo, cards, shared controls
    src/pages/       one file per page
    src/styles/      design tokens and all CSS

## Font data
55 families, taken from the metadata in the google/fonts repository (December 2026). Each one's font file was checked for the Persian letters, Persian digits and joining features (`scripts/verify_fonts.py`). Left out for missing glyphs: Alkalami, Amiri Quran, Readex Pro, Ruwudu, Tajawal. The two Noto "UI" variants were also left out.

Coverage was checked on the Regular (or default variable) file. Categories, traits and descriptions are editorial choices. Every push checks each family against the public catalogue and the live font files. Thabit has no catalogue page, so its button opens its folder in the official google/fonts repository.

No font files are hosted; previews load from the font CDN. To add a family, verify it first, then add a record to `src/data/fonts.ts`.

## Known limits
- Built with React, TypeScript, esbuild, plain CSS and Lucide icons (via react-icons), not Vite or Tailwind.
- Hash routing works on any static host, but search engines treat the site as one page.
- Previews need access to fonts.googleapis.com and fonts.gstatic.com; a notice appears when a family fails to load.
