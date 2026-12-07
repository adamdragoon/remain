# Remain

**Fruit that remains.** Remain is an independently developed ministry research initiative founded by Adam Dragoon from within Christian Fellowship Ministries. It serves local churches as they reach souls, establish converts, make disciples, and prepare workers for church planting and world evangelism. Its guiding principle is **Strengthen the vision we have inherited.** See [Remain foundations](docs/REMAIN_FOUNDATIONS.md).

This repository contains the public research website at [remain.church](https://remain.church). It uses Next.js App Router, strict TypeScript, Tailwind CSS, and Lucide icons. Open studies link to their Google Forms responder pages. The site does not collect survey responses directly.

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

- `content/site.ts` holds the brand, navigation, study descriptions, eligibility copy, recruitment statuses, and optional public participation URLs.
- `content/method.ts` holds the four biblical ministry functions.
- `content/research.ts` holds published references. Each entry has a permanent catalog identifier, bibliographic and methodological details, source links, findings and limitations where known, data and licensing notes, and a separately labeled possible Remain application.
- Each study needs an approved recruitment status and public respondent URL before the production site renders its participation link. Set `VERCEL_ENV=production` at local build time to reproduce production behavior.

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
- [Product requirements](docs/PRODUCT.md)
- [Mobilization and proposed metrics](docs/MOBILIZATION.md)
- [Evidence standards and acquisition backlog](docs/EVIDENCE-STANDARDS.md)
- [Changelog](docs/CHANGELOG.md)
