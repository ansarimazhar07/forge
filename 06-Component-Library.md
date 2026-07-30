# 06 — Component Library

## Purpose

This document catalogues the shared, reusable components ResumeForge is built from. Feature files reference these components rather than redefining them — if a feature needs a new UI element, it should be added here first, then consumed by the feature.

## Component Philosophy

- Every component has a **single responsibility** and a narrow, well-typed prop interface.
- Components are built on top of **shadcn/ui** primitives, styled with Tailwind using the tokens in `05-Design-System.md`.
- Composition is preferred over configuration — small components combine to form larger ones, rather than one component taking many boolean flags.
- No component contains business logic (ATS scoring, PDF generation, etc.) — that lives in `/lib` per `04-System-Architecture.md`. Components only render and emit events.

## Layout Components

| Component | Responsibility |
|---|---|
| `AppShell` | Top-level page frame — header, main content slot, footer |
| `TwoPaneLayout` | Side-by-side editor + live preview layout for desktop; stacked on mobile |
| `SectionCard` | White card with soft shadow and rounded corners wrapping a content section |
| `PageContainer` | Consistent max-width and horizontal padding wrapper |

## Navigation Components

| Component | Responsibility |
|---|---|
| `NavBar` | Top navigation with logo, primary tool links, mobile menu trigger |
| `MobileMenu` | Slide-in/collapsible navigation for small viewports |
| `Breadcrumbs` | Secondary navigation trail for nested tool/blog pages |
| `TabGroup` | Accessible tab switching (e.g. between resume sections) |

## Form & Input Components

| Component | Responsibility |
|---|---|
| `TextField` | Single-line text input with label, helper text, error state |
| `TextArea` | Multi-line input (e.g. bullet points, summary) with character count |
| `SelectField` | Accessible dropdown selection |
| `DateRangePicker` | Start/end date selection for experience/education entries |
| `ToggleSwitch` | Boolean setting toggle (e.g. "currently working here") |
| `FileDropzone` | Drag-and-drop + click-to-browse file import (resume upload) |

## Resume-Specific Components

| Component | Responsibility |
|---|---|
| `ResumePreview` | Live-rendered visual preview of the resume, matching the selected template |
| `TemplateCard` | Selectable thumbnail preview of a resume template |
| `SectionReorderList` | Drag-and-drop reordering of resume sections |
| `BulletPointEditor` | Single bullet-point input with inline optimization suggestion trigger |
| `ATSScoreGauge` | Visual gauge (Chart.js-based) showing current ATS score |
| `KeywordChip` | Small pill showing a matched/unmatched keyword, color-coded |

## Feedback Components

| Component | Responsibility |
|---|---|
| `Toast` | Transient success/error/info notification |
| `InlineError` | Field-level validation error message |
| `EmptyState` | Illustration + message + call-to-action for empty sections/lists |
| `LoadingSkeleton` | Placeholder shimmer for loading content |
| `ProgressBar` | Linear progress indicator (e.g. resume completeness) |

## Action Components

| Component | Responsibility |
|---|---|
| `PrimaryButton` | Main call-to-action button (blue accent) |
| `SecondaryButton` | Lower-emphasis action button |
| `IconButton` | Icon-only button with required `aria-label` |
| `DownloadButton` | Specialized button that triggers client-side PDF generation and download |

## Component Contract Requirements

Every component in this library must:

- Accept and forward a `className` prop for composition.
- Be fully keyboard operable (see `developer/31-Accessibility.md`).
- Have explicit TypeScript prop types — no `any`.
- Contain no direct LocalStorage or network access — data comes in via props, changes go out via callbacks.
- Be documented with at minimum: purpose, props table, and one usage example, either in Storybook or a co-located `.md`/comment block.

## Relationship to Other Documents

- Visual tokens these components consume are defined in `05-Design-System.md`.
- State that flows into these components is described in `08-State-Management.md`.
- Feature-specific composition of these components is described in each file under `features/`.

## AI Implementation Contract

- Before creating a new component, check this catalogue for an existing one that can be reused or extended via props/composition.
- Do not embed business logic (scoring, parsing, PDF generation) inside a component — call into `/lib` modules instead, per `04-System-Architecture.md`.
- Any new shared component must be added to this document in the same change that introduces it, with its responsibility clearly stated.
- Do not create a one-off component for a single feature if an existing shared component can be composed to achieve the same result.
- All new components must satisfy the Component Contract Requirements above before being considered complete.
