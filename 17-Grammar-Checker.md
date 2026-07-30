# 17 — Grammar Checker

## Purpose
Check resume text for grammar, spelling, and style issues using a self-hosted, open-source grammar engine, and let the user apply suggested corrections inline.

## Problem Statement
Grammar mistakes on a resume can disqualify an otherwise strong candidate. Users need in-context, actionable corrections without pasting their resume into a third-party paid tool.

## Business Goal
Increase resume quality and user confidence pre-submission while strictly respecting the no-paid-API and privacy-first constraints — this is the one feature most likely to require a network call, so it must be implemented with maximum care around data handling.

## Target User
"The First-Timer" (Priya), who may be less confident in her writing, and "The Privacy-Conscious Professional" (Elena), who needs assurance about what data is sent where.

## User Story
As a job seeker, I want grammar and spelling issues in my resume flagged with clear suggestions, so that I can fix them before submitting my resume, without wondering where my text is being sent.

## Success Metrics
- % of flagged issues that are accepted (applied) vs. dismissed.
- User-reported confidence/trust in data handling (e.g. via optional feedback prompt).
- Grammar check completion rate without errors.

## Page Layout
Standalone tool page (`/grammar-checker`) with a text input area (defaulting to the current resume's summary/experience bullets if available) and an inline-annotated results view showing flagged spans with suggested corrections.

## Component Tree
```
GrammarCheckerPage
├── NavBar
├── SourceSelector (Current Resume Section | Paste Your Own Text)
├── AnnotatedTextView
│   └── IssueHighlight (×N, clickable)
├── SuggestionPopover (per selected issue: explanation + Accept/Ignore)
└── CTASection ("Apply All to Builder")
```

## UI Elements
Source selector, annotated text view with underline-style issue markers (color + pattern, not color alone), suggestion popover with accept/ignore actions, summary count of issues found.

## Navigation
`/grammar-checker` per `acsd/07-Routing.md`; "Apply All to Builder" commits accepted corrections back into `resumeStore` and can navigate to `/builder`.

## Responsive Layout
- **320–767px**: stacked, tap-to-open suggestion popovers as bottom sheets.
- **768px+**: inline hover/click popovers positioned near the flagged text.

## State Management
Text being checked is held in local component/`uiStore` state, not persisted separately from the resume itself (the resume's own persistence via `resumeStore` covers the source content). Issue results are held in a local `grammarStore` slice, recomputed per check request (not on every keystroke, to limit network calls — see Security Considerations).

## Data Flow
User-selected text → explicit "Check Grammar" action → request to the self-hosted LanguageTool Community Edition proxy (see `acsd/04-System-Architecture.md`) → structured issue list (position, type, suggestion, explanation) → `grammarStore` → `AnnotatedTextView` renders highlights → user accepts/ignores per issue → accepted corrections applied back into the relevant `resumeStore` field.

## Validation Rules
Input text has a reasonable max length per check request (e.g. 5,000 characters) to keep the self-hosted service responsive; longer content is checked in per-section batches rather than one giant request.

## Algorithms
Not a custom algorithm — delegates to LanguageTool Community Edition's rule-based and statistical grammar/style checks via API request/response; the client only needs to map response spans back to the correct on-screen text ranges.

## Local Storage Keys
None new — this feature does not introduce its own persisted state beyond what's already stored in `resumeStore` for the underlying resume content.

## Error Handling
If the grammar-check request fails (e.g. self-hosted service unavailable), show a clear, honest error ("Grammar check is temporarily unavailable") and let the user continue editing manually — never block the builder flow on this feature's availability.

## Loading States
A `LoadingSkeleton`/spinner covers the request round-trip; expected latency is communicated if checks take more than ~1 second (e.g. "Checking your text…").

## Empty States
If zero issues are found, show a clear positive `EmptyState` ("No issues found — nice work!") rather than an ambiguous blank result area.

## Accessibility
Issue highlights use both an underline pattern and a non-color indicator (e.g. icon) to remain distinguishable without relying on color alone; suggestion popovers are keyboard-operable and announced via `aria-live` when opened.

## Keyboard Navigation
Issues are navigable via keyboard (e.g. next/previous issue buttons) in addition to direct click, so keyboard-only users aren't required to click precise inline text spans.

## Animations
Subtle highlight pulse when a new set of results loads; disabled under `prefers-reduced-motion`.

## Performance Requirements
Grammar check round-trip should complete within 2 seconds for a typical resume section; requests are batched per section rather than sent on every keystroke.

## Security Considerations
- This is the one feature that transmits resume text externally — it must only occur on an explicit "Check Grammar" user action, never automatically or in the background.
- Requests go only to the self-hosted LanguageTool Community Edition instance controlled by ResumeForge's own infrastructure (or a self-hosted instance the deploying organization controls) — never a third-party SaaS grammar API.
- No resume text is logged or retained server-side by the proxy; it is a stateless pass-through.
- This data flow and its rationale must be clearly disclosed to the user (e.g. a short note near the "Check Grammar" button).

## SEO Requirements
`/grammar-checker` targets "free resume grammar checker" and similar terms; unique title/meta description; see `developer/27-SEO.md`.

## Acceptance Criteria
- [ ] Grammar check only runs on explicit user action, never automatically.
- [ ] Issues are clearly explained with an actionable suggestion.
- [ ] Feature degrades gracefully (clear error, no crash) if the checking service is unavailable.
- [ ] Accepted corrections are reflected back in the resume content.

## Developer Notes
Isolate the LanguageTool client wrapper in `/lib/grammar` so the rest of the app depends only on a clean, typed interface (`checkGrammar(text): Promise<Issue[]>`), making it straightforward to swap the backing service if needed.

## Future Enhancements
- Tone/style suggestions (e.g. passive voice detection) beyond pure grammar, if LanguageTool Community Edition supports it or via additional open-source rules.
- Per-language support for non-English resumes, contingent on self-hosted LanguageTool language pack availability.

## AI Coding Prompt
"Implement the Grammar Checker page using a thin client wrapper around a self-hosted LanguageTool Community Edition instance, per this document. The check must only fire on explicit user action. Never call any paid grammar-checking API or SaaS product."

## Implementation Checklist
- [ ] `/grammar-checker` page and layout
- [ ] `/lib/grammar` client wrapper (`checkGrammar`)
- [ ] Self-hosted LanguageTool proxy endpoint (server layer)
- [ ] `AnnotatedTextView` with accessible issue highlighting
- [ ] Accept/ignore flow writing back into `resumeStore`

## Testing Checklist
- [ ] Unit tests for the LanguageTool client wrapper (mocked responses)
- [ ] Integration test: explicit action triggers exactly one request, no background/auto-triggering
- [ ] Accessibility audit on issue highlighting and popovers
- [ ] Failure-mode test: service unavailable shows graceful error, no crash

## AI Implementation Contract
- Grammar checking must only be triggered by an explicit, visible user action — never automatically, on-blur, or in the background.
- Only the self-hosted LanguageTool Community Edition service may be used for this feature; do not integrate any paid or third-party SaaS grammar API.
- Clearly disclose to the user, near the trigger action, that text will be sent to the grammar-checking service for this specific check.
- The service integration must be isolated behind a typed client wrapper (`/lib/grammar`) so the rest of the app has no direct dependency on the specific backing service.
- Failures in this feature must never block or degrade the core resume-building flow.
