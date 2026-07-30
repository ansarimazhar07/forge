# 25 — Search

## Purpose
Provide a single, fast search interface across all of ResumeForge's tools, templates, examples, and blog content, so users can find what they need without navigating a deep menu structure.

## Problem Statement
With 15+ tools plus templates, examples, and blog content, users (and search engines) benefit from a single search entry point rather than relying solely on navigation menus.

## Business Goal
Reduce navigation friction and improve on-site content discovery, indirectly supporting SEO internal-linking goals (`../developer/27-SEO.md`) by surfacing deep content.

## Target User
All personas — particularly "The Frequent Applicant" (Aisha), who needs to move quickly between tools.

## User Story
As a user looking for a specific tool or piece of content, I want to search by keyword and get relevant results across tools, templates, examples, and blog posts, so I don't have to hunt through menus.

## Success Metrics
- Search usage rate.
- Search-to-destination click-through rate.
- Zero-result search rate (should trend toward low/near-zero as content is indexed well).

## Page Layout
- `/search` page with a prominent search input, live-updating result list grouped by content type (Tools, Templates, Examples, Blog).
- A lightweight search trigger (icon + shortcut, e.g. `/` key) accessible from the `NavBar` on every page, opening an inline overlay or navigating to `/search?q=...`.

## Component Tree
```
SearchPage
├── SearchInput
├── ResultGroup ("Tools")
│   └── ResultItem (xN)
├── ResultGroup ("Templates")
│   └── ResultItem (xN)
├── ResultGroup ("Examples")
│   └── ResultItem (xN)
├── ResultGroup ("Blog")
│   └── ResultItem (xN)
└── EmptyState (no results)
```

## UI Elements
- Search input with clear/reset button and result count.
- Grouped result sections with type icons (Lucide).
- Keyboard shortcut hint (e.g. "Press `/` to search") shown near the nav search trigger.

## Navigation
Global search trigger available in `NavBar` on all pages; dedicated route at `/search`, per `../acsd/07-Routing.md`.

## Responsive Layout
- Mobile: search overlay takes full screen when triggered.
- Desktop: search can be a dropdown overlay from the nav bar, or a dedicated full page at `/search`.

## State Management
- Search query and results are ephemeral `uiStore` state.
- No resume content is ever part of the search index — search covers only static site content (tools, templates, examples, blog), never a user's personal resume data.

## Data Flow
1. A static search index (tool names/descriptions, template names, example titles/tags, blog post titles/excerpts) is generated at build time.
2. User types a query; client-side fuzzy matching (e.g. a lightweight open-source fuzzy-search library) filters the static index in real time.
3. Results are grouped by content type and rendered with direct links.

## Validation Rules
- Query input has a reasonable max length (e.g. 200 characters) to prevent pathological input, though this is a low-risk client-side-only feature.

## Algorithms
- Client-side fuzzy/substring matching against a small, pre-built static index (typically a few hundred entries) — no server round-trip needed, keeping the feature fully client-side and privacy-safe.
- Basic relevance ranking: exact title match > partial title match > description/tag match.

## Local Storage Keys
None — search does not persist queries or results. (Optionally, a small, non-identifying "recent searches" list could be stored under `resumeforge:preferences`, but this is not required for v1.)

## Error Handling
- If the static search index fails to load, show a friendly fallback message and links to primary navigation sections rather than a broken search box.

## Loading States
- Since search runs against a small pre-built static index, results should update near-instantly (no spinner needed); a brief `LoadingSkeleton` may be used only while the index itself is first fetched on page load.

## Empty States
- No matches: `EmptyState` suggesting popular tools (ATS Checker, Resume Builder) and a link back to the homepage.

## Accessibility
- Search input has a clear, programmatically associated label (not placeholder-only).
- Results list uses proper list semantics and is announced to screen readers as results update (e.g. `aria-live="polite"` region for the result count).
- Keyboard shortcut (`/`) must not conflict with assistive technology shortcuts and must be documented/discoverable.

## Keyboard Navigation
`/` focuses the search input from anywhere on the site; arrow keys move through results; `Enter` navigates to the focused result; `Escape` closes the overlay.

## Animations
Overlay fade/slide-in (150–200ms), disabled under `prefers-reduced-motion`.

## Performance Requirements
- Search index must be small enough (a few hundred KB at most) to load quickly and filter with no perceptible lag as the user types.

## Security Considerations
- Search never touches resume content or LocalStorage resume data — it operates purely over static, public site content, so there is no privacy exposure risk.

## SEO Requirements
- `/search` itself can be lightly indexed (or noindexed with a canonical fallback, since search results pages typically offer little unique SEO value) — decision documented here: **noindex `/search` itself**, since its value is UX, not search-engine discovery; the linked destination pages remain indexable as usual.

## Acceptance Criteria
- [ ] User can search and reach any tool, template, example, or blog post from a single search box.
- [ ] Search works entirely client-side with no network round-trip per keystroke.
- [ ] Keyboard shortcut and full keyboard operability work as specified.
- [ ] Zero resume/personal data is ever included in the search index.

## Developer Notes
- Keep the search index generation as a build-time step (e.g. a script that aggregates tool/template/example/blog metadata into a single static JSON file) rather than a runtime computation.

## Future Enhancements
- Search analytics (aggregate, non-identifying) to inform which tools/content need better discoverability.
- Typo-tolerant fuzzy matching improvements.

## AI Coding Prompt
"Build a client-side search feature over a static, build-time-generated index of tools, templates, examples, and blog posts. Do not include any user resume data in the search index. Support keyboard shortcut activation, grouped results, and full keyboard navigation, per this document."

## Implementation Checklist
- [ ] Build-time static search index generation
- [ ] Search input with live client-side filtering
- [ ] Grouped, ranked results display
- [ ] Keyboard shortcut (`/`) and full keyboard navigation
- [ ] Empty state with suggestions

## Testing Checklist
- [ ] Search returns expected results for known queries across all content types
- [ ] Keyboard-only search flow test (open, type, navigate, select)
- [ ] Empty-result state test
- [ ] Confirm no resume/personal data appears in the search index at any point

## AI Implementation Contract
- Never include user resume content or any LocalStorage personal data in the search index — this feature must remain scoped to static, public site content only.
- Keep search entirely client-side; do not introduce a server-side search API endpoint that would require transmitting queries to be useful (a static index is sufficient at this content scale).
- Maintain full keyboard operability and the `/` shortcut; do not ship a mouse-only search experience.
- Do not persist search queries in a way that could be linked back to an individual user's identity.
