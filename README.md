# Remain

**Fruit that remains.** Remain studies how local churches reach people, follow up with new believers, build relationships, and foster lasting Christian discipleship. John 15:16 grounds the initiative.

This repository contains the Phase 1 informational preview of [remain.church](https://remain.church). It uses Next.js App Router, strict TypeScript, Tailwind CSS, and Lucide icons. It has no user accounts, database, direct survey intake, or analytics.

## Develop locally

Use Node.js 24 LTS and npm. If you use nvm, run `nvm use` from the repository.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The public routes are `/`, `/participate`, `/method`, `/research`, `/about`, and `/privacy`.

```sh
npm run lint
npm run typecheck
npm run build
npm start
```

`npm start` serves the production build. During review, check all routes, internal links, keyboard navigation, and recruitment controls at desktop and mobile widths.

## Edit site content

- `content/site.ts` holds the brand, navigation, preview state, study descriptions, eligibility copy, recruitment statuses, and optional public participation URLs.
- `content/method.ts` holds the four biblical ministry functions.
- `content/research.ts` holds published references. Each entry needs a unique slug, title, author, publication year, original source URL, category, summary, methodology, and limitations.
- Keep `site.preview` enabled until public recruitment is approved. Each study also requires an approved recruitment status and an approved public URL before the site renders a participation link.

## Deploy on Vercel

1. Import `adamdragoon/remain` as a Next.js project in Vercel, using the repository root, Node.js 24.x, and the default build settings. Phase 1 requires no environment variables.
2. Review a Vercel Preview Deployment from the feature branch. Check the six routes, local fonts and imagery, preview metadata, and disabled survey actions. Use Vercel Deployment Protection if review access must be private.
3. After project-owner review, use the approved release workflow to deploy and configure the custom domain in Vercel. Follow the DNS records Vercel provides for `remain.church`.

Preview pages emit `noindex, nofollow`. Crawlers can read those directives, and preview robots configuration omits sitemap discovery. The sitemap endpoint lists canonical routes. Indexing directives do not restrict access.

## Project documentation

- [Agent context](AGENTS.md)
- [Development roadmap](docs/ROADMAP.md)
- [Brand guidelines](docs/BRAND.md)
- [Research standards](docs/RESEARCH.md)
- [Changelog](docs/CHANGELOG.md)
