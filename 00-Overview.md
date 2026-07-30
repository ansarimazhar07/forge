# 00 — Overview

## What This Document Set Is

This is the **AI Coding Specification Document (ACSD)** for **ResumeForge** — a free, ATS-friendly, browser-based resume builder. This folder set is the single source of truth for how ResumeForge is designed, built, and maintained. It is written to be consumed directly by AI coding agents (e.g. Claude Code, Cursor, Copilot Workspace) as well as human engineers, designers, and product stakeholders.

Every file in this document set is:
- **Complete** — it does not assume you've read other files to make sense of its own content.
- **Independent** — it can be opened and understood on its own.
- **Cross-referenced** — it links to related modules so agents and humans can navigate the full picture when needed.

## Project Snapshot

| Attribute | Value |
|---|---|
| Project Name | ResumeForge |
| Category | ATS-friendly resume builder (SaaS-free, client-first) |
| Login Required | No, ever |
| Payment Required | No, ever |
| Primary Storage | Browser LocalStorage |
| Hosting | Vercel Free Tier |
| Core Value Prop | Build a professional, ATS-optimized resume in under 5 minutes, entirely in your browser, with zero account and zero cost |

## Document Map

### `acsd/` — Foundational Architecture
| File | Purpose |
|---|---|
| `00-Overview.md` | This file — orientation and index |
| `01-Product-Vision.md` | Why ResumeForge exists, principles, non-negotiables |
| `02-User-Personas.md` | Who we build for |
| `03-Tech-Stack.md` | Approved technology and constraints |
| `04-System-Architecture.md` | How the system fits together |
| `05-Design-System.md` | Visual language, tokens, components |
| `06-Component-Library.md` | Shared component catalogue |
| `07-Routing.md` | URL structure and navigation |
| `08-State-Management.md` | Client state patterns |
| `09-Data-Model.md` | Resume data schema |
| `10-LocalStorage.md` | Persistence strategy |

### `features/` — Product Feature Specifications
Homepage, Resume Builder, Templates, PDF Engine, ATS Checker, Keyword Matcher, Grammar Checker, Resume Summary, Skills Generator, Bullet Optimizer, Action Verbs, Cover Letter, LinkedIn Tools, Resume Examples, Search, Blog, SEO.

### `developer/` — Engineering Standards
API Specification, Validation Rules, Error Handling, Accessibility, Performance, Security, Testing, Deployment, Coding Rules.

### `future/` — Forward-Looking Guidance
Roadmap, Future Features, AI Agent Instructions.

## How To Use This Document Set

1. **New contributors** start with `01-Product-Vision.md`, then `03-Tech-Stack.md`, then `04-System-Architecture.md`.
2. **AI coding agents** implementing a specific feature should read that feature's file in `features/` in full, plus `04-System-Architecture.md`, `09-Data-Model.md`, and `36-Coding-Rules.md`.
3. **Designers** should read `05-Design-System.md` and `06-Component-Library.md` before touching any UI.
4. **Anyone making an architectural decision** must check `01-Product-Vision.md` → Important Rules, and the "AI Implementation Contract" section of any file they touch, before proceeding.

## Non-Negotiable Constraints (Summary)

These are enforced across every file in this set. See `01-Product-Vision.md` for full detail.

- Never require login or accounts.
- Never require payment or subscriptions.
- Never use paid APIs or paid SDKs.
- Never store resume content on a server — LocalStorage first, always.
- Never send resume content to external services.
- Always prefer open-source libraries.
- Always follow SOLID principles and single-responsibility components.

## AI Implementation Contract

- This file is an index and orientation document only. It contains no implementation details and should never be used as the sole source for building a feature.
- AI agents must not treat the absence of a topic in this file as permission to invent behavior — always consult the specific relevant file.
- Do not restructure the folder layout (`acsd/`, `features/`, `developer/`, `future/`) without explicit human sign-off; tooling and cross-references depend on this structure.
- Do not add new top-level document categories without updating this index file to match.
- If a new feature file is added, it must be listed in the Document Map table above in the same commit.
