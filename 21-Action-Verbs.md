# 21 — Action Verbs

## Purpose
Provide a browsable, searchable, categorized reference of strong resume action verbs that users can copy or insert directly into their bullet points.

## Problem Statement
Users default to weak, repetitive verbs ("worked on," "helped," "did") because they don't have a ready reference of stronger alternatives organized by the kind of accomplishment they're describing.

## Business Goal
Serve as both a genuinely useful standalone reference (strong SEO/organic traffic magnet — "resume action verbs" is a high-volume search term) and a feeder tool into the Bullet Optimizer and Builder.

## Target User
All personas; particularly useful as a lightweight, no-commitment entry point for users just starting to think about their resume (top-of-funnel SEO traffic).

## User Story
As a job seeker, I want to browse strong action verbs by category (Leadership, Communication, Technical, etc.) and quickly copy or insert ones that fit my experience, so that my bullet points sound more impactful.

## Success Metrics
- Organic search traffic to `/action-verbs`.
- Click-through rate from this page into `/builder` or `/bullet-optimizer`.
- Copy/insert action count per session.

## Page Layout
Reference page (`/action-verbs`) with category filter tabs (Leadership, Achievement, Communication, Technical, Creative, Organizational, Research/Analysis) and a searchable, filterable grid/list of verbs, each with a one-click copy action and, when accessed from within the builder context, an "Insert" action.

## Component Tree
```
ActionVerbsPage
├── NavBar
├── VerbSearchInput
├── VerbCategoryTabs
├── VerbGrid
│   └── VerbCard (word + short usage example + Copy action)
└── CTASection ("Optimize Your Bullets" → /bullet-optimizer)
```

## UI Elements
Search input, category tabs, verb cards showing the word, a short example usage in context, and a copy-to-clipboard icon button; an "Insert" variant of the action when opened as a picker from within the Builder.

## Navigation
`/action-verbs` per `acsd/07-Routing.md`; can also be opened as an in-context picker/modal from `BulletPointEditor` within the Builder.

## Responsive Layout
- **320–767px**: single-column verb list, category tabs as horizontal scroll.
- **768px+**: multi-column verb grid with sticky category/search controls.

## State Management
Search/filter state is local, ephemeral `uiStore` state. The verb dataset itself is static, bundled content — no persistence needed. When opened as an in-builder picker, the selected verb is passed back via callback to the invoking `BulletPointEditor`, not stored separately.

## Data Flow
Static `actionVerbsDataset` (bundled JSON, categorized) → filtered by search/category state → rendered as `VerbGrid`. Copy action uses the Clipboard API; Insert action calls back into the Builder's bullet editing flow.

## Validation Rules
Not applicable — this is a browse/reference tool with no user data input beyond search text.

## Algorithms
Simple client-side filter/search (substring match on verb and category) against the static dataset; no external API or scoring logic.

## Local Storage Keys
None.

## Error Handling
If copy-to-clipboard fails (e.g. permissions issue in an unusual browser context), fall back to visibly selecting the text so the user can copy manually, with a brief inline message.

## Loading States
Effectively none — content is static and bundled; instantaneous rendering.

## Empty States
If a search yields zero results, show an `EmptyState` suggesting the user clear the search or browse by category instead.

## Accessibility
Verb cards' copy buttons have clear `aria-label`s (e.g. "Copy the word 'Spearheaded'"); category tabs follow accessible tab/tablist ARIA pattern; copy success is announced via `aria-live="polite"` ("Copied to clipboard").

## Keyboard Navigation
Full tab order through search, category tabs, and verb cards; copy action operable via Enter/Space on a focused card.

## Animations
Brief "Copied!" confirmation micro-animation (150ms); disabled under `prefers-reduced-motion`.

## Performance Requirements
Instant filtering (<50ms) since dataset is small and bundled; page itself is SSG for fast initial load and strong SEO performance.

## Security Considerations
No user data collected; clipboard access is a standard, permission-respecting browser API interaction.

## SEO Requirements
High-priority SEO page — targets "resume action verbs," "power words for resume" and similar high-volume terms. Should be SSG, with rich on-page content (not just a bare list) to satisfy search intent thoroughly, structured data as an `Article`/reference resource. See `developer/27-SEO.md`.

## Acceptance Criteria
- [ ] All verbs are browsable by category and searchable by keyword.
- [ ] Copy-to-clipboard works reliably with a clear success confirmation.
- [ ] Page loads near-instantly and is fully indexable/crawlable.
- [ ] Works identically well as a standalone page and as an in-builder picker.

## Developer Notes
Share the underlying strong-verb dataset with `features/20-Bullet-Optimizer.md` so the two features stay consistent and avoid duplicated content maintenance.

## Future Enhancements
- Verb "strength" or "seniority level" tagging (e.g. entry-level vs. executive-level verbs).
- Localized/translated verb sets for non-English resumes.

## AI Coding Prompt
"Implement the Action Verbs reference page as an SSG Next.js page with client-side search/filter over a static, categorized dataset, per this document. Share the dataset with the Bullet Optimizer feature. Support both standalone browsing and in-builder picker usage."

## Implementation Checklist
- [ ] `/action-verbs` SSG page
- [ ] Static categorized verb dataset (shared with Bullet Optimizer)
- [ ] Search and category filter UI
- [ ] Copy-to-clipboard action with accessible confirmation
- [ ] In-builder picker mode

## Testing Checklist
- [ ] Unit tests for search/filter logic
- [ ] Copy-to-clipboard functional test across supported browsers
- [ ] Accessibility audit of tabs, cards, and live-region announcements
- [ ] SEO audit (structured data, meta tags, crawlability)

## AI Implementation Contract
- Keep the action verbs dataset static and bundled, shared with `features/20-Bullet-Optimizer.md` rather than duplicated.
- This page must remain statically generated (SSG) given its role as a primary SEO entry point; do not convert it to a client-only rendered page.
- Copy/insert actions must always provide a clear, accessible success confirmation, not a silent action.
- Do not introduce any external API dependency for this feature — it is a purely static, client-side reference tool.
