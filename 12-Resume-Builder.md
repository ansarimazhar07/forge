# 12 — Resume Builder

## Purpose
The Resume Builder is the core product experience: a guided, section-by-section editor with a live preview that lets a user produce a complete, formatted resume.

## Problem Statement
Writing a resume from a blank page is intimidating and slow. Users need structure, immediate visual feedback, and confidence that their formatting is professional and ATS-safe without needing design skills.

## Business Goal
Enable a user to go from zero to a complete, exportable resume in under five minutes, which is the product's central promise (`acsd/01-Product-Vision.md`).

## Target User
All personas, but structured most directly around "The First-Timer" (Priya) and "The Frequent Applicant" (Aisha), who need speed and low friction respectively.

## User Story
As a job seeker, I want to fill in my information section by section and see exactly how my resume will look as I go, so that I can trust the final result before downloading it.

## Success Metrics
- Median time from first keystroke to first successful PDF export.
- % of started resumes that reach a "complete" state (all required fields filled).
- Return-session rate (users resuming a saved resume via LocalStorage).

## Page Layout
Two-pane layout on desktop (`TwoPaneLayout`): left pane is the section-by-section editor, right pane is the live `ResumePreview`. On mobile, the editor and preview are stacked, with a toggle to switch between "Edit" and "Preview" modes to preserve screen space.

## Component Tree
```
BuilderPage
├── NavBar
├── TwoPaneLayout
│   ├── EditorPane
│   │   ├── SectionReorderList
│   │   ├── PersonalInfoForm
│   │   ├── SummaryEditor
│   │   ├── ExperienceSection
│   │   │   └── ExperienceEntryForm (×N)
│   │   ├── EducationSection
│   │   │   └── EducationEntryForm (×N)
│   │   ├── SkillsSection
│   │   ├── ProjectsSection
│   │   ├── CertificationsSection
│   │   ├── LanguagesSection
│   │   └── CustomSectionEditor (×N)
│   └── PreviewPane
│       └── ResumePreview
├── ProgressBar (completeness indicator)
└── DownloadButton
```

## UI Elements
Text fields, text areas, date range pickers, drag handles for reordering, add/remove entry buttons, template switcher, download button, autosave indicator ("Saved" toast/label).

## Navigation
Accessible at `/builder`. Deep-linkable per `acsd/07-Routing.md`; internal section navigation via `TabGroup` or scroll-to-section, not separate routes.

## Responsive Layout
- **320–767px**: stacked, single active pane at a time via Edit/Preview toggle; sticky bottom toolbar with Save/Preview/Download.
- **768–1023px**: stacked but both panes visible via vertical scroll.
- **1024px+**: full side-by-side `TwoPaneLayout`, preview updates live as editor changes.

## State Management
Primarily driven by `resumeStore` (see `acsd/08-State-Management.md`). Every field edit dispatches a store action; `ResumePreview` subscribes to the same store and re-renders reactively. `historyStore` powers undo/redo for destructive actions (e.g. deleting an experience entry).

## Data Flow
User input → component `onChange` → `resumeStore` action → debounced LocalStorage write (`resumeforge:resumes:{id}`) → `ResumePreview` re-render → (if ATS Checker panel is open) `atsStore` recomputation.

## Validation Rules
See `developer/29-Validation-Rules.md` for the full rule set. Summary: `fullName` and `email` required in `PersonalInfo`; email must match standard email format; at least one `ExperienceEntry` or `EducationEntry` recommended (soft warning, not hard block) before export.

## Algorithms
- **Completeness score**: weighted percentage based on filled required vs. optional fields, displayed via `ProgressBar`.
- **Autosave debounce**: 300–500ms delay after last keystroke before persisting to LocalStorage.

## Local Storage Keys
`resumeforge:resumes:{id}` (full resume object), `resumeforge:resumes:index` (updated on save), `resumeforge:templateSettings:{id}`.

## Error Handling
Field-level validation errors render via `InlineError` beneath the relevant input. Storage-write failures surface a non-blocking `Toast` warning without interrupting editing (see `developer/30-Error-Handling.md`).

## Loading States
On initial load, a `LoadingSkeleton` renders in place of the editor/preview while the stored resume (if any) is read from LocalStorage — typically near-instant, but the skeleton avoids a layout flash.

## Empty States
A brand-new resume shows an `EmptyState` per section (e.g. "No experience added yet — Add your first role") with a clear call-to-action button, never a blank confusing area.

## Accessibility
- Every form field has a visible, associated `<label>`.
- Drag-and-drop reordering (`SectionReorderList`) has a keyboard-operable alternative (move up/down buttons).
- Live preview updates are announced via a polite `aria-live` region summary (not on every keystroke, to avoid screen reader flooding) — e.g. debounced "Preview updated" announcement.

## Keyboard Navigation
Full tab order through all form fields in logical top-to-bottom order; reorder controls and add/remove buttons reachable and operable via keyboard; Escape closes any open modal (e.g. template switcher).

## Animations
Smooth expand/collapse for adding new entries (150–200ms); no motion on live preview updates beyond a subtle highlight flash indicating what changed, respecting `prefers-reduced-motion`.

## Performance Requirements
Live preview re-render must complete within one animation frame (~16ms) of a keystroke to avoid perceptible lag; heavy computation (e.g. ATS scoring) is debounced separately from raw text state updates.

## Security Considerations
All resume data stays in-browser; no network transmission occurs as part of core editing. Any optional feature that would transmit content (e.g. grammar check) must be a distinct, explicit user action per `acsd/04-System-Architecture.md`.

## SEO Requirements
`/builder` is a tool page, not a primary SEO landing target, but must still have a descriptive title/meta description and be included in the sitemap (see `developer/27-SEO.md`).

## Acceptance Criteria
- [ ] User can complete all resume sections and see a live, accurate preview.
- [ ] Resume autosaves to LocalStorage without user action.
- [ ] Reloading the page restores the in-progress resume.
- [ ] Export produces a PDF matching the live preview exactly.
- [ ] Fully operable via keyboard and screen reader.

## Developer Notes
Keep `ResumePreview` rendering logic template-agnostic — it should consume `Resume` + `templateId` and delegate actual visual layout to the selected template's renderer (see `features/13-Resume-Templates.md`).

## Future Enhancements
- Multiple resume versions per user with quick-switch UI.
- AI-assisted section suggestions (see `future/38-Future-Features.md`), always client-side or self-hosted, never a paid API.

## AI Coding Prompt
"Implement the Resume Builder page per this document's component tree, using `resumeStore` for state and the `Resume` type from `acsd/09-Data-Model.md`. Autosave to LocalStorage via the `/lib/storage` module on a debounce. Do not add any server-side persistence or authentication."

## Implementation Checklist
- [ ] Two-pane responsive layout
- [ ] All section editors (personal info, summary, experience, education, skills, projects, certifications, languages, custom)
- [ ] Section reordering (drag + keyboard alternative)
- [ ] Live preview synced to store
- [ ] Autosave with debounce
- [ ] Completeness progress bar
- [ ] Download button wired to PDF engine

## Testing Checklist
- [ ] Unit tests for `resumeStore` actions
- [ ] Integration test: edit → autosave → reload → data restored
- [ ] Accessibility audit (axe-core) passes with zero critical issues
- [ ] Manual keyboard-only walkthrough of full builder flow
- [ ] Visual regression test of `ResumePreview` against each template

## AI Implementation Contract
- Do not add any server round-trip as part of the core editing loop; all editing state changes must resolve locally.
- Keep `ResumePreview` template-agnostic; template-specific layout logic belongs in `features/13-Resume-Templates.md`, not hardcoded here.
- Preserve autosave-to-LocalStorage as the default behavior; do not make it opt-in or gate it behind any account concept.
- Any new resume section type must be added to the `Resume` schema in `acsd/09-Data-Model.md` in the same change, not represented as an ad-hoc local structure.
- Validation errors must never silently block export without a visible, actionable message to the user.
