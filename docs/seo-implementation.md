# RomanHancel.com SEO implementation

## Goal and scope

RomanHancel.com is the founder and ecosystem discovery site. Official product
domains retain responsibility for commercial and product-category search
intent. This implementation follows the supplied ChatGPT implementation brief
and Sam's OpenSEO audit. It is a local implementation, not a deployment.

## Audit findings (before changes)

| Finding | Source | Action |
| --- | --- | --- |
| Homepage metadata focused on independent products and described Roman as a land surveyor | Repository | Broadened positioning and avoided implying professional licensure |
| Homepage had one product catalog but no separate case-study routes | Repository | Added project directory and 11 individual founder case studies |
| Public discovery depended on homepage fragments | Repository / Sam | Added crawlable About, Projects, Launches and Contact routes; preserved legacy anchors |
| No generated sitemap or robots route | Repository | Added Next.js metadata routes |
| Incomplete Open Graph, Twitter, canonical and structured data | Repository | Centralized metadata and JSON-LD |
| Google prefers the www HTTPS homepage | Sam | Adopted the www canonical URL and added a permanent apex-host redirect |
| /strategy appeared indexed and rendered as Loading... in external inspection | Sam / repository | It is deliberately private, behind a login. Preserved the existing authentication flow, excluded it from sitemap, and added noindex/nofollow response headers and metadata |
| Two overlapping Next.js config files; images explicitly unoptimized | Repository | Consolidated configuration and enabled Next.js image optimization |
| Existing Google Fonts build dependency failed in a network-restricted environment | Production build | Self-hosted the original cached Inter and Caveat subsets with their OFL notices and Latin font preloads |
| Product Hunt data already existed | Repository | Reused launch dates, links and statuses without asserting new launches |
| Vercel Analytics already installed | Repository | Preserved integration; no credentials were added |

## Public route architecture

The canonical origin is `https://www.romanhancel.com`.

- `/` — founder introduction, product showcase, creative work, and contact
- `/about` — founder and expertise profile
- `/projects` — project directory
- `/projects/openverb`
- `/projects/folder-copilot`
- `/projects/elevatr`
- `/projects/survey-manager`
- `/projects/topics-archive`
- `/projects/open-music-atlas`
- `/projects/paywallos`
- `/projects/openblog`
- `/projects/prepai`
- `/projects/groceryai`
- `/projects/geogazette` — current name in the catalog, formerly GeoStudio
- `/launches` — recorded Product Hunt launch history
- `/contact` — contact information and existing contact form

Survey Manager App points to the Survey Manager family case study rather than
creating a competing, substantially similar page. Existing experiments and
other catalog products remain visible without generating thin pages for them.
New articles and a dedicated open-source section are deferred until there is
distinct founder-approved content; OpenVerb already has a substantive case study.

## Maintainability

- `lib/products.ts`: existing product URLs, platform information, launch records.
- `lib/case-studies.ts`: founder-focused editorial content, stable slugs,
  structured descriptions, and related projects; resolves against the catalog.
- `lib/seo.ts`: canonical origin, metadata, person and website entity IDs.
- `components/json-ld.tsx`: safe JSON-LD rendering.
- `app/sitemap.ts`: generated from the public page set and case study catalog.
- `app/robots.ts`: references the canonical sitemap; allows crawlers to read
  noindex responses. Blocking already indexed private URLs in robots.txt
  could prevent crawlers from seeing noindex.
- `components/public-page.tsx`: consistent public navigation and breadcrumbs.

No ratings, review counts, pricing, awards, launch dates, or licensing
credentials have been invented. SoftwareApplication markup describes the
products, not eligibility for Google software-app rich results.

## Validation

Run the following in the repository:

```sh
npm run build
npx tsc --noEmit --incremental false
# Build-artifact checks, no local network required:
npm run verify:seo -- --static
npm start
# In a second terminal:
npm run verify:seo
```

The smoke test requests server HTML with a crawler user agent, checks all 16
sitemap URLs, unique titles/descriptions and canonicals, valid JSON-LD, a
single H1, internal links, private route exclusion, missing project status,
and the apex-host redirect. It does not replace external Google Search Console,
Schema Markup Validator, accessibility, or performance testing.

### Local implementation results

- **Production build:** passed after replacing the original remote Google Fonts
  build dependency with the same locally cached font subsets. All 16 intended
  public pages were statically generated; protected strategy routes stayed dynamic.
- **TypeScript:** passed (`tsc --noEmit --incremental false`).
- **Static SEO smoke check:** passed for all 16 routes, sitemap and robots
  contents, metadata, JSON-LD parsing, single H1, internal links and fragments,
  login noindex metadata, fallback-disabled case-study slugs, and the generated
  permanent apex redirect rule.
- **HTTP smoke check:** not completed. The local production server started,
  but this environment timed out on loopback connections. Runtime response
  headers, redirect status, image optimization responses, and 404 responses
  should be verified on an unrestricted local machine or production.
- **Lint:** existing `next lint` script is incompatible with Next.js 16.
  This repository did not have a standalone ESLint setup; no lint pass is
  claimed. Build and TypeScript checks passed independently.
- **Mobile visual testing, Core Web Vitals, and external schema validation:**
  pending an accessible preview/deployment. Responsive layouts, labels and
  semantic markup were improved, but accessibility compliance is not certified.
- **GeoGazette official URL:** retained from the existing catalog; the external
  verification attempt could not access the URL, so founder confirmation is
  still needed.

## Search Console baseline supplied by Sam (three months)

| Metric | Reported baseline |
| --- | ---: |
| Clicks | 14 |
| Impressions | 236 |
| Homepage clicks | 12 |
| Strategy clicks | 2 |
| Known indexed page routes | 2 |
| Discoverable product case-study routes | 0 |

The report listed fragment URLs for contact, donation and projects. These are
not independent pages and should not be counted as new index targets. Figures
are from Sam's supplied brief, not a new Search Console retrieval.

## Post-deployment checklist

1. Founder reviews all new editorial case-study and About copy. Confirm product
   URLs, project statuses and public profiles, particularly GeoGazette's current
   official URL and retained Product Hunt links. Existing catalog URLs are used
   as the source of truth; this change does not independently certify availability.
2. Confirm the apex-to-www redirect in the hosting/domain configuration and
   in production, including deep links; HTTPS should be enforced by hosting.
3. Verify the private portal's access control separately. The SEO work does not
   change authentication semantics; noindex is not an access-control mechanism.
4. Re-run the SEO smoke test against the deployed site:
   `npm run verify:seo -- https://www.romanhancel.com` (the simulated host redirect
   check is intended for the local origin; verify apex externally as well).
5. Validate representative pages in Schema Markup Validator and Google's
   inspection tools. Submit the sitemap in Google Search Console and Bing
   Webmaster Tools; request indexing for the homepage, directory, About, and
   high-priority case studies. Verify that /strategy is excluded after recrawl.
6. Review viewport layout, keyboard navigation, image requests, and Lighthouse /
   Core Web Vitals from a deployed site. Compare against a captured baseline.
7. At 2–4 weeks, review discovered/indexed URLs and coverage errors. At 1–3
   months, monitor founder and product-name query impressions/clicks. At 3–6
   months, evaluate outbound product referrals. Indexing times are
   targets, not guarantees.
8. Consider explicit outbound referral analytics if the existing Vercel setup
   does not already provide them. Do not introduce tracking credentials or
   a new analytics provider without review.
9. When OpenSEO's paid data becomes available, revisit keyword volume,
   competitors, and backlinks. No paid keyword/traffic metrics were supplied.

## Content strategy

Future articles should document actual project decisions, implementation
experience, technical challenges and architecture. Useful subjects include
the origin of OpenVerb, the surveying-to-software connection, and experience
tracking for licensure. Keep these original to the founder portfolio; link
to official product sites for product marketing, pricing and documentation.

## Post-deployment audit follow-up — December 26, 2026

Sam's follow-up confirmed 16 discoverable public URLs and five indexed URLs
(/, /about, /projects, /launches, /projects/openverb). The other 11 are not
yet indexed; /projects/openblog was reported as unknown to Google. These are
Search Console observations supplied by Sam, not independently queried
metrics. The seven-day report showed 5 homepage clicks and 31 impressions;
it is not directly comparable with the original three-month baseline.

Implemented locally after the audit:

- Removed the strategy link from the shared public footer. Direct
  navigation to the existing portal remains available.
- Added `X-Robots-Tag: noindex, nofollow` rules in Next.js configuration
  for strategy and login routes, complementing existing middleware
  headers and private page metadata. Keep both routes out of the sitemap
  and allow crawlers to read their noindex responses.
- Named the BreadcrumbList and assigned a canonical fragment ID. Existing
  ListItem names were already present; tests now verify named items,
  positions, valid public destinations, and final-page URLs.
- Extended the smoke test to reject public links to private routes and
  verify both private-route header rules in the build manifest.

The production build, TypeScript check, and all 16 static SEO tests passed
after these changes. A browser check of the previous live deployment
confirmed /strategy redirects to /login and the login document has
`noindex, nofollow` metadata. The new deployment's HTTP headers have not
been verified yet; a fresh crawl is required before Search Console reflects
the change. Authentication semantics were not rewritten as part of this SEO
fix. A dedicated security review is recommended.

GeoGazette's existing `https://geo-studio.vercel.app/` destination showed
the title "GeoGazette — GeoStories for any subject, anywhere" in a live
browser check, although its content was still loading. Keep the catalog URL
until a canonical branded replacement is confirmed; verify content
crawlability in the GeoGazette repository. PrepAI's crawlability also needs
inspection in its own repository.

After deployment, request inspection/indexing of /projects/openblog and
prioritize other not-indexed project routes subject to Search Console
quotas. Use URL Inspection's live test to confirm strategy exclusion; if
urgent, temporary removal is optional, but not a permanent fix. Monitor
coverage rather than repeatedly submitting URLs.

See `docs/seo-product-founder-links.md` for product repository briefs.
Original articles remain a later editorial task, not invented founder
history. Case studies already have project-specific OG images from their
catalog entries.
