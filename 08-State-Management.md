# 08 — State Management

## Purpose

This document defines how client-side state is structured and managed across ResumeForge, ensuring predictable data flow and avoiding duplicated logic across features.

## State Management Approach

- A lightweight, hook-based store (e.g. Zustand-style pattern, or React Context + `useReducer` for smaller slices) is used — never a heavy, boilerplate-intensive global state library.
- State is divided into clearly scoped **slices**, each with a single responsibility, mirroring the Single Responsibility principle applied to components.
- No component reaches into LocalStorage directly — all persistence goes through the state layer's sync mechanism, described in `10-LocalStorage.md`.

## State Slices

| Slice | Responsibility | Persisted? |
|---|---|---|
| `resumeStore` | The full resume data model (see `09-Data-Model.md`) — personal info, experience, education, skills, etc. | Yes (LocalStorage) |
| `templateStore` | Currently selected template and its display options | Yes (LocalStorage) |
| `uiStore` | Ephemeral UI state — active tab, modal open/closed, mobile menu state | No |
| `atsStore` | Derived ATS score, matched/unmatched keywords, suggestions — computed from `resumeStore` + target job description | No (derived/recomputed) |
| `coverLetterStore` | Cover letter draft content, linked to the active resume | Yes (LocalStorage) |
| `historyStore` | Undo/redo stack for the active editing session | No (session-only, in-memory) |

## Data Flow Pattern

1. A component dispatches an update (e.g. "update job title") via a store action.
2. The store updates its internal state and notifies subscribed components to re-render.
3. A debounced side-effect (300–500ms) persists the relevant slice to LocalStorage.
4. Derived stores (e.g. `atsStore`) recompute reactively when their source data changes.

## Principles

- **Unidirectional flow**: UI → store action → state update → re-render. Components never mutate state directly.
- **Derived state is computed, not duplicated**: e.g. ATS score is always recalculated from `resumeStore`, never stored as a separately-editable field.
- **Debounced persistence**: writes to LocalStorage are debounced to avoid excessive I/O during fast typing.
- **No cross-slice reach-through**: a slice should depend on another slice's public selectors, never its internal shape.
- **Undo/redo is session-scoped**: `historyStore` does not persist across reloads, keeping its implementation simple and avoiding LocalStorage bloat.

## Example Interaction: Editing a Bullet Point

```
User types in BulletPointEditor
  → onChange calls resumeStore.updateBullet(sectionId, entryId, bulletId, text)
    → resumeStore updates in-memory state
    → debounced persistence writes resumeStore slice to LocalStorage
    → atsStore recomputes keyword matches against the updated resume text
    → ATSScoreGauge re-renders with the new score
```

## Error & Recovery Handling

- If LocalStorage read/write fails (e.g. storage disabled, quota exceeded), the state layer must degrade gracefully to in-memory-only operation for the session and surface a non-blocking warning — see `developer/30-Error-Handling.md`.

## Relationship to Other Documents

- The shape of `resumeStore` is defined precisely in `09-Data-Model.md`.
- Persistence mechanics are defined in `10-LocalStorage.md`.
- Component consumption patterns are described in `06-Component-Library.md`.

## AI Implementation Contract

- Do not introduce a new global state library (Redux, MobX, Recoil, etc.) — use the existing lightweight store pattern described here to keep the dependency footprint minimal, per `01-Product-Vision.md`.
- Do not let components access LocalStorage directly; all persistence must flow through the state layer's sync mechanism.
- Derived values (ATS score, keyword matches, completeness percentage) must be computed from source state, never stored as independently-mutable fields that can drift out of sync.
- New state slices must be added to the table above with a clear, single responsibility and an explicit persistence decision (Yes/No) in the same change that introduces them.
- Keep `historyStore` (undo/redo) in-memory only; do not persist it to LocalStorage.
