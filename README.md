# Neelesh Agencies redesigned website package

## Included
- All 14 supplied HTML pages, renamed to their normal website filenames.
- Shared `design-system.css` for a consistent multi-colour, solid-colour visual system.
- Existing `style.css`, favicon asset, `robots.txt`, and `sitemap.xml`.
- `terms-and-conditions.html` compatibility copy for the URL already used by the e-stamp page.
- `favicon.png` compatibility asset for the existing favicon URL (generated from the supplied favicon artwork where conversion was available).

## Deploy
Upload the contents of this folder to the same website root where the current HTML pages are hosted. Keep the files together so every page can load `design-system.css`. Do not upload the folder as a nested directory unless you also intend to change the site's URL structure.

## Preservation checks performed
- Inline and external JavaScript blocks were compared before and after: unchanged.
- Existing HTML `id` and `name` attributes: unchanged.
- Existing `<img src>` values: unchanged.
- Duplicate IDs: none detected in the supplied HTML pages.
- CSS gradient functions: removed from the supplied HTML/CSS so the redesign uses solid colours.
- Existing page links and API/backend code were not intentionally rewritten.

## Important deployment note
This is a static frontend package. Backend services, API endpoints, authentication, payment gateway configuration, Apps Script endpoints, and hosting settings remain as supplied. A browser-based end-to-end test against your live backend was not run here, so test forms, payment flow, admin login, calculator outputs, and RD/passbook lookup on a staging deployment before replacing the live site.
