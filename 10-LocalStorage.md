# 10 — LocalStorage

## Purpose

This document defines how ResumeForge persists user data entirely within the browser, fulfilling the binding "never store resumes on the server" and "prefer browser LocalStorage" rules from `01-Product-Vision.md`.

## Storage Strategy

- **LocalStorage is the default and only persistence mechanism** for user resume data in v1.
- Data is namespaced under a single prefix (`resumeforge:`) to avoid collisions with other sites/tools and to make bulk operations (export-all, clear-all) straightforward.
- All reads/writes are funneled through a dedicated `/lib/storage` module — no component or store slice touches `window.localStorage` directly (see `08-State-Management.md`).

## Key Structure

| Key | Contents |
|---|---|
| `resumeforge:resumes:index` | Array of `{ id, title, updatedAt }` — lightweight index of all saved resumes |
| `resumeforge:resumes:{id}` | Full `Resume` object (see `09-Data-Model.md`) for a given resume |
| `resumeforge:templateSettings:{id}` | Per-resume template/display settings |
| `resumeforge:coverLetters:{resumeId}` | Cover letter draft linked to a resume |
| `resumeforge:preferences` | Non-resume app preferences (e.g. dark mode toggle, dismissed tips) |

Storing an index separately from full resume objects avoids loading every resume into memory just to render a "my resumes" list.

## Write Strategy

- Writes are **debounced** (300–500ms after the last change) to avoid excessive synchronous LocalStorage writes during active typing.
- Writes are wrapped in try/catch; failures are handled per `developer/30-Error-Handling.md` and never crash the editing session.
- On successful write, `updatedAt` is refreshed on both the full resume object and its index entry.

## Read Strategy

- On app load, the index (`resumeforge:resumes:index`) is read first (cheap), and the specific resume is loaded lazily when the user opens it in the builder.
- If a stored resume fails schema validation (see `developer/29-Validation-Rules.md`) on read, the app must not crash — it should surface a recoverable error and offer the user a chance to export the raw data before any destructive action.

## Quota & Fallback Handling

- LocalStorage has a practical ~5MB per-origin limit. Resume text data is small (typically well under 100KB per resume), so this is not expected to be a practical constraint under normal use.
- If a `QuotaExceededError` occurs, the app must catch it, warn the user, and suggest deleting old resumes rather than silently failing.
- If LocalStorage is unavailable entirely (e.g. private browsing mode with storage disabled, or a browser policy), the app must degrade to in-memory-only operation for the session and clearly warn the user that their work will not persist across a reload.

## Data Portability

- Every stored resume must be exportable as a JSON file (not just a PDF) so users can back up or transfer their data manually — this is the closest ResumeForge comes to "cloud sync," by design, to preserve the no-server-storage principle.
- An import flow accepts that same JSON format to restore a resume into LocalStorage.

## Privacy Implications

- Because all data lives in LocalStorage, it is scoped to the user's own browser/device and origin — it is never visible to ResumeForge's servers, satisfying the needs of Persona 5 ("The Privacy-Conscious Professional") in `02-User-Personas.md`.
- Clearing browser data will permanently delete saved resumes; this tradeoff must be clearly communicated in-product (e.g. a one-time tip, and a visible "export as JSON" option) rather than assumed to be understood.

## Relationship to Other Documents

- The shape of data being stored: `09-Data-Model.md`.
- How stores trigger persistence: `08-State-Management.md`.
- Error handling for storage failures: `developer/30-Error-Handling.md`.

## AI Implementation Contract

- Never introduce server-side persistence of individual resume content as a replacement for, or supplement to, LocalStorage without explicit human sign-off — this is a binding constraint, not a preference.
- All LocalStorage access must go through the `/lib/storage` module; do not call `window.localStorage` directly from components or store slices.
- Any change to the key structure above must be reflected in this document in the same change, and must include a migration strategy for existing stored data.
- Always handle `QuotaExceededError` and storage-unavailable cases explicitly — never let a storage failure crash the editing session or silently lose user work without warning.
- Maintain the JSON export/import capability as a first-class feature; do not remove it in favor of an account-based backup system.
