# 16 — Resume Keyword Matcher

## Purpose
Compare a resume against a target job description and show which important keywords are present, missing, or weakly represented, helping the user tailor their resume per application.

## Problem Statement
Many ATS systems and recruiters filter/rank resumes based on keyword overlap with the job description. Users don't know which specific terms matter or how well their resume currently covers them.

## Business Goal
Provide a high-utility, repeat-use tool (since users tailor per application) that drives frequent return visits and reinforces the "actually useful, not just generic advice" positioning.

## Target User
"The Career Switcher" (Marcus) primarily, and "The Frequent Applicant" (Aisha), who repeats this process for every application.

## User Story
As a job seeker, I want to paste a job description and see which important keywords my resume is missing, so that I can tailor my resume to this specific application quickly.

## Success Metrics
- Number of job descriptions analyzed per active user (repeat usage indicator).
- % of "missing keyword" suggestions subsequently added to the resume in the builder.
- Time from pasting a job description to receiving results.

## Page Layout
Two-input layout: job description paste area and (by default) the current resume from `resumeStore`. Results show a match percentage, a list of matched keywords (`KeywordChip`, green), and missing keywords (`KeywordChip`, neutral/red) with one-click "add to skills" shortcuts where applicable.

## Component Tree
```
KeywordMatcherPage
├── NavBar
├── JobDescriptionInput (TextArea)
├── MatchSummary (percentage + ATSScoreGauge-style visual)
├── KeywordResultsGrid
│   ├── MatchedKeywordsList
│   │   └── KeywordChip (×N, matched)
│   └── MissingKeywordsList
│       └── KeywordChip (×N, missing, with "Add" action)
└── CTASection ("Edit in Builder")
```

## UI Elements
Large paste-friendly text area with placeholder guidance, match percentage display, matched/missing keyword chip lists, per-keyword "Add to Skills" quick-action button.

## Navigation
`/keyword-matcher` per `acsd/07-Routing.md`; "Add to Skills" dispatches directly into `resumeStore` without leaving the page; "Edit in Builder" navigates to `/builder`.

## Responsive Layout
- **320–767px**: stacked — job description input on top, results below, chips wrap naturally.
- **768px+**: side-by-side input and results, or input above a two-column matched/missing grid.

## State Management
Job description text is ephemeral `uiStore`/local component state (not persisted — job descriptions are often sensitive/company-specific and not meant to be stored). Resume data comes from `resumeStore`. Match results live in `atsStore` or a dedicated `keywordMatchStore` slice, recomputed on input change (debounced).

## Data Flow
Job description text + `resumeStore` content → `matchKeywords(resumeText, jobDescriptionText)` (pure function in `/lib/ats`) → structured result (matched terms, missing terms, match %) → UI render. "Add to Skills" dispatches a `resumeStore` action directly.

## Validation Rules
Job description input has a reasonable max length (e.g. 10,000 characters) with a visible counter; empty input disables the analyze action with an inline hint rather than an error.

## Algorithms
- **Keyword extraction**: tokenize job description text, filter stopwords, weight by frequency and by presence in likely "requirements"/"qualifications" sections (detected via common headers), producing a ranked candidate keyword list.
- **Matching**: case-insensitive, stemmed/lemmatized comparison against resume text (summary, experience bullets, skills) to determine matched vs. missing status, with partial-credit for close variants (e.g. "manage" vs. "management").
- **Match score**: matched keyword weight / total candidate keyword weight, expressed as a percentage.

## Local Storage Keys
None for job description text (intentionally not persisted, see State Management). Any "Add to Skills" action writes through the normal `resumeforge:resumes:{id}` key via `resumeStore`.

## Error Handling
If job description text is too short to extract meaningful keywords, show a friendly inline message asking for more detail rather than a low/misleading score.

## Loading States
Analysis is near-instant (client-side text processing); a brief `LoadingSkeleton` or spinner covers the sub-200ms computation window for perceived responsiveness on slower devices.

## Empty States
Before any job description is pasted, show an `EmptyState` with a short explanation and example of what to paste.

## Accessibility
Keyword chips include a text status (e.g. "Matched: Project Management") available to screen readers, not conveyed by color alone; "Add to Skills" buttons have clear accessible names including the specific keyword.

## Keyboard Navigation
Tab from text area to analyze trigger (if not auto-triggered) to keyword chip list, each "Add" action independently focusable and operable.

## Animations
Chips fade/slide in as results compute (150–200ms); disabled under `prefers-reduced-motion`.

## Performance Requirements
Matching computation must complete within 300ms for typical job description lengths to feel instantaneous as the user pastes/edits text.

## Security Considerations
Job description text is processed entirely client-side and never transmitted or stored, since it may contain confidential/internal company information the user shouldn't be asked to upload anywhere.

## SEO Requirements
`/keyword-matcher` targets "resume keyword matcher" / "ATS keyword checker" and similar terms; unique title/meta description; see `developer/27-SEO.md`.

## Acceptance Criteria
- [ ] User can paste a job description and get a match score within 300ms.
- [ ] Missing keywords are clearly distinguished from matched ones without relying on color alone.
- [ ] "Add to Skills" correctly updates the resume without navigating away.
- [ ] No job description content is ever transmitted or persisted.

## Developer Notes
Keep the keyword extraction and matching algorithm in `/lib/ats` as pure functions shared conceptually with the ATS Checker's scoring approach, avoiding duplicated tokenization logic (Single Responsibility / DRY).

## Future Enhancements
- Support pasting multiple job descriptions to find common cross-application keyword themes.
- Suggested bullet rewrites incorporating missing keywords naturally (linking to `features/20-Bullet-Optimizer.md`).

## AI Coding Prompt
"Implement the Keyword Matcher page and a pure `matchKeywords(resumeText, jobDescriptionText)` function per this document. Job description text must never be persisted to LocalStorage or transmitted over the network. Reuse tokenization utilities shared with the ATS Checker where possible."

## Implementation Checklist
- [ ] `/keyword-matcher` page and layout
- [ ] Job description text area (non-persisted)
- [ ] `matchKeywords` pure function
- [ ] Matched/missing keyword chip lists
- [ ] "Add to Skills" quick action wired to `resumeStore`

## Testing Checklist
- [ ] Unit tests for keyword extraction and matching against sample job descriptions
- [ ] Confirm job description text is never written to LocalStorage (automated check)
- [ ] Accessibility audit on keyword chip status conveyance
- [ ] Performance test confirming sub-300ms analysis on typical input length

## AI Implementation Contract
- Job description text must never be persisted to LocalStorage or transmitted to any server — it is ephemeral, session-only input, given its likely confidential content.
- Keyword matching logic must be a pure, client-side function; do not introduce a paid NLP/AI API for this feature.
- "Add to Skills" and similar quick actions must update `resumeStore` directly and immediately reflect in the builder without requiring navigation.
- Keyword status (matched/missing) must be conveyed via text/label, not color alone.
- Share tokenization/text-processing utilities with `features/15-ATS-Checker.md` rather than duplicating logic.
