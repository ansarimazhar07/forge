# 05 — Design System

## Purpose

This document defines ResumeForge's visual language so that every screen feels like part of one coherent product, regardless of who builds it.

## Design Principles

- Minimal
- Modern
- Professional
- White background
- Blue accent
- Rounded corners
- Soft shadows
- Accessible typography
- Responsive from 320px
- Desktop optimized
- Dark mode ready

## Color Tokens

| Token | Value (Light) | Usage |
|---|---|---|
| `--color-background` | `#FFFFFF` | Page background |
| `--color-surface` | `#F8FAFC` | Cards, panels |
| `--color-border` | `#E2E8F0` | Dividers, input borders |
| `--color-text-primary` | `#0F172A` | Body/headline text |
| `--color-text-secondary` | `#475569` | Supporting text |
| `--color-accent` | `#2563EB` | Primary blue accent — buttons, links, active states |
| `--color-accent-hover` | `#1D4ED8` | Accent hover state |
| `--color-success` | `#16A34A` | Success states (e.g. high ATS score) |
| `--color-warning` | `#D97706` | Warning states (e.g. medium ATS score) |
| `--color-danger` | `#DC2626` | Error states (e.g. low ATS score, validation errors) |

Dark mode tokens must be defined as a parallel set (`--color-background-dark`, etc.) and swapped via a `dark` class strategy in Tailwind, ready for activation even if dark mode ships after v1.

## Typography

| Token | Font | Usage |
|---|---|---|
| `--font-sans` | Inter (or system-ui fallback) | All UI text and resume body content |
| `--text-xs` | 12px / 16px line-height | Fine print, helper text |
| `--text-sm` | 14px / 20px | Secondary text, labels |
| `--text-base` | 16px / 24px | Body text |
| `--text-lg` | 18px / 28px | Section headings |
| `--text-xl` | 24px / 32px | Page titles |
| `--text-2xl` | 32px / 40px | Hero headings |

Typography must never drop below 12px for any readable content, to preserve accessibility.

## Spacing & Shape

| Token | Value |
|---|---|
| `--radius-sm` | 6px |
| `--radius-md` | 10px |
| `--radius-lg` | 16px |
| `--shadow-sm` | Subtle 1px soft shadow for cards |
| `--shadow-md` | Slightly deeper shadow for modals/popovers |
| `--space-unit` | 4px base spacing unit (Tailwind default scale) |

Corners default to `--radius-md` for buttons/inputs/cards; `--radius-lg` for large containers (e.g. resume preview panel).

## Responsive Breakpoints

| Breakpoint | Width | Notes |
|---|---|---|
| Base | 320px+ | Mobile-first baseline — must be fully functional here |
| `sm` | 640px | Large phones |
| `md` | 768px | Tablets |
| `lg` | 1024px | Small desktops |
| `xl` | 1280px | Desktop-optimized layout (e.g. side-by-side editor + preview) |

## Elevation & Emphasis

- Use soft shadows (`--shadow-sm`/`--shadow-md`) instead of hard borders to express elevation.
- Use the blue accent sparingly — for primary actions and active states only — to keep the interface calm and professional.
- Avoid gradients, heavy drop shadows, or decorative illustration that would slow load times or clutter the resume-building focus.

## Motion

- Transitions should be short (150–200ms) and use ease-in-out easing.
- Motion should communicate state change (e.g. a panel expanding), never be purely decorative.
- Respect `prefers-reduced-motion` — all non-essential animation must be disabled when this is set.

## Dark Mode Readiness

Even if dark mode ships later, every component must be built using the token system above (never hard-coded hex values) so a dark theme can be enabled by swapping token values without touching component code.

## Relationship to Other Documents

- Concrete component implementations of these tokens live in `06-Component-Library.md`.
- Accessibility requirements for typography and color contrast are enforced in `developer/31-Accessibility.md`.

## AI Implementation Contract

- Never use inline CSS or hard-coded hex/px values in components — always reference the design tokens defined in this document via Tailwind config or CSS variables.
- Do not introduce new colors outside this palette without explicit human sign-off; if a new semantic color is needed (e.g. an "info" state), propose it as an addition to this table first.
- All new components must be built mobile-first (320px baseline) and verified at each breakpoint listed above before being considered complete.
- All new components must use token-based spacing/radius/shadow values so dark mode remains a token swap, not a rewrite.
- Respect `prefers-reduced-motion` in any new animation or transition.
