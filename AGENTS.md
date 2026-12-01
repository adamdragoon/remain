# Remain project context

Remain is a Christian church research, discipleship, and future church management platform. The brand is Remain, the wordmark is lowercase **remain.**, the domain is **remain.church**, and the tagline is **Fruit that remains.** John 15:16 is the foundational Scripture. The GitHub repository is `adamdragoon/remain`. Vercel is the intended hosting provider.

Our mission is to help local churches reach people, establish relationships, follow up with new believers, and develop lasting Christian discipleship through biblical principles and empirical research. Remain Research conducts original research. Remain Method develops a practical ministry framework. Remain Software is a future subscription platform for follow-up and discipleship.

## Current scope

Phase 1 establishes the six-route public research website and brand identity. The site remains an informational preview until public recruitment is approved. The approval process and original research administration are outside this application. Future phases are described in [docs/ROADMAP.md](docs/ROADMAP.md).

- Use Next.js App Router, strict TypeScript, Tailwind CSS, Lucide, npm, and the Node version in `.nvmrc`. Keep dependencies on stable, mutually compatible versions and commit the lockfile.
- Keep route files and metadata handlers in `app/`, shared view components in `components/`, and centralized content in `content/`. `site.ts` holds brand, navigation, preview state, and study configuration. `method.ts` and `research.ts` hold framework and publication content. Keep public assets in `public/`.
- Default to statically rendered Server Components. Add client code only where interaction requires it. Prefer semantic landmarks and headings, keyboard-operable controls, visible focus, meaningful links, responsive layouts, and verified color contrast. Keep assets and fonts local.
- Verify with `npm ci`, `npm run lint`, `npm run typecheck`, and `npm run build`. Smoke-test public routes and review desktop, tablet, and mobile layouts when a browser is available. Protect preview access through hosting settings if privacy is required. Crawler controls only govern indexing.
- Keep Phase 1 free of databases, authentication, payments, analytics, tracking, and personal-information intake. Supabase is a future choice for database and authentication. Leave production deployment and merging to the reviewed release process.

## Design system

Use forest `#193C30`, sage `#C9E2B7`, ivory `#F1F5E9`, and charcoal `#252D29`. Use Manrope for the interface and body and Lora for headlines and Scripture. Maintain a warm editorial style with generous space, subtle botanical imagery, readable typography, and restrained ornament. Use the SVG sprout mark beside the lowercase wordmark. See [docs/BRAND.md](docs/BRAND.md).

## Biblical framework

| Person | Function | Scripture | Examples |
| --- | --- | --- | --- |
| Andrew | Reach | John 1:40–42 | Evangelism, personal invitations, outreach, and first connections |
| Ananias | Respond | Acts 9:10–19 | Personal follow-up and care for new believers |
| Barnabas | Connect | Acts 9:26–27 | Hospitality, friendships, encouragement, and belonging |
| Timothy | Establish | 1 Thessalonians 3:2 and 2 Timothy 2:2 | Spiritual formation, biblical instruction, personal discipleship, and multiplication |

Present these as a proposed biblical framework and potential applications to be investigated. Do not claim that the framework has been empirically validated.

## Research integrity and data boundaries

- Distinguish biblical principles, testable hypotheses, observed associations, and established empirical findings. Correlation alone cannot establish causation.
- Verify original sources, authorship, year, methods, and limitations. Do not invent findings, statistics, citations, endorsements, credentials, affiliations, or team members.
- Never numerically score anyone’s spirituality or salvation or claim to predict conversion or spiritual outcomes. Prioritize human relationships over automated activity.
- RR-001 and RR-002 already exist as Google Forms in **Remain Research HQ**, an existing Google Workspace system. Do not recreate, modify, or connect to that infrastructure from this site. Keep private spreadsheets, individual data, and secrets out of the repository, website, and build logs.
- Keep study actions inactive in preview and until the individual study is approved for recruitment and has its approved public URL. The published eligibility and participation copy must match the approved study materials. The preliminary transparency page does not serve as a legal privacy policy or a study consent protocol.
- Use voluntary participation, collect the minimum necessary in approved study instruments, restrict raw data access, and review aggregate reports for disclosure risk. Potential commercial software applications should be addressed in study-specific disclosures. See [docs/RESEARCH.md](docs/RESEARCH.md).
