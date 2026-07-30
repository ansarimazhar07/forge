# 07 — Routing

## Purpose

This document defines ResumeForge's URL structure. Consistent, descriptive routing is required both for usability and for SEO (see `developer/27-SEO.md`), since every tool must have its own indexable landing page.

## Routing Principles

- Every URL is human-readable, lowercase, hyphen-separated — no query-string-driven primary navigation.
- Every tool has a dedicated static route so it can be indexed and linked to directly.
- No route requires authentication or a session to load.
- Deep-linkable state (e.g. a specific template) is reflected in the URL where reasonable, to support sharing and back/forward navigation.

## Top-Level Routes

| Route | Page | Rendering |
|---|---|---|
| `/` | Homepage | SSG |
| `/builder` | Resume Builder (main tool) | CSR (client-heavy) |
| `/templates` | Template gallery | SSG |
| `/templates/[slug]` | Individual template detail/preview | SSG |
| `/ats-checker` | ATS Checker tool | CSR |
| `/keyword-matcher` | Resume Keyword Matcher tool | CSR |
| `/grammar-checker` | Grammar Checker tool | CSR |
| `/resume-summary-generator` | Resume Summary tool | CSR |
| `/skills-generator` | Skills Generator tool | CSR |
| `/bullet-optimizer` | Bullet Optimizer tool | CSR |
| `/action-verbs` | Action Verbs reference tool | SSG + CSR interaction |
| `/cover-letter-builder` | Cover Letter tool | CSR |
| `/linkedin-tools` | LinkedIn Tools hub | SSG + CSR |
| `/examples` | Resume Examples gallery | SSG |
| `/examples/[slug]` | Individual resume example | SSG |
| `/search` | Site-wide search | CSR |
| `/blog` | Blog index | SSG |
| `/blog/[slug]` | Individual blog post | SSG |

## Route Naming Conventions

- Use full words, not abbreviations (`/ats-checker`, not `/ats-chk`).
- Use singular tool-focused names describing the action (`/bullet-optimizer`, not `/optimize`).
- Dynamic segments use `[slug]` with kebab-case slugs derived from titles (e.g. `/examples/software-engineer-resume`).

## Navigation Structure

- **Primary navigation** (in `NavBar`): Builder, Templates, ATS Checker, Cover Letter, Blog.
- **Secondary/tools menu**: houses the remaining tools (Keyword Matcher, Grammar Checker, Summary Generator, Skills Generator, Bullet Optimizer, Action Verbs, LinkedIn Tools) to avoid overcrowding the primary nav.
- **Footer navigation**: sitemap-style links to every route, including Examples and Search, for both usability and crawlability.

## Deep-Linking & State in URL

- `/templates/[slug]` — selecting a template from `/builder` updates the in-app state and, where the user navigates directly, can pre-select a template via `?template=slug` query param consumed once on load (not used for ongoing state).
- No resume content is ever placed in the URL — this would leak personal data into browser history, shared links, and server logs.

## 404 & Error Routes

- A dedicated `/404` page must offer links back to the Homepage, Builder, and Templates — never a dead end.
- A dedicated error boundary route/page handles unexpected client-side errors gracefully (see `developer/30-Error-Handling.md`).

## Relationship to Other Documents

- SEO requirements per route are detailed in `developer/27-SEO.md`.
- Each tool route's internal behavior is detailed in its corresponding file under `features/`.

## AI Implementation Contract

- Do not introduce query-string-driven primary state (e.g. `/builder?section=experience`) — use route segments or in-app state per `08-State-Management.md` instead.
- Never place resume content (names, emails, work history) into a URL, query string, or route segment.
- New tools must receive a dedicated, human-readable, indexable route added to the table above in the same change that introduces the tool.
- Keep route naming consistent with the kebab-case, full-word convention described here; do not abbreviate.
- Any new route must include a corresponding entry in the sitemap generation logic — see `developer/27-SEO.md`.
