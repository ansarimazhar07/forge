# 23 — LinkedIn Tools

## Purpose
Provide a small suite of tools that help users translate their resume content into optimized LinkedIn profile sections (headline, About summary, experience descriptions), since most job seekers maintain both simultaneously.

## Problem Statement
Users who build a strong resume on ResumeForge often have an outdated or misaligned LinkedIn profile. Manually reformatting resume content for LinkedIn's different structure and character limits is tedious and easy to get wrong.

## Business Goal
Increase the utility (and return-visit rate) of ResumeForge beyond the single PDF-export moment by extending value to the user's broader job-search presence, reinforcing the "free forever" trust position.

## Target User
"The Career Switcher" (Marcus) and "The Frequent Applicant" (Aisha), who maintain an active LinkedIn presence alongside resume applications.

## User Story
As a job seeker with a completed resume in ResumeForge, I want to generate a LinkedIn headline and About section from my existing resume data, so I don't have to rewrite the same information from scratch in a different format.

## Success Metrics
- Percentage of resume-builder users who visit `/linkedin-tools` in the same session.
- Copy-to-clipboard usage rate for generated content.

## Page Layout
1. Hub page (`/linkedin-tools`) listing available sub-tools: Headline Generator, About Section Generator, Experience Bullet Converter.
2. Each sub-tool: source panel (pulls from active resume in `resumeStore`, editable) + generated output panel with character count against LinkedIn's limits + copy button.

## Component Tree
```
LinkedInToolsPage
├── ToolTabs (Headline | About | Experience Bullets)
├── SourcePanel
│   └── TextArea / SectionCard (pulled from resumeStore)
├── OutputPanel
│   ├── GeneratedTextBlock
│   ├── CharacterCountBadge
│   └── CopyToClipboardButton
└── EmptyState (if no resume data exists yet)
```

## UI Elements
- Character count badges color-coded (green under limit, amber near limit, red over limit) using `KeywordChip`-style pill.
- Copy-to-clipboard button with confirmation toast.

## Navigation
Reachable via secondary tools menu and directly at `/linkedin-tools`, per `../acsd/07-Routing.md`.

## Responsive Layout
- Mobile (320–639px): source and output panels stack vertically, tabs become a horizontally scrollable row.
- Desktop (1024px+): source and output panels display side-by-side.

## State Management
Reads from `resumeStore` (read-only for this feature) via a dedicated selector; generated output is ephemeral `uiStore` state, not persisted, since it's a derived transformation of resume data that regenerates on demand.

## Data Flow
1. User arrives with an existing resume in `resumeStore` (or pastes content manually if none exists).
2. User selects a sub-tool tab.
3. A pure transformation function in `/lib/linkedin` converts resume fields (headline, summary, or experience bullets) into LinkedIn-formatted text, respecting character limits.
4. Output is displayed with a copy button; nothing is persisted or transmitted.

## Validation Rules
- Output must never exceed LinkedIn's published character limits (Headline: 220 characters; About: 2,600 characters; per-position description: 2,000 characters) — enforced in the transformation function, not just visually flagged.
- If source resume data for a section is empty, show `EmptyState` prompting the user to complete that section in the Builder first.

## Algorithms
- **Headline Generator**: combines `personalInfo.headline` (or most recent `experience[0].title`) with top 2–3 `skills` into a concise, keyword-forward headline within 220 characters, trimming intelligently at word boundaries.
- **About Generator**: restructures `summary` plus a condensed view of top experience highlights into LinkedIn's more narrative, first-person-friendly tone, respecting the 2,600-character limit.
- **Experience Bullet Converter**: reformats resume bullets (typically terser, ATS-oriented) into slightly more narrative LinkedIn-style bullets, without fabricating any content not present in the source.

## Local Storage Keys
None written by this feature — it only reads from existing `resumeforge:resumes:{id}` data (see `../acsd/10-LocalStorage.md`). No new keys are introduced.

## Error Handling
- If no active resume exists, show a friendly empty state directing the user to `/builder` rather than an error.
- If the transformation function encounters malformed source data, fail gracefully to a blank output with a retry option rather than throwing an unhandled error.

## Loading States
- Transformation is synchronous and fast (no network call); no loading spinner should be necessary beyond an optional instantaneous skeleton for perceived responsiveness.

## Empty States
- No active resume: `EmptyState` component with CTA to `/builder`.
- Section-specific empty source (e.g. no summary written): inline prompt to complete that section first.

## Accessibility
- Character count badges must not rely on color alone — include text ("212 / 220 characters").
- Copy button includes `aria-label="Copy generated LinkedIn headline to clipboard"` (adjusted per tool).
- Tabs use proper ARIA tab/tabpanel roles per `TabGroup` in `../acsd/06-Component-Library.md`.

## Keyboard Navigation
Tab-through order: tool tabs (arrow-key switchable) → source panel fields → output panel → copy button.

## Animations
Toast confirmation on copy (fade in/out, 200ms), disabled under `prefers-reduced-motion`.

## Performance Requirements
All transformations run client-side, synchronously, well under 50ms — no perceptible delay.

## Security Considerations
No data leaves the browser; this feature performs pure client-side text transformation of already-local resume data.

## SEO Requirements
- `/linkedin-tools` is a static, indexable landing page describing the tool suite, targeting "LinkedIn headline generator," "LinkedIn about section generator."
- Structured data: `SoftwareApplication` schema.

## Acceptance Criteria
- [ ] User can generate a LinkedIn headline, About section, and experience bullets from existing resume data.
- [ ] All outputs respect LinkedIn's character limits.
- [ ] Copy-to-clipboard works across major browsers.
- [ ] Feature functions fully without any network request.

## Developer Notes
- Keep transformation logic in `/lib/linkedin` as pure functions, independent of UI, per `../acsd/04-System-Architecture.md`.
- Reuse `resumeStore` selectors rather than duplicating resume-reading logic.

## Future Enhancements
- LinkedIn skills-section suggestions cross-referenced with the Skills Generator (`19-Skills-Generator.md`).
- Recommendation-request message drafting tool.

## AI Coding Prompt
"Build the LinkedIn Tools feature as described in this document. Implement pure transformation functions in `/lib/linkedin` that convert existing resume data into LinkedIn-formatted headline, About section, and experience bullets, respecting LinkedIn's character limits. Do not persist generated output or transmit resume data anywhere. Reuse existing shared components from the component library."

## Implementation Checklist
- [ ] Hub page with tabbed sub-tools
- [ ] Headline generator with 220-char enforcement
- [ ] About generator with 2,600-char enforcement
- [ ] Experience bullet converter with 2,000-char enforcement
- [ ] Copy-to-clipboard on all outputs
- [ ] Empty state for missing resume/source data

## Testing Checklist
- [ ] Character limit enforcement unit tests for each sub-tool
- [ ] Empty-resume-state manual test
- [ ] Keyboard-only navigation test across tabs
- [ ] Copy-to-clipboard cross-browser test

## AI Implementation Contract
- Do not transmit resume content to any server or third-party API as part of this feature — all transformation must be client-side, per `../acsd/01-Product-Vision.md`.
- Do not fabricate resume content that doesn't exist in the source data (e.g. inventing skills or achievements not present in the resume).
- Enforce LinkedIn character limits in the transformation logic itself, not only via UI warnings.
- Reuse existing shared components and state selectors; do not duplicate resume-reading logic already defined in `08-State-Management.md`.
