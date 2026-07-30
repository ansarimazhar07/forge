# 22 — Cover Letter Builder

## Purpose
Let users generate and edit a matching cover letter drawing on their existing resume data, reducing duplicate data entry and speeding up the application process.

## Problem Statement
Writing a cover letter from scratch, especially one tailored per application, is time-consuming. Users already have most of the relevant information in their resume and shouldn't need to re-enter it.

## Business Goal
Extend session value and time-on-product by covering the full application package (resume + cover letter), increasing the likelihood ResumeForge becomes the user's go-to tool for every application.

## Target User
"The Frequent Applicant" (Aisha), who needs to produce tailored cover letters quickly and repeatedly, and "The Career Switcher" (Marcus), who needs to explain his transition in a cover letter's narrative form.

## User Story
As a job seeker, I want to generate a cover letter draft using my existing resume information and a few details about the job I'm applying to, so that I don't have to start from a blank page each time.

## Success Metrics
- % of resume-builder users who also complete a cover letter.
- Average edits made to a generated draft (indicates whether the starting draft is genuinely useful vs. needing heavy rework).

## Page Layout
Standalone tool page (`/cover-letter-builder`) with a short input form (company name, role title, optional job description paste, tone preference) and a generated, fully editable cover letter draft with live preview, mirroring the resume builder's two-pane pattern.

## Component Tree
```
CoverLetterBuilderPage
├── NavBar
├── TwoPaneLayout
│   ├── CoverLetterInputForm
│   │   ├── TextField (company name)
│   │   ├── TextField (role title)
│   │   ├── TextArea (job description, optional)
│   │   └── SelectField (tone)
│   └── CoverLetterPreview
├── DownloadButton (PDF export via PDF Engine)
```

## UI Elements
Input form fields, generated/editable letter body text area, live preview pane, download button, "Regenerate" action to produce a fresh draft from the same inputs.

## Navigation
`/cover-letter-builder` per `acsd/07-Routing.md`; export uses the same PDF Engine as the resume (`features/14-PDF-Engine.md`).

## Responsive Layout
- **320–767px**: stacked, Edit/Preview toggle mirroring the Resume Builder's mobile pattern.
- **1024px+**: full side-by-side `TwoPaneLayout`.

## State Management
`coverLetterStore` (see `acsd/08-State-Management.md`) holds the draft content, linked to the active `resumeId`. Draft generation reads from `resumeStore` (personal info, most recent experience, key skills) to pre-fill relevant details.

## Data Flow
`resumeStore` data + form inputs (company, role, job description, tone) → `generateCoverLetterDraft(resume, inputs)` (pure, template-based function in `/lib/generators`) → editable draft text → user edits → debounced persistence to `resumeforge:coverLetters:{resumeId}` → export via PDF Engine.

## Validation Rules
Company name and role title required to generate a meaningful draft; job description field is optional but, if provided, is used only for phrasing hints (not persisted, consistent with `features/16-Resume-Keyword-Matcher.md`'s privacy handling of job description text).

## Algorithms
`generateCoverLetterDraft` uses a structured template: opening paragraph (role + company + enthusiasm framing), body paragraph(s) pulling 1–2 relevant achievements from `resumeStore.experience`, closing paragraph (call to action), assembled and lightly varied by tone selection — deterministic and template-based, not a paid generative AI API call.

## Local Storage Keys
`resumeforge:coverLetters:{resumeId}` stores the draft cover letter content, linked to its associated resume.

## Error Handling
If `resumeStore` lacks enough content to generate a meaningful draft (e.g. no experience entries), show a friendly prompt directing the user to complete more of their resume first, or offer a generic template as a fallback.

## Loading States
Generation is near-instant (client-side); a brief `LoadingSkeleton` in the preview pane covers the sub-300ms generation window for consistency with the Resume Builder's feel.

## Empty States
Before generation, show an `EmptyState` explaining the flow and referencing incomplete resume data if relevant.

## Accessibility
Same standards as the Resume Builder — labeled fields, live-region announcement on draft regeneration, keyboard-operable Edit/Preview toggle.

## Keyboard Navigation
Full tab order through form fields, generated letter body (editable text area), and download/regenerate actions.

## Animations
Consistent with Resume Builder patterns — subtle fade on regeneration, disabled under `prefers-reduced-motion`.

## Performance Requirements
Generation under 300ms; export performance requirements match `features/14-PDF-Engine.md`.

## Security Considerations
Same as Resume Builder — all processing is client-side; job description input (if used) is not persisted, consistent with `features/16-Resume-Keyword-Matcher.md`.

## SEO Requirements
`/cover-letter-builder` targets "free cover letter builder," "cover letter generator" and similar terms; unique title/meta description; see `developer/27-SEO.md`.

## Acceptance Criteria
- [ ] User can generate a cover letter draft from resume data plus minimal additional input.
- [ ] Draft is fully editable and persists across reloads via LocalStorage.
- [ ] Export produces a clean, watermark-free PDF matching the preview.
- [ ] No paid AI API is used in generation.

## Developer Notes
Reuse the PDF Engine's rendering pipeline (`features/14-PDF-Engine.md`) for cover letter export rather than building a separate export mechanism, to avoid duplicated logic.

## Future Enhancements
- Multiple cover letter templates matching resume template styles.
- Saved cover letter history per resume for quick reuse across similar applications.

## AI Coding Prompt
"Implement the Cover Letter Builder page with a template-based `generateCoverLetterDraft` function drawing on existing `resumeStore` data, per this document. Persist drafts to LocalStorage under `resumeforge:coverLetters:{resumeId}`. Reuse the existing PDF Engine for export. No paid AI API calls."

## Implementation Checklist
- [ ] `/cover-letter-builder` page and two-pane layout
- [ ] `generateCoverLetterDraft` template-based function
- [ ] `coverLetterStore` implementation
- [ ] LocalStorage persistence under the defined key
- [ ] PDF export reusing the PDF Engine

## Testing Checklist
- [ ] Unit tests for draft generation across varied resume completeness levels
- [ ] Integration test: edit → autosave → reload → draft restored
- [ ] Export test confirming PDF matches preview
- [ ] Accessibility audit consistent with Resume Builder standards

## AI Implementation Contract
- Cover letter generation must be deterministic and template-based, drawing only on the user's own resume data — do not use a paid generative AI API.
- Persist drafts under the `resumeforge:coverLetters:{resumeId}` key, linked explicitly to their source resume, not as an orphaned standalone document.
- Reuse the existing PDF Engine (`features/14-PDF-Engine.md`) for export rather than duplicating PDF generation logic.
- If job description input is used as a generation hint, do not persist it, consistent with the privacy handling in `features/16-Resume-Keyword-Matcher.md`.
