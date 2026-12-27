---
name: seo-content-check
description: Checks AFAQO metadata, share images, structured data, sitemap and public claims before release. Use when adding or editing a page, case study, service or company fact.
---

# SEO and Claims Check

Follow the Command & Permission Policy in `GEMINI.md`. Report first. Change files only within an approved scope.

## Procedure

1. Every public page builds its metadata with `pageMetadata()` from `src/lib/seo.ts`. A page-level `openGraph` object replaces the layout's object, so never write one by hand.
2. Titles and descriptions are unique. The canonical path ends with `/`.
3. Share images live in `public/images/social/`, as JPEG, 1200 px wide, under 300 KB. Resize approved masters only.
4. Structured data uses `JsonLd` and the node helpers in `src/lib/seo.ts`. Include only facts visible on the site. Never add ratings, addresses, clients or dates without evidence.
5. A new public route is added to `src/app/sitemap.ts`. A hidden route stays out and keeps `noindex`.
6. New images have run through `npm run optimize-images`, and the page loads AVIF or WebP.
7. Compare every project fact with `docs/sales-ready-v1/AFAQO_CLAIMS_VERIFICATION_REGISTER.md` and the company profile PDF. Add new claims to the register. Mark unsupported ones `NEEDS VERIFICATION`.
8. Case study slots without approved media stay as `awaitingImage()`. Never fill them with generated or unrelated media.

Report each issue with its route, file, evidence and smallest fix.
