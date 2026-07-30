# 26 — Blog

## Purpose
Provide a content hub of career-advice, resume-writing, and job-search articles that drives organic search traffic and establishes ResumeForge as a helpful, trustworthy resource beyond just the tools.

## Problem Statement
Tool pages alone don't capture the large volume of informational search queries job seekers make ("how to write a resume summary," "best resume format 2026"). Without a blog, this traffic and its associated trust-building opportunity is lost.

## Business Goal
Drive top-of-funnel organic search traffic and internal-link that traffic into relevant tools (e.g. a "how to write a resume summary" post links directly to `/resume-summary-generator`).

## Target User
Primarily "The First-Timer" (Priya) and "The Career Switcher" (Marcus), who are actively researching best practices, not just looking for a tool.

## User Story
As a job seeker researching how to improve my resume, I want to read clear, practical articles that answer my specific questions, so I can apply that advice directly using ResumeForge's tools.

## Success Metrics
- Organic search sessions landing on `/blog/*`.
- Blog-to-tool click-through rate (internal links).
- Average read completion (scroll depth).

## Page Layout
### `/blog` (index)
1. Featured/recent posts grid.
2. Category filter (Resume Writing, ATS Tips, Interview Prep, Career Advice, Cover Letters).
3. Pagination.

### `/blog/[slug]` (post)
1. Title, publish/updated date, estimated read time.
2. Article body (rich text, headings, images).
3. Inline contextual CTAs linking to relevant tools (e.g. a callout box: "Try our free ATS Checker").
4. Related posts section at the end.

## Component Tree
```
BlogIndexPage
├── CategoryFilter
├── PostGrid
│   └── PostCard (xN)
└── Pagination

BlogPostPage
├── Breadcrumbs
├── PostHeader (title, date, read time)
├── PostBody (rich text)
├── InlineToolCTA (xN, contextual)
└── RelatedPosts
```

## UI Elements
- `PostCard` with thumbnail, title, excerpt, category tag, read time.
- Inline CTA callout boxes styled with `SectionCard` and `PrimaryButton`.
- Table of contents (auto-generated from headings) for longer posts, sticky on desktop.

## Navigation
`/blog` and `/blog/[slug]`, linked from homepage, footer, and NavBar, per `../acsd/07-Routing.md`.

## Responsive Layout
- Mobile: single-column post grid, table of contents collapses into an expandable summary at the top of the article.
- Desktop: multi-column grid on index; sticky table of contents sidebar on post pages ≥1024px.

## State Management
Blog content is static (SSG/ISR from the static content database, per `../acsd/03-Tech-Stack.md`). Category filter selection is ephemeral `uiStore` state, optionally reflected as a query param for shareable filtered views.

## Data Flow
Blog posts are authored and stored in the static content database (SQLite/Postgres) as structured content (title, slug, body, category, publish date, related tool links) and rendered via SSG/ISR — no user data involved at any point.

## Validation Rules
- Each post must have a unique slug, a category from the approved set, and at minimum one internal link to a relevant tool (enforced via content authoring checklist, not runtime code).

## Algorithms
- "Related posts" selection: simple tag/category overlap scoring against the current post — no complex ML ranking required for v1.

## Local Storage Keys
None — blog content and browsing involve no persisted user-specific state.

## Error Handling
- Invalid slug → 404 page with links back to `/blog` and `/builder`.
- If a post references a tool link that no longer exists, this should be caught at build time (broken-link check), not at runtime.

## Loading States
- SSG/ISR content requires minimal loading state; images use `LoadingSkeleton`/lazy loading.

## Empty States
- No posts in a selected category: `EmptyState` suggesting "View all posts."

## Accessibility
- Article body uses correct semantic heading hierarchy (`h1` for title, `h2`/`h3` for sections) to support the auto-generated table of contents and screen reader navigation.
- Inline CTA boxes are distinguishable from body content both visually and via appropriate landmark/aria roles, without interrupting reading flow for screen reader users (announced as a distinct region, not inline mid-sentence).

## Keyboard Navigation
Table of contents links are keyboard-navigable and jump correctly to in-page anchors; all inline CTAs are real, focusable links/buttons.

## Animations
Minimal — a subtle progress bar reflecting scroll position on long articles is optional and must respect `prefers-reduced-motion`.

## Performance Requirements
- Images optimized and lazy-loaded; article pages should remain lightweight (no heavy client-side JS beyond what's needed for the table of contents and category filter).

## Security Considerations
- Rich text content must be sanitized at authoring/build time to prevent any injected script content from static content sources (defense in depth even though content is internally authored).

## SEO Requirements
- This is the highest-SEO-priority feature area: each post needs a unique, keyword-targeted title, meta description, `Article` structured data, and a clear internal linking strategy to tool pages.
- Sitemap must include all blog posts with accurate `lastmod` dates.
- URL convention: `/blog/[kebab-case-title]`.

## Acceptance Criteria
- [ ] Blog index supports category filtering and pagination.
- [ ] Every post links to at least one relevant tool.
- [ ] Each post is independently indexable with correct metadata and structured data.
- [ ] Table of contents auto-generates correctly from post headings.

## Developer Notes
- Store blog content in a structured format (e.g. MDX or a headless CMS-style table in SQLite/Postgres) rather than hardcoded JSX, so non-engineers can author posts.

## Future Enhancements
- Newsletter signup (must remain fully optional and not required to read content, consistent with no-forced-account principles) — see `../future/38-Future-Features.md`.
- Multi-author bylines and author pages.

## AI Coding Prompt
"Build the Blog index and post pages as described. Source content from the static content database via SSG/ISR. Auto-generate a table of contents from post headings. Include contextual inline CTAs linking to relevant tools. Ensure structured data and metadata are generated per post for SEO."

## Implementation Checklist
- [ ] Blog index with category filter and pagination
- [ ] Post page with auto-generated table of contents
- [ ] Inline tool CTAs
- [ ] Related posts section
- [ ] Full SEO metadata and structured data per post

## Testing Checklist
- [ ] Category filter correctness test
- [ ] 404 handling for invalid slugs
- [ ] Structured data validation (e.g. via Rich Results Test)
- [ ] Accessibility pass on heading structure and CTA regions

## AI Implementation Contract
- Do not require any signup, email capture, or account creation to read blog content — this violates the no-login principle in `../acsd/01-Product-Vision.md`.
- Any newsletter or email capture, if added later, must be clearly optional and never block content access.
- Keep blog content entirely separate from user resume data — no blog feature should read from or write to `resumeStore` or resume-related LocalStorage keys.
- Every post must include at least one genuine, relevant internal link to a tool page — do not publish orphaned content with no product connection.
