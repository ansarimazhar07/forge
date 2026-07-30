# 24 — Resume Examples

## Purpose
Provide a searchable, browsable gallery of real, high-quality resume examples across industries and experience levels, giving users concrete reference points before or during building their own.

## Problem Statement
Many users, especially first-timers, don't know what "good" looks like for their specific field. Generic advice ("use action verbs") is less useful than seeing a complete, well-structured example resume in a similar role.

## Business Goal
Drive organic search traffic (each example is independently indexable) and increase builder conversion by giving visitors a concrete, inspiring reference that funnels into "Use this template" / "Start with this structure."

## Target User
"The First-Timer" (Priya) and "The Career Switcher" (Marcus), who both benefit from concrete, role-specific examples.

## User Story
As a job seeker unsure how to structure my resume for my specific role, I want to browse real examples for similar roles and experience levels, so I can model my own resume with confidence.

## Success Metrics
- Organic search impressions/clicks on individual example pages.
- Example-page-to-builder conversion rate.
- Average time on page (engagement with example content, not bounce).

## Page Layout
### `/examples` (gallery index)
1. Filter bar — by industry, role level (entry/mid/senior), and format (chronological/functional/hybrid).
2. Grid of example cards (title, industry tag, thumbnail preview).
3. Pagination or infinite scroll for large result sets.

### `/examples/[slug]` (individual example)
1. Example resume rendered as a styled preview (using `ResumePreview`).
2. Sidebar/below: context — role level, industry, what makes this example effective (short annotated callouts).
3. CTA: "Use this as a starting point" → pre-fills `/builder` with this example's structure (not fabricated personal data — see Data Flow).

## Component Tree
```
ExamplesIndexPage
├── FilterBar
├── ExampleGrid
│   └── ExampleCard (xN)
└── Pagination

ExampleDetailPage
├── Breadcrumbs
├── ResumePreview (read-only)
├── AnnotationSidebar
└── PrimaryButton ("Use this as a starting point")
```

## UI Elements
- Filter chips/dropdowns for industry and level.
- Read-only `ResumePreview` rendering, visually consistent with the Builder's live preview.
- Annotated callout markers pointing to specific resume sections with brief explanatory text.

## Navigation
`/examples` and `/examples/[slug]`, linked from the homepage feature highlights and footer, per `../acsd/07-Routing.md`.

## Responsive Layout
- Mobile: single-column grid, filters collapse into a modal/sheet.
- Desktop: multi-column grid (3–4 across), filters as a persistent sidebar.

## State Management
- Example content itself is static content (from the static content DB per `../acsd/03-Tech-Stack.md`), not part of `resumeStore`.
- Filter selections are ephemeral `uiStore` state, optionally reflected in the URL as query params for shareability (e.g. `/examples?industry=tech&level=entry`).

## Data Flow
1. Example content (fully anonymized, fictional names/companies) is authored and stored in the static content database (SQLite/Postgres), served via SSG/ISR.
2. User filters/browses statically-rendered content — no personal data involved at this stage.
3. On "Use this as a starting point," only the **structural template** (section order, formatting, placeholder-style bullet phrasing as inspiration) is copied into a new `resumeStore` entry — never the example's literal fictional name/company, which must be clearly placeholder-labeled if copied at all.

## Validation Rules
- All example content must use clearly fictional names and companies (e.g. "Jordan Rivera," "Acme Logistics") to avoid impersonating real people or companies.
- Example content must pass the same resume schema validation as user-created resumes (`../developer/29-Validation-Rules.md`), ensuring structural consistency.

## Algorithms
- Filtering/sorting is a straightforward client-side or query-based filter over static metadata (industry, level, format) — no complex ranking algorithm needed for v1.

## Local Storage Keys
None specific to this feature for reading example content (it's static/server content). If a user starts a resume from an example, a new standard `resumeforge:resumes:{id}` entry is created per `../acsd/10-LocalStorage.md`.

## Error Handling
- If an example slug doesn't resolve, serve a 404 with links back to `/examples` and `/builder`, per `../acsd/07-Routing.md`.
- If the static content source is temporarily unavailable, gallery should degrade gracefully with a friendly message rather than a blank page.

## Loading States
- SSG/ISR pages should require minimal loading; image thumbnails use `LoadingSkeleton` until loaded.

## Empty States
- No results matching current filters: `EmptyState` with a "clear filters" action.

## Accessibility
- Example previews include appropriate alt-text/aria-labels describing the resume style (e.g. "Two-column modern resume example for a mid-level marketing role").
- Filter controls are fully keyboard operable with visible focus states.

## Keyboard Navigation
Filter bar → grid (arrow/tab navigable cards) → pagination controls. Detail page: breadcrumbs → resume preview (read-only, skippable via "skip to CTA" link for screen reader users) → CTA button.

## Animations
Subtle hover elevation on example cards; no motion required for core functionality. Respects `prefers-reduced-motion`.

## Performance Requirements
- Gallery index paginated or virtualized to avoid rendering hundreds of cards at once.
- Images optimized (Next.js image optimization) and lazy-loaded below the fold.

## Security Considerations
- No real personal data is ever used in example content — this is both a privacy and legal requirement (right of publicity, defamation risk avoidance).
- No user data is transmitted; browsing examples is entirely anonymous.

## SEO Requirements
- Each example detail page is independently indexable with a unique, descriptive title (e.g. "Entry-Level Marketing Resume Example — ResumeForge").
- Structured data: `Article` or `CreativeWork` schema for each example.
- Internal linking: examples link to relevant templates (`13-Resume-Templates.md`) and the builder.

## Acceptance Criteria
- [ ] Gallery supports filtering by industry, level, and format.
- [ ] Each example has its own indexable, shareable URL.
- [ ] "Use this as a starting point" creates a new resume without copying fictional personal data verbatim into a real user's identity fields.
- [ ] All example content uses clearly fictional names/companies.

## Developer Notes
- Store example content as structured data conforming to the `Resume` schema (`../acsd/09-Data-Model.md`) plus example-specific metadata (industry, level, annotations) so it can be validated the same way user resumes are.

## Future Enhancements
- User-submitted (moderated) examples.
- Industry-specific keyword call-outs linking to the Keyword Matcher (`16-Resume-Keyword-Matcher.md`).

## AI Coding Prompt
"Build the Resume Examples gallery and detail pages as described. Store example content in the static content database, never in user LocalStorage. Ensure all example content uses fictional names/companies. Implement the 'Use this as a starting point' flow to create a new local resume from the example's structure, prompting the user to replace placeholder personal info."

## Implementation Checklist
- [ ] Gallery index with filters and pagination
- [ ] Example detail page with annotated preview
- [ ] "Use this as a starting point" flow into `/builder`
- [ ] SEO metadata and structured data per example

## Testing Checklist
- [ ] Filter combination tests (industry + level + format)
- [ ] 404 handling for invalid slugs
- [ ] "Use as starting point" creates a valid, schema-conformant resume
- [ ] Accessibility pass on gallery and detail pages

## AI Implementation Contract
- Never use real people's names, photos, or company names in example content — use clearly fictional placeholders only, to avoid privacy and legal issues.
- Do not store example content in a way that could be confused with or overwrite real user resume data in LocalStorage.
- Keep example content server-side/static; do not require any user data to browse or view examples.
- The "Use this as a starting point" flow must clearly mark copied fictional details as placeholders the user needs to replace, not silently insert fictional data as if it were the user's own.
