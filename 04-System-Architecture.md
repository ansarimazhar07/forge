# 04 — System Architecture

## Purpose

This document describes how ResumeForge's approved technologies (see `03-Tech-Stack.md`) fit together into a running system, and the architectural principles that govern how new code should be structured.

## Architectural Style

ResumeForge is a **client-heavy, server-light** application:

- The overwhelming majority of functionality runs entirely in the browser.
- The server (Next.js + Express, where used) exists primarily to: (a) serve statically generated/rendered pages for SEO, and (b) host a small number of stateless, privacy-safe utility endpoints that cannot run client-side (e.g. self-hosted LanguageTool proxying).
- No server-side session, account, or resume-storage layer exists anywhere in the system.

## High-Level Diagram (Conceptual)

```
┌─────────────────────────────────────────────────────────┐
│                        Browser                          │
│                                                           │
│  ┌───────────────┐   ┌────────────────┐  ┌────────────┐ │
│  │ Next.js React  │──▶│ State Layer     │─▶│ LocalStorage│ │
│  │ Pages/Components│  │ (Zustand/Context)│ │ (resume data)│ │
│  └───────────────┘   └────────────────┘  └────────────┘ │
│         │                     │                          │
│         ▼                     ▼                          │
│  ┌───────────────┐   ┌────────────────┐                  │
│  │ pdf-lib        │   │ pdf.js /       │                  │
│  │ (export)       │   │ Tesseract.js   │                  │
│  │                │   │ (import/OCR)   │                  │
│  └───────────────┘   └────────────────┘                  │
└─────────────────────────────────────────────────────────┘
                 │ (only for optional, explicit actions)
                 ▼
┌─────────────────────────────────────────────────────────┐
│         Minimal Server (Next.js API routes / Express)     │
│  - SSR/SSG for SEO pages (blog, examples, landing pages)  │
│  - Optional self-hosted LanguageTool proxy                │
│  - Umami analytics (self-hosted, no PII)                  │
│  - Static content DB (SQLite/Postgres) — no user data      │
└─────────────────────────────────────────────────────────┘
```

## Layers

### 1. Presentation Layer
Next.js pages and React components, styled with Tailwind and built from shadcn/ui primitives. Responsible only for rendering and user interaction — no business logic lives here.

### 2. State Layer
Centralized client-side state (see `08-State-Management.md`) holding the in-progress resume, UI state, and derived values (e.g. ATS score). This layer is the single source of truth for what's currently on screen.

### 3. Persistence Layer
LocalStorage-backed persistence (see `10-LocalStorage.md`). The state layer syncs to LocalStorage on every meaningful change (debounced) so a refresh never loses work.

### 4. Processing Layer
Pure, framework-agnostic TypeScript modules that perform: PDF generation (pdf-lib), PDF/text parsing (pdf.js), OCR (Tesseract.js), ATS scoring, keyword matching, and bullet optimization. These are plain functions with no React or Next.js dependency, so they are independently testable and reusable.

### 5. Minimal Server Layer
Only used where genuinely necessary:
- Server-rendered/static pages for SEO (blog, resume examples, landing pages).
- An optional, self-hosted proxy to LanguageTool Community Edition for grammar checking, since it typically runs as a separate service.
- Umami analytics ingestion (self-hosted, cookie-free, no personal data).

## Architectural Principles

- **Single Responsibility**: every module, component, and function does exactly one thing.
- **Composition over inheritance**: shared behavior is composed via hooks/utilities, not class hierarchies.
- **Framework-agnostic core logic**: PDF generation, ATS scoring, and parsing logic must not import React or Next.js — they must be plain, testable TypeScript.
- **No hidden network calls**: any code path that sends data to the server must be explicit and traceable to a specific user action.
- **Progressive enhancement for SEO pages**: blog/examples/landing pages are server-rendered for crawlability, while interactive tool pages are primarily client-rendered.

## Data Flow (Typical Resume-Building Session)

1. User lands on a tool page (SSR/SSG shell for fast paint and SEO).
2. React hydrates; state layer initializes from LocalStorage if a prior session exists.
3. User edits resume content → state layer updates → debounced write to LocalStorage.
4. User requests PDF export → processing layer (pdf-lib) reads current state → generates a Blob client-side → browser downloads it. No network call occurs.
5. (Optional) user runs grammar check → text is sent only to the self-hosted LanguageTool proxy, only on explicit action, and only the specific text being checked — never the full resume unless that's what's being checked.

## Folder Structure (Codebase-Level, Conceptual)

```
/app                → Next.js app router pages
/components          → Reusable UI components (single-responsibility)
/lib
  /pdf               → pdf-lib generation logic
  /parsing           → pdf.js / Tesseract.js import logic
  /ats               → ATS scoring & keyword matching (pure functions)
  /grammar           → LanguageTool client wrapper
  /storage           → LocalStorage read/write utilities
/store               → State management (see 08-State-Management.md)
/types               → Shared TypeScript types (see 09-Data-Model.md)
/server              → Express/API routes for the minimal server layer
```

## Relationship to Other Documents

- Component conventions: `06-Component-Library.md`.
- Routing conventions: `07-Routing.md`.
- State conventions: `08-State-Management.md`.
- Data schema: `09-Data-Model.md`.
- Persistence mechanics: `10-LocalStorage.md`.

## AI Implementation Contract

- Do not add a server-side database table, API route, or session mechanism for storing individual user resume content — this violates the binding "never store resumes on the server" rule.
- Keep processing-layer modules (`/lib/pdf`, `/lib/ats`, `/lib/parsing`) free of React/Next.js imports so they remain independently testable and reusable, per the Single Responsibility principle.
- Any new network call must be traceable to an explicit, visible user action; do not add background sync, telemetry of resume content, or "auto-save to cloud" behavior.
- Do not restructure the five-layer architecture (Presentation, State, Persistence, Processing, Minimal Server) without explicit human sign-off — new features should slot into an existing layer, not create new ones.
- When in doubt about where new logic belongs, prefer moving it into the Processing Layer as a pure function over embedding it in a component.
