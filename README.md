# ian-micallef.com

Portfolio site for Ian Micallef. Built with [Astro](https://astro.build), hosted on Cloudflare Pages.

## How it fits together

- **GitHub** stores the code and its full history. Every push to `main` triggers a deploy.
- **Cloudflare Pages** builds the site (`npm run build`) and serves the `dist/` folder.
- **Domain** stays registered at GoDaddy; DNS points at Cloudflare at launch.

## Working on it locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # production build into dist/
```

## Where things live

| What | Where |
|---|---|
| Design tokens (type, color, spacing) | `src/styles/tokens.css` |
| Page shell (head, header) | `src/layouts/Base.astro` |
| Case studies | `src/content/work/*.md` (copy `_template.md`) |
| Public case study URLs | `/work/<file-name>` |
| Password-protected studies | `/private/<file-name>` (set `protected: true`) |
| Password gate | `functions/_middleware.js` |
| Static files (images, video, favicon) | `public/` |

### Case study flags

- `unlisted: true` — page exists but stays off the homepage and is noindexed (BBH, Trestique).
- `protected: true` — page moves behind the password gate (Wells Fargo).

## Cloudflare Pages settings

- Framework preset: **Astro**
- Build command: `npm run build`
- Output directory: `dist`
- Secret: `PORTFOLIO_PASSWORD` (Settings → Variables and Secrets)

Cloudflare's per-file limit is 25 MB. Larger videos go to Cloudflare R2 and are linked from there.
