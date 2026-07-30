# 02 — User Personas

## Purpose

This document defines who ResumeForge is built for. Every feature decision should be evaluated against these personas: does it serve at least one of them without harming the others?

## Persona 1 — "The First-Timer" (Priya, 21, recent graduate)

- **Context**: Applying for her first full-time job. Has never written a resume before college career-center handouts.
- **Needs**: Guided structure, example content, plain-language help, no jargon.
- **Fears**: Doing it "wrong," being rejected by ATS software she doesn't understand, spending money she doesn't have.
- **Primary features used**: Resume Builder, Templates, Action Verbs, Bullet Optimizer, ATS Checker.
- **Success moment**: Exports a clean one-page resume in under five minutes and feels confident submitting it.

## Persona 2 — "The Career Switcher" (Marcus, 34, changing industries)

- **Context**: 10 years in retail management, applying to logistics/operations roles. Needs to reframe existing experience for a new field.
- **Needs**: Keyword matching against target job descriptions, help translating transferable skills, a summary generator.
- **Fears**: Being screened out by ATS keyword filters before a human ever sees his resume.
- **Primary features used**: Resume Keyword Matcher, ATS Checker, Skills Generator, Resume Summary.
- **Success moment**: Sees his keyword match score improve and understands exactly why.

## Persona 3 — "The Frequent Applicant" (Aisha, 27, active job search)

- **Context**: Applying to 5–10 roles a week, tailoring her resume per application.
- **Needs**: Fast iteration, ability to duplicate/adjust a resume quickly, no repeated data entry, offline reliability.
- **Fears**: Losing work, slow tools that cost her time she doesn't have.
- **Primary features used**: LocalStorage persistence, Resume Builder, Cover Letter, PDF Engine.
- **Success moment**: Tweaks and re-exports a tailored resume in under two minutes because her data was already saved locally.

## Persona 4 — "The Budget-Conscious Skeptic" (David, 45, long-term unemployed)

- **Context**: Has tried other resume builders and hit paywalls at the export step.
- **Needs**: Absolute certainty that the tool is free, with no surprise gate at the end.
- **Fears**: Being manipulated into paying at the last step; distrust of "free" tools.
- **Primary features used**: Every feature, but especially the PDF export flow, which he will test first before trusting the tool with real content.
- **Success moment**: Successfully exports a resume with zero prompts to pay, log in, or watermark removal.

## Persona 5 — "The Privacy-Conscious Professional" (Elena, 38, currently employed, discreet job search)

- **Context**: Searching for a new job while still employed; cannot risk her current employer discovering her search.
- **Needs**: Confidence that her resume content isn't uploaded, tracked, or logged anywhere.
- **Fears**: Data leaks, being identified via analytics or server logs.
- **Primary features used**: All client-side tools; explicitly avoids features that would require any network transmission of resume content.
- **Success moment**: Confirms (or is told outright) that her data never left her browser.

## Persona 6 — "The Accessibility-Dependent User" (Tom, 52, screen reader user)

- **Context**: Uses a screen reader and keyboard-only navigation due to low vision.
- **Needs**: Full keyboard operability, correct ARIA labeling, logical focus order, no reliance on color alone.
- **Fears**: Being locked out of a tool that sighted users take for granted.
- **Primary features used**: All features — accessibility is not a "mode," it is the baseline experience.
- **Success moment**: Completes the entire resume-building flow using only a keyboard and screen reader, with no dead ends.

## Cross-Persona Design Implications

- No feature may require an account — this affects Priya, David, and Elena equally.
- No feature may transmit resume content externally by default — this affects Elena and David most acutely, but benefits everyone.
- Speed and low friction matter to every persona, especially Aisha and Priya.
- Every feature must be built accessible-first, not retrofitted — Tom is not an edge case.

## Relationship to Other Documents

- These personas' needs are translated into concrete features in the `features/` folder.
- Accessibility commitments to Tom are formalized in `developer/31-Accessibility.md`.
- Privacy commitments to Elena and David are formalized in `developer/33-Security.md` and `acsd/10-LocalStorage.md`.

## AI Implementation Contract

- When implementing any feature, an AI agent must be able to name which persona(s) it serves; if it serves none, flag it for product review rather than building it.
- Do not add friction (signup prompts, forced tutorials, required email capture) in service of "engagement" metrics — this directly contradicts Persona 4 (David) and the no-login principle in `01-Product-Vision.md`.
- Accessibility for Persona 6 (Tom) must be built into the initial implementation of every component, not added in a later pass. See `developer/31-Accessibility.md` for the enforceable checklist.
- Do not introduce any feature that transmits resume content externally without an explicit, visible, user-initiated consent step — this protects Personas 4 and 5.
