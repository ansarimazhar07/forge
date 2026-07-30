# 01 — Product Vision

## Vision Statement

Build the best free, ATS-friendly resume platform on the web. ResumeForge lets anyone create a professional, ATS-optimized resume in under five minutes — no account, no payment, no watermark, no catch.

## Why ResumeForge Exists

Most resume builders on the market gate their core value behind logins, paywalls, or watermarked exports. Job seekers — often at the most financially stressed point in their lives — are asked to pay for a PDF of their own resume. ResumeForge exists to remove every one of those barriers permanently.

## Core Principles

These principles govern every product and engineering decision. They are listed in priority order — if two principles conflict, the higher one wins.

1. **Free forever** — no paid tier will ever exist.
2. **No login required** — the product must be fully usable by an anonymous visitor.
3. **No watermark** — every export is clean and professional.
4. **Browser-based** — functionality runs client-side wherever technically possible.
5. **Privacy-first** — resume content never leaves the user's device unless the user explicitly and knowingly triggers an action that requires it.
6. **Mobile-first** — every screen is designed for a 320px viewport first, then enhanced upward.
7. **Fast** — sub-2-second initial load, Lighthouse 95+.
8. **Accessible** — WCAG AA compliant, no exceptions.
9. **SEO-friendly** — every tool is independently discoverable and indexable.
10. **Open-source-friendly** — dependencies and licensing must permit forking and self-hosting.
11. **Beginner-friendly** — no resume-writing or technical expertise assumed.

## Product Promise

A user should be able to land on the homepage and produce a complete, downloadable, ATS-friendly resume in **five minutes or less**, without creating an account at any point in that flow.

## Important Rules (Binding — Non-Negotiable)

These rules apply to every feature, every file, and every future decision in this document set. Any proposal that violates one of these rules must be rejected, regardless of its other merits.

- Never use paid APIs.
- Never recommend paid services.
- Never require authentication.
- Never require subscriptions.
- Never store resumes on the server.
- Prefer browser LocalStorage for persistence.
- Prefer open-source libraries.
- Never introduce unnecessary complexity.
- Always optimize for maintainability.
- Every feature must be reusable.
- Every component must have a single responsibility.
- Always follow SOLID principles.

## What Success Looks Like

- A user with zero resume-writing experience can produce a polished, ATS-ready resume without leaving the browser tab.
- The product works identically well whether visited once or daily, with no forced re-engagement patterns (no email nags, no artificial account creation prompts).
- The codebase can be forked and self-hosted by any developer without needing to provision paid infrastructure.
- Every feature is small enough, and decoupled enough, that a single engineer can safely modify it without deep knowledge of the rest of the system.

## What ResumeForge Will Never Do

- Never require a credit card, ever, for any feature.
- Never gate the PDF export behind a signup wall.
- Never upload a user's resume content to a third-party server automatically.
- Never track individuals via third-party analytics or ad pixels.
- Never introduce dark patterns (forced continuity, confirmshaming, hidden costs).

## Relationship to Other Documents

- Target users are detailed in `02-User-Personas.md`.
- The technology permitted to deliver on these principles is defined in `03-Tech-Stack.md`.
- How these principles translate into system design is in `04-System-Architecture.md`.

## AI Implementation Contract

- Any code, dependency, or architectural pattern proposed by an AI agent must be checked against the "Important Rules" section above before implementation. If a conflict exists, the agent must halt and flag it rather than silently resolving it in favor of convenience.
- AI agents must not add authentication, user accounts, payment flows, or server-side resume storage under any framing (e.g. "optional," "for power users," "opt-in sync") without explicit human product sign-off, since this contradicts the binding rules above.
- AI agents must not introduce paid third-party APIs or SDKs, including free tiers of otherwise-paid products, without explicit human sign-off — prefer the open-source alternatives named in `03-Tech-Stack.md`.
- When a requested feature seems to require server-side persistence, the agent must first attempt a LocalStorage-based or fully client-side solution before proposing anything else, per `10-LocalStorage.md`.
- Do not reprioritize or reorder the Core Principles list without explicit human sign-off; downstream documents assume this exact priority order.
