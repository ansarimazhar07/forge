# 13 — Resume Templates

## Purpose
Provide a gallery of professional, ATS-safe resume templates that users can preview, select, and switch between without losing their content.

## Problem Statement
Users want visual variety and personalization, but many "creative" resume templates (heavy graphics, multi-column layouts, tables) break ATS parsing. Templates must look distinct while remaining structurally simple underneath.

## Business Goal
Increase perceived product quality and personalization while protecting the core promise of ATS-friendliness — templates are a differentiator, not a liability.

## Target User
All personas; especially relevant to "The First-Timer" (Priya), who benefits from a polished starting point, and "The Career Switcher" (Marcus), who may want a template that emphasizes skills over chronology.

## User Story
As a job seeker, I want to preview and choose a professional-looking resume template, and switch templates later without losing my content, so that I can find a look that fits my industry and personality.

## Success Metrics
- % of users who view `/templates` and select a non-default template.
- Template-switch rate without content loss/errors.
- Time spent on template gallery (engagement without excessive friction).

## Page Layout
- **Gallery page (`/templates`)**: grid of `TemplateCard` thumbnails with filter controls (e.g. "Simple," "Modern," "ATS-Optimized").
- **Template detail (`/templates/[slug]`)**: larger preview, description of best-use-case, "Use this template" CTA that opens `/builder` with it pre-selected.
- **In-builder template switcher**: modal or side panel accessible from the builder, showing the same gallery in miniature.

## Component Tree
```
TemplatesGalleryPage
├── NavBar
├── TemplateFilterBar
├── TemplateGrid
│   └── TemplateCard (×N)
└── Footer

TemplateDetailPage
├── NavBar
├── TemplateLargePreview
├── TemplateDescription
├── PrimaryButton ("Use this template")
└── Footer
```

## UI Elements
Filter chips/tabs, template thumbnail cards with hover preview, "ATS-Safe" badge, "Use this template" button.

## Navigation
`/templates` and `/templates/[slug]` per `acsd/07-Routing.md`; "Use this template" navigates to `/builder?template=slug`, consumed once on load to set `templateId` in `resumeStore`.

## Responsive Layout
- **320–767px**: single-column card list, filters collapse into a dropdown.
- **768–1023px**: 2-column grid.
- **1024px+**: 3–4 column grid with hover-preview zoom.

## State Management
`templateStore` holds `templateId` and per-template display options (e.g. accent color variant, font choice within ATS-safe constraints). Switching templates updates `templateStore` only — `resumeStore` content is untouched, guaranteeing no data loss on switch.

## Data Flow
Template metadata (name, description, thumbnail, ATS-safety flag) is static content, bundled at build time (SSG) for `/templates` and `/templates/[slug]`. Selecting a template dispatches a `templateStore` update consumed by `ResumePreview` and `PDF Engine` (`features/14-PDF-Engine.md`) to determine rendering.

## Validation Rules
Every template definition must pass an internal "ATS-safety lint" before being added to the gallery: single-column text flow, no tables, no text-in-images, standard fonts only. See `developer/29-Validation-Rules.md`.

## Algorithms
Template rendering is a pure function: `renderTemplate(resume: Resume, templateId: string, options: TemplateOptions) => ReactNode` (for preview) and a parallel `renderTemplatePDF(...)` (for pdf-lib export), kept in sync via shared layout constants.

## Local Storage Keys
`resumeforge:templateSettings:{id}` stores the selected `templateId` and display options per resume.

## Error Handling
If a `templateId` referenced by a stored resume no longer exists (e.g. deprecated template), the builder falls back to the default template and surfaces a one-time non-blocking notice, rather than failing to render.

## Loading States
Template thumbnails use `LoadingSkeleton` placeholders until images are loaded; gallery page itself is SSG so content is present immediately.

## Empty States
Not generally applicable — the gallery always has templates. If a filter yields zero results, show an `EmptyState` suggesting the user clear filters.

## Accessibility
Template cards are keyboard-focusable with visible focus rings; each card's accessible name includes the template name and "ATS-Safe" status; filter chips are implemented as a proper `radiogroup`/`tablist` pattern, not bare `div`s.

## Keyboard Navigation
Tab through filter chips, then template cards in grid (reading) order; Enter/Space activates a card's preview or selection.

## Animations
Subtle hover scale/elevation on template cards (150ms); disabled under `prefers-reduced-motion`.

## Performance Requirements
Template thumbnail images optimized (WebP, responsive `srcset`), lazy-loaded below the fold; gallery page Lighthouse score 95+.

## Security Considerations
Templates contain no external script execution or remote font loading from untrusted sources — fonts are self-hosted or system fonts only, avoiding third-party tracking via font CDNs.

## SEO Requirements
`/templates` and each `/templates/[slug]` page are indexable, with unique titles/descriptions per template (e.g. "Modern ATS-Friendly Resume Template — Free") and structured data describing the template as free content. See `developer/27-SEO.md`.

## Acceptance Criteria
- [ ] User can preview all templates before choosing one.
- [ ] Switching templates never alters or deletes resume content.
- [ ] Every template passes the ATS-safety lint.
- [ ] Template selection persists across reloads via LocalStorage.

## Developer Notes
Keep template definitions purely data + a rendering function — avoid one-off component trees per template that would violate reusability; share layout primitives (`SectionCard`, spacing tokens) across all templates.

## Future Enhancements
- User-adjustable accent color per template (within the approved palette).
- Community-contributed templates (open-source-friendly), reviewed against the ATS-safety lint before inclusion.

## AI Coding Prompt
"Build the template gallery and detail pages per this document, plus a `renderTemplate` pure function per template that both the live preview and PDF engine can consume. Ensure every template passes the ATS-safety constraints in `developer/29-Validation-Rules.md`. Do not add template rendering logic directly inside `ResumeBuilder` components."

## Implementation Checklist
- [ ] Template gallery page with filters
- [ ] Template detail pages (SSG, one per template)
- [ ] `templateStore` implementation
- [ ] Shared `renderTemplate` / `renderTemplatePDF` pure functions
- [ ] ATS-safety lint check for new templates
- [ ] In-builder template switcher

## Testing Checklist
- [ ] Visual regression tests per template at each breakpoint
- [ ] Switching templates preserves all resume content (integration test)
- [ ] ATS-safety lint runs in CI against all templates
- [ ] Accessibility audit on gallery and detail pages

## AI Implementation Contract
- Every new template must pass the ATS-safety lint (single-column, no tables, no text-in-images, standard fonts) before being added to the gallery — no exceptions for "creative" templates.
- Switching templates must never mutate or delete `resumeStore` content — `templateStore` and `resumeStore` must remain fully decoupled.
- Do not hardcode template-specific rendering logic inside shared builder components; keep it isolated per template definition and composed via the shared `renderTemplate` function.
- Any new template must ship with both a preview renderer and a PDF renderer kept in sync, so exported PDFs always match the on-screen preview.
