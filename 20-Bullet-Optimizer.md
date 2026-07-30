# 20 — Bullet Optimizer

## Purpose
Rewrite weak resume bullet points into stronger, achievement-oriented, ATS-friendly bullets using rule-based heuristics (strong action verbs, quantification prompts, conciseness).

## Problem Statement
Many resume bullets are vague, passive, or task-focused rather than achievement-focused (e.g. "Responsible for managing a team" instead of "Led a team of 8, improving output by 20%"). Users often don't know how to reframe their own experience effectively.

## Business Goal
Directly improve resume quality at the most impactful content level (bullet points), reinforcing the product's role as an active writing coach, and feeding positively into ATS Checker and Keyword Matcher scores.

## Target User
All personas, but especially "The First-Timer" (Priya) and "The Career Switcher" (Marcus), who most need help reframing experience.

## User Story
As a job seeker, I want my resume bullet points reviewed for weak phrasing and given stronger alternatives, so that my resume reads as achievement-focused rather than task-focused.

## Success Metrics
- % of flagged bullets where a suggestion is accepted.
- Average bullet "strength score" improvement pre/post optimization within a session.

## Page Layout
Accessible both as a standalone tool (`/bullet-optimizer`, paste-your-own-bullet mode) and inline within the Builder's `ExperienceEntryForm`/`ProjectEntry` bullet fields via a small "Optimize" action per bullet.

## Component Tree
```
BulletOptimizerPage (standalone)
├── NavBar
├── BulletInputList (paste or select from current resume)
├── BulletAnalysisCard (×N)
│   ├── OriginalBulletText
│   ├── WeaknessFlags (e.g. "Passive voice", "No quantification", "Weak verb")
│   └── SuggestedRewrite(s) (with "Use This" action)
└── CTASection ("Apply to Builder")

Inline (within Builder)
BulletPointEditor
└── OptimizeButton → opens BulletAnalysisCard inline/popover
```

## UI Elements
Bullet input/paste area, weakness flag tags, suggested rewrite cards with "Use This" action, inline optimize button within the builder's bullet fields.

## Navigation
`/bullet-optimizer` per `acsd/07-Routing.md`; inline usage requires no navigation, operating as a popover/expansion within `/builder`.

## Responsive Layout
- **320–767px**: bullet analysis cards stack vertically, full-width; inline optimize popover renders as a bottom sheet.
- **768px+**: side-by-side original vs. suggested rewrite comparison layout.

## State Management
Standalone mode uses local, ephemeral state for pasted bullets not yet part of a saved resume. Inline mode operates directly against the relevant bullet string within `resumeStore` (via `ExperienceEntry.bullets` or `ProjectEntry.bullets`), replacing it only on explicit "Use This" confirmation.

## Data Flow
Bullet text → `analyzeBullet(text)` (pure function in `/lib/bullets`) → weakness flags + one or more suggested rewrites → user reviews → "Use This" replaces the original string in the relevant array within `resumeStore` (inline) or is copied for manual use (standalone-only mode).

## Validation Rules
Bullet input has a reasonable min/max length for meaningful analysis (e.g. 10–300 characters); empty bullets are skipped, not flagged as "weak."

## Algorithms
`analyzeBullet` applies a set of deterministic heuristic checks and rewrite strategies:
- **Weak verb detection**: flags common weak openers ("Responsible for," "Worked on," "Helped with") against a curated strong-verb list (shared with `features/21-Action-Verbs.md`).
- **Passive voice detection**: simple pattern-based detection (e.g. "was," "were" + past participle patterns).
- **Quantification prompt**: flags bullets lacking any numeral/metric and suggests the user add one (e.g. "% improved," "# of people," "$ amount"), without fabricating a number itself.
- **Rewrite generation**: template-based reconstruction substituting a strong action verb and restructuring toward an "Action + Task + Result" shape, using the user's own words wherever possible rather than inventing achievements.

## Local Storage Keys
None new for standalone paste mode (ephemeral); inline mode writes through the existing `resumeforge:resumes:{id}` key via normal bullet edits in `resumeStore`.

## Error Handling
If a bullet is too short/ambiguous to meaningfully analyze, show a neutral message ("Add a bit more detail for suggestions") rather than a forced, low-quality rewrite.

## Loading States
Analysis is near-instant client-side computation; a brief spinner may be shown purely for perceived affordance on very long bullet lists.

## Empty States
Standalone mode's `EmptyState` invites the user to paste a bullet or pull from their current resume; inline mode has no empty state since it's contextual to an existing field.

## Accessibility
Weakness flags are text-labeled tags, not color-only indicators; suggested rewrite cards are structured with clear headings ("Original" / "Suggested") readable by screen readers in order.

## Keyboard Navigation
Tab through bullet input, analysis cards, and "Use This" actions; inline optimize popover is keyboard-dismissible (Escape) and returns focus to the originating bullet field.

## Animations
Subtle highlight/fade when suggestions appear; disabled under `prefers-reduced-motion`.

## Performance Requirements
Analysis must complete in under 200ms per bullet for the inline experience to feel seamless while editing.

## Security Considerations
Entirely client-side; no bullet content is transmitted externally as part of this feature.

## SEO Requirements
`/bullet-optimizer` targets "resume bullet point examples," "strong resume bullet points" and similar terms; unique title/meta description; see `developer/27-SEO.md`.

## Acceptance Criteria
- [ ] Weak bullets are flagged with a clear, specific reason.
- [ ] At least one concrete rewrite suggestion is offered per flagged bullet.
- [ ] Inline "Optimize" within the builder updates the correct bullet without disrupting other content.
- [ ] No fabricated metrics/achievements are inserted — the tool prompts the user to supply real numbers rather than inventing them.

## Developer Notes
Share the strong-verb list and any text-heuristic utilities between this feature and `features/21-Action-Verbs.md` to avoid duplicated data (Single Responsibility / DRY).

## Future Enhancements
- Industry-specific rewrite templates (e.g. different phrasing conventions for technical vs. sales roles).
- Bulk "optimize all bullets" action from within the builder.

## AI Coding Prompt
"Implement the Bullet Optimizer with a pure `analyzeBullet(text)` function per this document, covering weak-verb detection, passive-voice detection, and quantification prompts, plus template-based rewrite suggestions. Never fabricate specific metrics on the user's behalf — always prompt them to supply real numbers."

## Implementation Checklist
- [ ] `/bullet-optimizer` standalone page
- [ ] Inline "Optimize" action within builder bullet fields
- [ ] `analyzeBullet` pure function with composable heuristic checks
- [ ] Suggested rewrite generation logic
- [ ] Shared strong-verb list with Action Verbs feature

## Testing Checklist
- [ ] Unit tests for each heuristic check (weak verb, passive voice, quantification)
- [ ] Test that no fabricated numbers are ever inserted into a rewrite
- [ ] Accessibility audit on flag tags and rewrite card structure
- [ ] Integration test: inline "Use This" correctly updates the specific bullet in `resumeStore`

## AI Implementation Contract
- Bullet analysis and rewriting must be deterministic, rule/template-based, and client-side — do not use a paid generative AI API for this feature.
- Never fabricate specific metrics, numbers, or achievements on the user's behalf; the tool may prompt for quantification but must not invent figures.
- Inline "Use This" actions must update only the specific targeted bullet within `resumeStore`, never reordering or altering sibling bullets/entries.
- Share the strong-verb dataset with `features/21-Action-Verbs.md` rather than maintaining a duplicate list.
