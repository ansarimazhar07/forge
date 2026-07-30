# 03 — Tech Stack

## Purpose

This document is the authoritative list of technologies ResumeForge is permitted to use. No dependency — free-tier or otherwise — may be added outside this list without explicit human sign-off, per the binding rules in `01-Product-Vision.md`.

## Frontend

| Technology | Role |
|---|---|
| Next.js | Application framework, routing, SSR/SSG for SEO pages |
| React | UI rendering |
| TypeScript | Strong typing across the entire codebase |
| Tailwind CSS | Styling — utility-first, no inline CSS |
| shadcn/ui | Accessible, composable base component primitives |

## Backend

| Technology | Role |
|---|---|
| Node.js | Runtime for any server-side logic that cannot run in-browser |
| Express | Minimal API layer for the rare server-side operations that require it (e.g. optional self-hosted grammar checking) |

## Database

| Technology | Role |
|---|---|
| SQLite | Default lightweight option for any optional server-side metadata (e.g. blog content, examples library) — never resume content |
| PostgreSQL | Alternative for self-hosted deployments needing more scale |

**Critical constraint**: no database ever stores individual user resume content. Databases, where used at all, hold only static/shared content such as blog posts, resume examples, and templates — never personal user data.

## Storage (Primary)

| Technology | Role |
|---|---|
| Browser LocalStorage | Default and preferred persistence layer for all user resume data — see `10-LocalStorage.md` |

## Document Processing

| Technology | Role |
|---|---|
| pdf-lib | PDF generation for resume/cover letter export |
| pdf.js | Resume parsing when importing an existing PDF resume |
| Tesseract.js | OCR fallback for scanned/image-based resume imports |

## Text Quality

| Technology | Role |
|---|---|
| LanguageTool Community Edition | Grammar and style checking (self-hostable, open-source) |

## Hosting & Infrastructure

| Technology | Role |
|---|---|
| Vercel Free Tier | Primary hosting for the Next.js application |
| Umami (self-hosted) | Privacy-respecting, cookie-free analytics |

## Visual Assets

| Technology | Role |
|---|---|
| Lucide | Icon set |
| Chart.js | Any in-app charts (e.g. ATS score visualizations) |

## Explicitly Forbidden

- Any paid API (OpenAI, Anthropic, Google Cloud AI, AWS Textract, etc.) used as a required dependency for core functionality.
- Any paid SDK, even if it has a free tier that could later require upgrading.
- Any authentication provider (Auth0, Clerk, Firebase Auth, etc.) — no authentication exists in this product.
- Any server-side database of user resume content, in SQLite, PostgreSQL, or otherwise.
- Any ad-tech or third-party tracking pixel-based analytics (Google Analytics with ad personalization, Facebook Pixel, etc.).

## Selecting a New Dependency — Decision Checklist

Before adding any new library, an engineer or AI agent must confirm all of the following:

1. Is it open-source with a permissive license (MIT, Apache 2.0, BSD)?
2. Does it run fully client-side, or is server involvement strictly necessary and privacy-safe?
3. Does it avoid requiring API keys tied to a paid account?
4. Does it avoid introducing authentication or account concepts?
5. Is it actively maintained (commits within the last 12 months)?
6. Does it meaningfully reduce complexity rather than add it?

If any answer is "no," the dependency must not be added without explicit human sign-off.

## Relationship to Other Documents

- How these technologies compose into the running system is described in `04-System-Architecture.md`.
- LocalStorage usage patterns are detailed in `10-LocalStorage.md`.
- PDF generation and parsing specifics are detailed in `features/14-PDF-Engine.md`.
- Deployment specifics are detailed in `developer/35-Deployment.md`.

## AI Implementation Contract

- Do not add any dependency not listed in this document without flagging it for explicit human sign-off first.
- Do not substitute a "similar" paid tool for one of the open-source tools listed here, even if it offers a superior developer experience — cost and licensing take precedence per `01-Product-Vision.md`.
- If a task appears to require a technology not listed here, propose the closest open-source, client-side-capable alternative and flag the gap rather than silently introducing a new dependency.
- Keep this table in sync with `package.json` — if a dependency is added to the codebase, it must be reflected here in the same change.
