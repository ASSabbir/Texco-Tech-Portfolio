# TeXco Tech website (frontend demo)

Next.js (App Router) + TypeScript + Tailwind CSS v4 + GSAP + next-intl. English at `/en`, Bangla at `/bn`.
No backend, database or API.

## Install and run
Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev          # http://localhost:3000
```

Production:
```bash
npm run build
npm start
```

Checks: `npm run typecheck`, `npm run lint`.

## Photos (Unsplash)
`npm run dev` and `npm run build` first run `scripts/fetch-photos.mjs`. With `UNSPLASH_ACCESS_KEY` in `.env.local` (included) and a connection, it fills empty image slots and records them in `src/data/photos.json`. Without them the bundled images are used.

| Command | Does |
| --- | --- |
| `npm run photos` | fill empty slots |
| `npm run photos -- industries/denim` | swap one photo for the next candidate |
| `npm run photos -- --reset` | pick all again |

Slot names are the file paths under `public/images` without `.jpg`. A demo Unsplash key allows 50 requests an hour; a full run uses about 48. If it stops early, run it again an hour later. Commit `photos.json` so deployments use the same photos. Founder portraits and swatch illustrations are never replaced.

To use your own photo, replace the file in `public/images` and delete that slot from `photos.json`. An empty slot is filled again on the next run, so remove it from `SEARCHES` in the script too.

## Environment variables (optional)
| Name | Default | Purpose |
| --- | --- | --- |
| `UNSPLASH_ACCESS_KEY` | in `.env.local` | Photo fetch only. Never sent to the browser. |
| `NEXT_PUBLIC_SITE_URL` | `http://localhost:3000` | Canonical URLs, sitemap, Open Graph. **Set this before deploying**, then rebuild. |
| `NEXT_PUBLIC_ALLOW_INDEX` | unset | The demo is `noindex`. Set `true` at launch. |

## Where to edit
| What | File |
| --- | --- |
| Colours | `src/styles/globals.css` |
| Company facts, WhatsApp number, brands, partners | `src/data/company.ts` |
| Categories, products | `src/data/categories.ts`, `src/data/products.ts` |
| Services, industries, news | `src/data/` |
| Interface labels | `messages/en.json`, `messages/bn.json` |
| Page copy | the page or section file (`x("English", "বাংলা")`) |
| Images | `public/images/` (replace with the same file names) |
| Logo | `public/brand/logo.svg`, `src/app/icon.svg`, `src/components/ui/Logo.tsx` |

`scripts/generate_images.py` re-creates the demo imagery (needs Python, numpy, Pillow). It overwrites `public/images`, so do not run it after adding real photos.
