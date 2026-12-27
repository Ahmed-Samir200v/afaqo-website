# AFAQO Website

Corporate website for [afaqo.tech](https://afaqo.tech). Next.js App Router, exported as static files and hosted on GitHub Pages.

## Develop

```bash
npm install
npm run dev
```

Open http://localhost:3000. Before a pull request, run `npm run lint` and `npx tsc --noEmit`.

## Publish

A push to `master` builds and publishes the site through `.github/workflows/deploy.yml`. There is no staging step.

## Where things are

| Path | Content |
|---|---|
| `src/content/` | Copy and project data |
| `src/lib/seo.ts` | Page metadata, share images, structured data |
| `public/images/` | Approved masters. Run `npm run optimize-images` after adding one |
| `GEMINI.md`, `.agents/` | Working rules |

## Contact form

Without configuration the form opens the visitor's email app. To submit directly, set `NEXT_PUBLIC_CONTACT_ENDPOINT` at build time to an HTTPS address that accepts a JSON `POST`. The value is public, so never put a secret in it.
