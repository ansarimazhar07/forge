# 19 — Skills Generator

## Purpose
Help users identify and add relevant skills to their resume based on their target role, drawing from a curated, categorized skills database.

## Problem Statement
Users often under-list relevant skills simply because they don't think to mention them, which hurts both human readability and keyword-based ATS matching.

## Business Goal
Improve resume completeness and ATS keyword coverage (feeding positively into `features/15-ATS-Checker.md` and `features/16-Resume-Keyword-Matcher.md`) while remaining a lightweight, fast tool.

## Target User
"The Career Switcher" (Marcus), who needs help identifying transferable skills, and "The First-Timer" (Priya), who may not know standard industry terminology.

## User Story
As a job seeker, I want to see a list of relevant skills for my target role and quickly add the ones that apply to me, so that I don't miss important skills an employer or ATS is looking for.

## Success Metrics
- Average number of skills added per session via this tool.
- % overlap increase in `features/16-Resume-Keyword-Matcher.md` results after using this tool (proxy for usefulness).

## Page Layout
Standalone tool page (`/skills-generator`) with a role/industry search or select input, followed by categorized skill suggestion chips (Technical, Soft Skills, Tools/Software, Certifqable) that can be tapped to add directly to the resume.

## Component Tree
```
SkillsGeneratorPage
├── NavBar
├── RoleSearchInput (with autocomplete against curated role list)
├── SkillCategoryTabs
│   └── SkillSuggestionGrid
│       └── KeywordChip (×N, toggle add/remove state)
└── CurrentSkillsSummary (skills already on the resume, for reference)
```

## UI Elements
Autocomplete role search input, category tabs, toggleable skill chips reflecting added/not-added state, a small summary of skills already present on the resume to avoid duplicate suggestions.

## Navigation
`/skills-generator` per `acsd/07-Routing.md`; adding a skill updates `resumeStore` directly without navigating away.

## Responsive Layout
- **320–767px**: stacked — role search on top, category tabs as a horizontal scroll, chip grid wraps naturally.
- **768px+**: role search and category tabs in a sticky sidebar/header, chip grid in the main area.

## State Management
Role search query is local component state. Suggested skills for a given role come from a static, bundled dataset (no network call). Added/removed state reflects directly against `resumeStore.skills`, so chips always show accurate live status.

## Data Flow
Role input → lookup against curated `roleSkillsMap` dataset (bundled JSON) → categorized suggestion list → chip toggle → `resumeStore` action to add/remove a `SkillEntry` → `CurrentSkillsSummary` and resume preview update reactively.

## Validation Rules
Prevent duplicate skill entries (case-insensitive match against existing `resumeStore.skills`) when adding via chip toggle; free-text custom skill entry (for skills not in the curated list) goes through the same duplicate check and basic length limits.

## Algorithms
Simple lookup/matching against a static, versioned `roleSkillsMap` dataset; optionally fuzzy-matches the role search input against known role names for autocomplete (e.g. simple substring/Levenshtein-distance matching, no external API).

## Local Storage Keys
None new — writes go through the existing `resumeforge:resumes:{id}` key via `resumeStore`.

## Error Handling
If a searched role isn't found in the curated dataset, show a friendly fallback: a set of general, broadly-applicable skill suggestions plus an invitation to add custom skills manually.

## Loading States
Effectively instant since the dataset is bundled client-side; no meaningful loading state beyond input debounce for autocomplete.

## Empty States
Before a role is searched, show a small set of generally popular/starter skill suggestions rather than a blank page, per the `EmptyState` pattern.

## Accessibility
Skill chips use `aria-pressed` to reflect toggle state accessibly; role autocomplete follows standard combobox ARIA patterns (`role="combobox"`, `aria-expanded`, `aria-activedescendant`).

## Keyboard Navigation
Role search operable via keyboard with arrow-key navigation through autocomplete suggestions; skill chips independently focusable and toggleable via Enter/Space.

## Animations
Chip toggle has a brief scale/color transition (100–150ms) to confirm the add/remove action; disabled under `prefers-reduced-motion`.

## Performance Requirements
Autocomplete suggestions should appear within 100ms of typing, given the dataset is bundled and searched in-memory.

## Security Considerations
Entirely client-side with a static bundled dataset; no user data is transmitted as part of this feature.

## SEO Requirements
`/skills-generator` targets "resume skills for [role]" style long-tail queries; consider dynamic, SSG-rendered sub-pages per popular role (e.g. `/skills-generator/software-engineer`) for stronger SEO coverage, per `developer/27-SEO.md`.

## Acceptance Criteria
- [ ] Searching a known role returns relevant, categorized skill suggestions.
- [ ] Adding a skill immediately reflects in the resume and its live preview.
- [ ] Duplicate skills are prevented.
- [ ] Unknown roles still yield a useful fallback rather than an empty result.

## Developer Notes
Keep the `roleSkillsMap` dataset as versioned, easily-editable static JSON so the content can be expanded over time without code changes; consider community contribution guidelines for this dataset given the "open-source-friendly" principle.

## Future Enhancements
- Community-submitted role/skill mappings, moderated before merging.
- Skill "proficiency level" tagging (Beginner/Intermediate/Expert) as an optional resume detail.

## AI Coding Prompt
"Implement the Skills Generator page using a static, bundled `roleSkillsMap` dataset and simple client-side search/matching, per this document. Adding a skill must update `resumeStore.skills` directly with duplicate prevention. No external API calls."

## Implementation Checklist
- [ ] `/skills-generator` page and layout
- [ ] `roleSkillsMap` static dataset
- [ ] Role autocomplete search
- [ ] Categorized skill suggestion chips with toggle state
- [ ] Duplicate-prevention logic on add

## Testing Checklist
- [ ] Unit tests for role matching/fallback logic
- [ ] Duplicate-prevention test when adding an already-present skill
- [ ] Accessibility audit of combobox and toggle chip patterns
- [ ] Confirm resume preview updates immediately on skill add/remove

## AI Implementation Contract
- Skill suggestions must come from a static, bundled dataset — do not introduce a network-dependent or paid API for this feature.
- Adding/removing a skill must write directly and immediately to `resumeStore.skills` with duplicate prevention; never create orphaned local-only state that can drift from the actual resume.
- Unknown or unmatched roles must always receive a useful fallback suggestion set, never an empty/error result.
- Keep the skills dataset structured and versioned so it can be extended by contributors without touching component logic, consistent with the "open-source-friendly" principle.
