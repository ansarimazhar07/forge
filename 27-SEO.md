# 27 — SEO

## Purpose
Define the site-wide SEO strategy and enforceable technical requirements that make ResumeForge discoverable, since organic search is the primary (and only, given the no-ad-spend/no-paid-services constraint) acquisition channel.

## Problem Statement
With no advertising budget and no paid acquisition channels permitted (`../acsd/01-Product-Vision.md`), organic search visibility is the sole reliable path to reaching users. Poor technical SEO or thin content directly threatens the product's viability.

## Business Goal
Rank competitively for high-intent keywords ("free resume builder," "ATS resume checker free," "resume builder no sign up") and long-tail informational queries served by the Blog and Examples sections.

## Target User
All personas, indirectly — SEO is the mechanism by which they discover ResumeForge in the first place, typically via a search engine.

## User Story
As a job seeker searching "free ATS resume builder no login" on a search engine, I want to find ResumeForge as a clearly relevant, trustworthy result, so I click through instead of a paywalled competitor.

## Success Metrics
- Organic search impressions and click-through rate (via Search Console-equivalent, self-hosted-analytics-compatible tooling).
- Keyword rankings for core target terms.
- Indexed page count trend (growing, not shrinking, as content is added).

## Page Layout
Not applicable in the traditional UI sense — this document governs cross-cutting technical and content requirements applied to every route defined in `../acsd/07-Routing.md`.

## Component Tree
```
SEO concerns are implemented via:
├── Per-page <Head> metadata components
├── Shared JSON-LD structured data generator utilities
├── sitemap.xml generation (build-time)
└── robots.txt configuration
```

## UI Elements
Not applicable — SEO is primarily a technical/markup concern, not a visual UI element, though it does inform title/heading copywriting across all pages.

## Navigation
Every route defined in `07-Routing.md` must be included in the sitemap and reachable via at least one crawlable internal link (no orphaned pages).

## Responsive Layout
Mobile-friendliness is itself an SEO ranking factor — this reinforces (not duplicates) the mobile-first requirements in `../acsd/05-Design-System.md`.

## State Management
Not applicable — SEO metadata is derived from static/page-level data (title, description, structured data), not from client-side application state.

## Data Flow
1. Each page/route defines its own metadata (title, description, canonical URL, Open Graph tags) at the page level, either statically or via `generateMetadata`-equivalent server functions.
2. A shared structured-data utility generates JSON-LD appropriate to the page type (`WebApplication` for tool pages, `Article` for blog posts, `CreativeWork` for examples).
3. A build-time script aggregates all routes (including dynamic `[slug]` routes from the static content database) into `sitemap.xml`.

## Validation Rules
- Every indexable page must have: a unique `<title>` (50–60 characters target), a unique meta description (150–160 characters target), a canonical URL, and at least one `<h1>`.
- No duplicate titles or descriptions across pages.
- `noindex` is applied explicitly and only where documented (e.g. `/search`, per `25-Search.md`).

## Algorithms
- Sitemap generation: traverse all static routes plus all dynamic content-database entries (templates, examples, blog posts) at build time, output `sitemap.xml` with accurate `lastmod` values.
- Internal linking strategy: every tool page must be linked from at least the homepage, the tools menu, and at least one blog post or example page, ensuring no page requires more than 3 clicks from the homepage (crawl depth constraint).

## Local Storage Keys
Not applicable — SEO has no client-side persistence concerns.

## Error Handling
- Broken internal links must be caught by an automated link-check step in CI, not discovered via degraded search rankings.
- 404 pages must return a genuine HTTP 404 status (not a soft 404) and offer navigation back into the site, per `../acsd/07-Routing.md`.

## Loading States
Not applicable directly, though page load performance is itself a ranking factor — see Performance Requirements below and `../developer/32-Performance.md`.

## Empty States
Not applicable.

## Accessibility
SEO and accessibility overlap significantly (semantic HTML, heading hierarchy, alt text) — see `../developer/31-Accessibility.md` for the full enforceable checklist; this document defers to that one rather than duplicating it.

## Keyboard Navigation
Not applicable directly, though crawlability depends on all navigation being real, keyboard-and-crawler-accessible `<a href>` links rather than JS-only click handlers.

## Animations
Not applicable, though excessive client-side rendering delay before content is visible can harm perceived load performance and thus SEO — prefer SSG/SSR for content-heavy, indexable pages per `../acsd/04-System-Architecture.md`.

## Performance Requirements
- Core Web Vitals (LCP, INP, CLS) must stay within Google's "Good" thresholds on mobile.
- Lighthouse SEO score ≥ 95 site-wide, enforced in CI per `../developer/32-Performance.md`.

## Security Considerations
- HTTPS is enforced site-wide (Vercel default) — a baseline ranking and trust factor.
- No cloaking, hidden text, or keyword-stuffing techniques may be used, even if they could offer short-term ranking gains — these violate search engine guidelines and long-term trust.

## SEO Requirements (Detailed Strategy)

### URL Naming Convention
Kebab-case, descriptive, stable URLs as defined in `../acsd/07-Routing.md`. URLs are never changed without a 301 redirect in place.

### Metadata
Every page defines unique title/description tailored to its specific intent (tool function, blog topic, example role) — never a site-wide generic template reused verbatim.

### Structured Data
- Homepage & tool pages: `WebApplication`.
- Blog posts: `Article`.
- Resume examples: `CreativeWork`.
- Organization-level `Organization` schema on the homepage (name, logo, URL — no fabricated review/rating data).

### Sitemap
`sitemap.xml` generated at build time, covering every static and dynamic indexable route, submitted to search engines' webmaster tools.

### Internal Linking Strategy
- Homepage links to all primary tools and the blog/examples index.
- Every blog post links to at least one relevant tool.
- Every example links to its closest matching template and the builder.
- Footer provides a full site map as a crawlability safety net.

### Content Strategy
- Blog and Examples content targets both high-intent transactional queries (tool pages) and informational queries (blog), ensuring coverage across the search funnel.

## Acceptance Criteria
- [ ] Every indexable page has unique title, description, canonical URL, and structured data.
- [ ] `sitemap.xml` includes all indexable routes and is kept current on every deploy.
- [ ] No orphaned pages (every page reachable within 3 clicks from homepage).
- [ ] Lighthouse SEO score ≥ 95 across sampled page types.

## Developer Notes
- Centralize metadata generation in a shared utility to avoid inconsistent or missing tags on new pages.
- Add new routes to sitemap generation logic in the same change that introduces the route, per `../acsd/07-Routing.md`'s AI Implementation Contract.

## Future Enhancements
- Multi-language/hreflang support if ResumeForge expands to non-English markets (`../future/37-Roadmap.md`).
- Programmatic SEO pages for role/industry-specific resume builder variants, provided each is genuinely differentiated content, not thin duplicate pages.

## AI Coding Prompt
"Implement the site-wide SEO requirements described in this document: per-page metadata, JSON-LD structured data by page type, build-time sitemap generation, and an internal linking audit. Do not use any technique that violates search engine guidelines (cloaking, hidden text, keyword stuffing, fabricated review data)."

## Implementation Checklist
- [ ] Shared metadata generation utility
- [ ] JSON-LD structured data by page type
- [ ] Build-time `sitemap.xml` generation
- [ ] `robots.txt` configuration
- [ ] CI check for broken internal links and duplicate titles/descriptions

## Testing Checklist
- [ ] Structured data validation via a rich-results testing tool
- [ ] Sitemap completeness check against route list
- [ ] Lighthouse SEO audit across representative page types
- [ ] Manual crawl-depth check (no page more than 3 clicks from homepage)

## AI Implementation Contract
- Never use manipulative SEO techniques (cloaking, hidden/invisible text, keyword stuffing, fabricated ratings/reviews) — these risk search engine penalties and violate the product's trust-first principles.
- Every new route must be added to sitemap generation and given unique, accurate metadata in the same change that introduces it, per `../acsd/07-Routing.md`.
- Do not apply `noindex` broadly or by default — it must be an explicit, documented decision per page (as done for `/search`).
- Keep structured data accurate and non-fabricated; never include review/rating schema without genuine, verifiable data behind it.
