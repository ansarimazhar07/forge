# 18 — Resume Summary Generator

## Purpose
Help users write a strong professional summary by generating draft options from structured inputs (role, years of experience, key skills) that the user can edit and adopt.

## Problem Statement
The professional summary is often the hardest part of a resume to write — users either skip it or write something generic. A guided generator gets them a strong starting point without needing to be a professional writer.

## Business Goal
Increase the completeness and quality of resumes produced (summaries are a top scored field in `features/15-ATS-Checker.md`) while reinforcing the product's role as an active writing assistant, not just a formatter.

## Target User
"The First-Timer" (Priya) and "The Career Switcher" (Marcus), both of whom struggle to self-describe concisely.

## User Story
As a job seeker, I want to answer a few simple questions about my role and experience and get a draft summary I can edit, so that I don't have to write one from scratch.

## Success Metrics
- % of generated summaries edited and adopted into the resume vs. discarded.
- Time saved vs. self-reported "would have taken longer to write myself" (qualitative).

## Page Layout
Standalone tool page (`/resume-summary-generator`) with a short guided input form (target role/title, years of experience, 3–5 key skills or strengths, tone preference) and a results panel showing 2–3 generated draft options to choose from and edit.

## Component Tree
```
SummaryGeneratorPage
├── NavBar
├── GuidedInputForm
│   ├── TextField (target role)
│   ├── SelectField (years of experience range)
│   ├── SkillsTagInput (key skills/strengths)
│   └── SelectField (tone: Confident | Concise | Friendly)
├── GeneratedOptionsList
│   └── SummaryOptionCard (×2–3, with "Use This" action)
└── EditableSummaryField (final, editable before committing)
```

## UI Elements
Guided form fields, tag input for skills, generated option cards with "Use This" buttons, an editable text area showing the chosen/edited summary before it's saved to the resume.

## Navigation
`/resume-summary-generator` per `acsd/07-Routing.md`; "Save to Resume" commits into `resumeStore.summary` and can optionally navigate to `/builder`.

## Responsive Layout
- **320–767px**: stacked form → generated options as a vertically scrollable list.
- **768px+**: form on one side, generated options in a results panel alongside.

## State Management
Form inputs are local component state (ephemeral, not persisted independently). Generated options are held transiently in a local state array. Only the final, user-approved summary is written to `resumeStore.summary`.

## Data Flow
Form inputs → `generateSummaryOptions(inputs)` (pure, template/rule-based function in `/lib/generators`, not a paid AI API) → array of draft summary strings → user selects/edits one → commit to `resumeStore.summary` → autosave via existing builder persistence (`acsd/10-LocalStorage.md`).

## Validation Rules
Target role field required to generate meaningful output; skills tag input capped at a reasonable count (e.g. 8) to keep summaries concise; generated/edited summary enforces a soft max length (e.g. 500 characters) with a visible counter, consistent with resume-summary best practices.

## Algorithms
`generateSummaryOptions` uses a deterministic template-substitution approach: a small library of professional-summary sentence templates parameterized by role, experience range, top skills, and tone, combined and lightly varied to produce 2–3 distinct options — explicitly not a paid generative AI API call, per `acsd/03-Tech-Stack.md`.

## Local Storage Keys
None new — final summary is stored via the existing `resumeforge:resumes:{id}` key as part of the `Resume` object (`acsd/09-Data-Model.md`).

## Error Handling
If required inputs are missing, disable generation with an inline hint rather than a hard error; if template generation somehow yields an empty result (edge case), fall back to a single safe generic template rather than showing nothing.

## Loading States
Generation is near-instant (client-side template logic); a brief, deliberate short delay/animation may be used to make the "generating" moment feel substantive, without misleading the user about an external AI call being made.

## Empty States
Before generation, show an `EmptyState` explaining the guided flow; if a user has no summary at all yet in their resume, the builder's summary section should suggest this tool as a next step.

## Accessibility
Tag input for skills is keyboard-operable (add via Enter, remove via a focusable remove button per tag); generated option cards are structured as a proper radio-group-like selectable list, not bare clickable `div`s.

## Keyboard Navigation
Full tab order through form fields, generated options (selectable via keyboard), and the final editable field.

## Animations
Subtle fade/stagger when generated options appear (150–200ms); disabled under `prefers-reduced-motion`.

## Performance Requirements
Generation should feel instant (under 300ms) since it's local template logic, not a network call.

## Security Considerations
All generation happens client-side with no data transmission; the inputs (role, skills) are lower-sensitivity but still handled per the same privacy-first defaults as the rest of the product.

## SEO Requirements
`/resume-summary-generator` targets "resume summary generator free" and similar terms; unique title/meta description; see `developer/27-SEO.md`.

## Acceptance Criteria
- [ ] User can generate 2–3 distinct, usable summary drafts from simple inputs.
- [ ] Generated drafts are fully editable before being saved.
- [ ] No paid AI API is used to generate content.
- [ ] Saved summary correctly populates `resumeStore.summary` and appears in the builder/preview.

## Developer Notes
Keep the sentence-template library data-driven (e.g. a structured array of template strings with placeholders) so new templates/tones can be added without touching component code — reinforces reusability and single responsibility.

## Future Enhancements
- Additional tone options and industry-specific template sets.
- Optional self-hosted open-source language model integration for more varied phrasing, contingent on it remaining free and self-hostable, with explicit human sign-off per `acsd/03-Tech-Stack.md`.

## AI Coding Prompt
"Implement the Resume Summary Generator using a deterministic, template-based `generateSummaryOptions` function per this document — no external or paid generative AI API calls. Ensure generated drafts are always presented as editable, never auto-committed to the resume."

## Implementation Checklist
- [ ] `/resume-summary-generator` page and layout
- [ ] Guided input form
- [ ] `generateSummaryOptions` template-based pure function
- [ ] Generated options list with selection
- [ ] Editable final field committing to `resumeStore.summary`

## Testing Checklist
- [ ] Unit tests for `generateSummaryOptions` across varied inputs (different roles/tones)
- [ ] Confirm no network requests fire during generation
- [ ] Accessibility audit on tag input and option selection
- [ ] Integration test: save flow correctly updates resume preview

## AI Implementation Contract
- Summary generation must be deterministic, template-based, and fully client-side — do not integrate a paid generative AI API for this feature.
- Generated content must always be presented as an editable draft; never auto-commit a generated summary to the resume without explicit user confirmation.
- Keep the template library data-driven and separate from UI components so it can be extended without code changes to the page itself.
- Respect the soft length limit and validation rules for the summary field consistently with `developer/29-Validation-Rules.md`.
