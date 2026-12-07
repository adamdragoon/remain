# Remain project context

Remain is a ministry research initiative and proposed church discipleship and mobilization platform. The brand is Remain, the wordmark is lowercase **remain.**, the domain is **remain.church**, and the tagline is **Fruit that remains.** The supporting message is **Every soul matters. Every saint has a purpose.** John 15:16 describes the desired outcome. Ephesians 4:11–12 describes the responsibility of church leaders to equip believers for ministry. The GitHub repository is `adamdragoon/remain`. Vercel is the intended hosting provider.

Our mission is to help local churches reach people, establish relationships, follow up with new believers, and develop lasting Christian discipleship through biblical principles and empirical research. Help churches mobilize established believers, understand unused ministry capacity, and foster mutually beneficial intergenerational relationships. Remain Research conducts original research. Remain Method develops a practical ministry framework. Remain Software is a future subscription platform for follow-up, discipleship, and congregational mobilization. See [product requirements](docs/PRODUCT.md).

## Ministry foundations

Read [docs/REMAIN_FOUNDATIONS.md](docs/REMAIN_FOUNDATIONS.md) before significant changes to public-facing content, research interpretation, product architecture, or ministry workflows. Keep Remain’s independent authorship clear. Serve the biblical vision of evangelism, conversion, the local church, discipleship, church planting, and world evangelism under pastoral leadership.

## Current scope

Phase 1 establishes the six-route public research website and brand identity. The production site can recruit for individual studies with approved public respondent links. Research approval and administration take place outside this application. Future phases are described in [docs/ROADMAP.md](docs/ROADMAP.md).

- Use Next.js App Router, strict TypeScript, Tailwind CSS, Lucide, npm, and the Node version in `.nvmrc`. Keep dependencies on stable, mutually compatible versions and commit the lockfile.
- Keep route files and metadata handlers in `app/`, shared view components in `components/`, and centralized content in `content/`. `site.ts` holds brand, navigation, the deployment environment check, and study configuration. `method.ts` and `research.ts` hold framework and publication content. Keep public assets in `public/`. The website content is authored in the route and content files in this repository. Production survey instruments, consent, and responses are administered separately.
- Default to statically rendered Server Components. Add client code only where interaction requires it. Prefer semantic landmarks and headings, keyboard-operable controls, visible focus, meaningful links, responsive layouts, and verified color contrast. Keep assets and fonts local.
- Verify with `npm ci`, `npm run lint`, `npm run typecheck`, and `npm run build`. Smoke-test public routes and review desktop, tablet, and mobile layouts when a browser is available. Protect preview access through hosting settings if privacy is required. Crawler controls only govern indexing.
- Keep Phase 1 free of databases, authentication, payments, analytics, tracking, and personal-information intake. Supabase is a future choice for database and authentication. Leave production deployment and merging to the reviewed release process.

## Design system

Use forest `#193C30`, sage `#C9E2B7`, ivory `#F1F5E9`, and charcoal `#252D29`. Use Manrope for the interface and body and Lora for headlines and Scripture. Maintain a warm editorial style with generous space, subtle botanical imagery, readable typography, and restrained ornament. Use the SVG sprout mark beside the lowercase wordmark. See [docs/BRAND.md](docs/BRAND.md).

Use the centralized NKJV excerpt of John 15:16 and its Thomas Nelson copyright notice. Keep it prominent in the homepage hero and emphasize “that your fruit should remain.” Use restrained typography and original diagrams when permission-cleared ministry photography is unavailable. Avoid em dashes in newly authored public copy.

## Biblical framework

| Person | Function | Scripture | Examples |
| --- | --- | --- | --- |
| Andrew | Reach | John 1:40–42 | Evangelism, personal invitations, outreach, and first connections |
| Ananias | Respond | Acts 9:10–19 | Personal follow-up and care for new believers |
| Barnabas | Connect | Acts 9:26–27 | Hospitality, friendships, encouragement, and belonging |
| Timothy | Establish | 1 Thessalonians 3:2 and 2 Timothy 2:2 | Spiritual formation, biblical instruction, personal discipleship, and multiplication |

Mobilize is a capability across all four functions. Enforce individual consent, leadership oversight, confidentiality, and appropriate safeguarding in future relationship features. Age and tenure never qualify someone automatically as a mentor. See [mobilization requirements and unvalidated metrics](docs/MOBILIZATION.md).

Present these as a proposed biblical framework and potential applications to be investigated. Do not claim that the framework has been empirically validated. The four functions overlap in ministry and point toward church planting and world evangelism. Pastors retain responsibility for spiritual oversight, ministry appointments, and sending workers.

## Research integrity and data boundaries

- Distinguish biblical principles, testable hypotheses, observed associations, and established empirical findings. Correlation alone cannot establish causation.
- Keep stable RL identifiers for catalog entries. Verify original sources, authorship, year, methods, and limitations. Label possible product applications separately from findings. Track unresolved sources in the [acquisition backlog](docs/EVIDENCE-STANDARDS.md#internal-acquisition-backlog). Do not invent findings, statistics, citations, endorsements, credentials, affiliations, or team members.
- Never numerically score anyone’s spirituality or salvation, predict conversion or spiritual outcomes, or automate judgments about spiritual maturity. Prioritize human relationships over automated activity.
- The instrument roadmap covers RR-001 through RR-006. **Remain Research HQ** recognizes RR-001 v1.1, RR-002 v1.1, and RR-006 v1.0 draft. Both v1.1 upgrades passed schema validation. The next priority for RR-006 is review of the integrated draft. Technical checks, scientific validation, and recruitment approval are distinct. Do not recreate, modify, or connect to Research HQ from this site. Keep private spreadsheet URLs, form editor URLs, individual responses, and credentials out of the repository, website, and build logs.
- Keep study actions inactive in preview and until the individual study is approved for recruitment and has its approved public URL. The published eligibility and participation copy must match the approved study materials. The preliminary transparency page does not serve as a legal privacy policy or a study consent protocol.
- Use voluntary participation, collect the minimum necessary in approved study instruments, restrict raw data access, and review aggregate reports for disclosure risk. Potential commercial software applications should be addressed in study-specific disclosures. See [docs/RESEARCH.md](docs/RESEARCH.md).
