# 15 — ATS Checker

## Purpose
Analyze a resume for ATS-parsing risk and give the user a clear score plus specific, actionable fixes.

## Problem Statement
Users cannot see how an ATS "reads" their resume. Formatting choices that look fine visually (tables, columns, graphics, unusual fonts) can silently break parsing and cause qualified candidates to be filtered out before a human ever sees their application.

## Business Goal
Deliver a concrete, trust-building "score" moment that demonstrates the product's expertise and encourages users to fix issues within ResumeForge itself (driving builder engagement) rather than leaving to guess.

## Target User
"The Career Switcher" (Marcus) and "The First-Timer" (Priya) most directly — both need concrete reassurance that their resume will actually be seen.

## User Story
As a job seeker, I want to see an ATS-friendliness score and specific reasons behind it, so that I know exactly what to fix before I submit my resume.

## Success Metrics
- % of users who improve their score after receiving feedback (re-check delta).
- Correlation between high in-app score and self-reported interview callback improvements (long-term, qualitative).
- Engagement: % of ATS Checker users who proceed to edit their resume in `/builder`.

## Page Layout
Standalone tool page (`/ats-checker`) allowing either: (a) analysis of the resume currently in `resumeStore`, or (b) upload of an external resume file for one-off analysis. Results show an `ATSScoreGauge`, a breakdown list of passed/failed checks, and direct links to fix each issue in the builder.

## Component Tree
```
ATSCheckerPage
├── NavBar
├── ResumeSourceSelector (Current Resume | Upload a File)
├── FileDropzone (conditional)
├── ATSScoreGauge
├── CheckResultsList
│   └── CheckResultItem (×N, pass/fail/warn)
└── CTASection ("Fix in Builder")
```

## UI Elements
Source selector toggle, file dropzone, animated score gauge (Chart.js), expandable check-result items with explanation text, "Fix this" deep links into `/builder`.

## Navigation
`/ats-checker` per `acsd/07-Routing.md`; "Fix this" links route to `/builder` with the relevant section scrolled into view.

## Responsive Layout
- **320–767px**: stacked — selector, gauge, then results list, full-width cards.
- **768px+**: gauge and summary in a sidebar alongside a scrollable results list.

## State Management
Reads from `resumeStore` if analyzing the current resume; otherwise uses a local, non-persisted draft state for an uploaded file (via the PDF Engine's import pipeline, `features/14-PDF-Engine.md`). Results are held in `atsStore` and recomputed reactively when source data changes.

## Data Flow
`resumeStore` (or uploaded/parsed draft) → `runAtsChecks(resume)` (pure function in `/lib/ats`) → structured results (score + per-check pass/fail/detail) → `atsStore` → UI renders `ATSScoreGauge` and `CheckResultsList`.

## Validation Rules
Not user-input validation in the traditional sense; rather, each "check" is itself a validation rule against resume structure/content — see Algorithms below and `developer/29-Validation-Rules.md` for the canonical list of checks.

## Algorithms
`runAtsChecks` evaluates a fixed set of deterministic checks, each contributing to an overall score, for example:
- Contact info present and correctly formatted (name, email, phone).
- No tables/multi-column layout in the selected template.
- Standard section headers present (e.g. "Experience," not an unusual custom label an ATS may not recognize).
- Reasonable bullet length (not excessively long, not empty).
- Date formats consistent and parsable.
- File type/format is ATS-safe (when analyzing an uploaded PDF).
Score is a weighted sum of passed checks over total possible checks, expressed as a percentage and a qualitative band (Poor/Fair/Good/Excellent) using the color tokens from `acsd/05-Design-System.md`.

## Local Storage Keys
None written by this feature directly; it reads `resumeforge:resumes:{id}` via `resumeStore` when analyzing the current resume.

## Error Handling
If an uploaded file fails to parse, show a clear error and offer to analyze the current builder resume instead, or manual entry — never a dead end.

## Loading States
Score computation is near-instant for the current resume; for uploaded files, an `ImportProgressIndicator`-style state covers the parse step before checks run.

## Empty States
If no resume exists yet (no current draft, no upload), show an `EmptyState` directing the user to `/builder` or to upload a file.

## Accessibility
Score gauge includes a text-equivalent summary (e.g. "78 out of 100 — Good") for screen reader users, not conveyed by color/visual gauge alone; check results use semantic pass/fail icons plus text labels, not color alone.

## Keyboard Navigation
Tab through source selector, dropzone (via keyboard-triggered file input), and each expandable check-result item (operable via Enter/Space).

## Animations
Gauge fill animates once on result load (400–600ms ease-out); disabled under `prefers-reduced-motion`, showing the final state immediately instead.

## Performance Requirements
Check computation completes in well under 500ms for a typical resume so the experience feels instantaneous.

## Security Considerations
Analysis runs entirely client-side; an uploaded file for one-off analysis is processed in-memory only and never transmitted or persisted beyond the current session unless the user explicitly saves it as a resume.

## SEO Requirements
`/ats-checker` targets "ATS resume checker free" and related keywords; unique title/meta description; structured data as a free `SoftwareApplication` feature. See `developer/27-SEO.md`.

## Acceptance Criteria
- [ ] User receives a numeric score and qualitative band immediately after analysis.
- [ ] Each check clearly explains what passed/failed and why.
- [ ] "Fix this" links land the user in the correct builder section.
- [ ] Works both for the current in-progress resume and an uploaded file.

## Developer Notes
Keep `runAtsChecks` a pure, fully unit-testable function independent of UI, per `acsd/04-System-Architecture.md`; each check should be its own small function composed into the overall runner (Single Responsibility).

## Future Enhancements
- Industry-specific check profiles (e.g. stricter checks for highly automated-screening industries).
- Historical score tracking across edits within a session.

## AI Coding Prompt
"Implement the ATS Checker page and a pure `runAtsChecks(resume)` function in `/lib/ats` composed of small, individually testable check functions, per this document. Do not call any external API for scoring — all checks must be deterministic and run client-side."

## Implementation Checklist
- [ ] `/ats-checker` page and layout
- [ ] Resume source selector (current vs. upload)
- [ ] `runAtsChecks` pure function with composable individual checks
- [ ] `ATSScoreGauge` component
- [ ] `CheckResultsList` with deep links into builder

## Testing Checklist
- [ ] Unit tests for each individual check function
- [ ] Snapshot tests for a range of sample resumes (strong/weak/edge cases)
- [ ] Accessibility audit confirming score is conveyed via text, not color alone
- [ ] Manual test of "Fix this" deep-linking into correct builder section

## AI Implementation Contract
- All ATS checks must be deterministic, client-side, pure functions — never delegate scoring to an external or paid API.
- Score and check results must always be conveyed with text, not color/icon alone, to satisfy accessibility requirements in `developer/31-Accessibility.md`.
- Do not persist uploaded one-off analysis files; they exist only for the duration of the analysis unless the user explicitly saves the result as a resume via the normal builder flow.
- New checks must be added as isolated, individually testable functions composed into `runAtsChecks`, not inlined into a single large function.
- Keep the scoring rubric's weights documented in `developer/29-Validation-Rules.md` so changes to scoring logic are traceable.
