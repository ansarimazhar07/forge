# 11 — Homepage

## Purpose
The homepage is the front door of ResumeForge. It must communicate the core promise — a free, fast, ATS-friendly resume builder with no login — within seconds, and route the visitor into the builder or a specific tool with minimal friction.

## Problem Statement
Job seekers arriving from search or word-of-mouth are skeptical of "free" resume tools because of past bait-and-switch experiences (paywalled exports, forced signup). The homepage must establish trust immediately and get the user into a productive flow fast, not sell them.

## Business Goal
Maximize the rate of visitors who start building a resume within their first session, while reinforcing the free/no-login positioning that differentiates ResumeForge for SEO and word-of-mouth growth.

## Target User
All personas from `acsd/02-User-Personas.md`, but especially "The Budget-Conscious Skeptic" (David) and "The First-Timer" (Priya), who need immediate reassurance and a clear next step respectively.

## User Story
As a job seeker who has never used ResumeForge, I want to immediately understand what it does and trust that it's really free, so that I can start building my resume without hesitation.

## Success Metrics
- % of homepage visitors who click into `/builder` or a tool page within 30 seconds.
- Bounce rate below industry benchmark for resume-tool landing pages.
- Time-to-first-interaction under 2 seconds (aligned with Lighthouse/performance targets).

## Page Layout
- **Hero section**: headline, subheadline, primary CTA ("Build My Resume — Free"), secondary CTA ("Browse Templates"), trust markers ("No login. No watermark. No catch.").
- **Social proof / trust strip**: short row of reassurance icons (Free forever, Privacy-first, No account needed).
- **Feature highlight grid**: 3–4 cards previewing key tools (ATS Checker, Keyword Matcher, Templates, Cover Letter).
- **Template preview carousel**: horizontally scrollable template thumbnails linking to `/templates`.
- **"How it works" section**: 3-step visual (Choose a template → Fill in your info → Download your PDF).
- **FAQ section**: addresses the top skepticism points (Is it really free? Do I need an account? Is my data private?).
- **Footer**: full sitemap-style navigation for SEO and discoverability.

## Component Tree
```
HomePage
├── NavBar
├── HeroSection
│   ├── PrimaryButton ("Build My Resume")
│   └── SecondaryButton ("Browse Templates")
├── TrustStrip
├── FeatureHighlightGrid
│   └── SectionCard (×4)
├── TemplatePreviewCarousel
│   └── TemplateCard (×N)
├── HowItWorksSection
├── FAQSection
└── Footer
```

## UI Elements
Primary and secondary buttons, trust badges/icons, template thumbnail cards, accordion-style FAQ items, footer link groups.

## Navigation
Homepage links to `/builder`, `/templates`, `/ats-checker`, `/cover-letter-builder`, and footer links cover the full sitemap per `acsd/07-Routing.md`.

## Responsive Layout
- **320px–639px**: single-column stack; hero CTAs full-width; carousel becomes horizontally swipeable.
- **640px–1023px**: two-column feature grid; carousel shows 2 cards at a time.
- **1024px+**: full hero with side illustration/graphic; 4-column feature grid; carousel shows 3–4 cards.

## State Management
The homepage is largely static/stateless; it reads no user resume data. The only local UI state is FAQ accordion open/closed state and carousel scroll position, both ephemeral (`uiStore`, not persisted).

## Data Flow
Server-rendered (SSG) at build time for maximum SEO and speed. No client-side data fetching required beyond static content. CTA clicks perform client-side navigation to `/builder` or `/templates`.

## Validation Rules
Not applicable — no user input is collected on this page beyond navigation.

## Algorithms
Not applicable.

## Local Storage Keys
None written or read directly by the homepage. It may read `resumeforge:resumes:index` to conditionally show a "Continue your resume" CTA if a saved resume exists.

## Error Handling
If the "Continue your resume" check against LocalStorage fails (e.g. storage unavailable), the homepage silently falls back to showing only the default "Build My Resume" CTA — never a visible error on this page.

## Loading States
Since the page is statically generated, there is effectively no loading state for content; only the optional "Continue your resume" check may briefly delay rendering that specific CTA variant, and should not block the rest of the page.

## Empty States
Not applicable — the homepage always has content to show.

## Accessibility
- Hero heading is a single `<h1>`; section headings follow logical `<h2>`/`<h3>` hierarchy.
- All CTAs are real `<button>`/`<a>` elements with descriptive accessible names (not "Click Here").
- FAQ accordion items use proper `aria-expanded` and `aria-controls` attributes.
- Carousel is operable via keyboard (arrow keys / tab) and includes visible focus states.

## Keyboard Navigation
Full tab order: NavBar → Hero CTAs → feature cards → carousel (arrow-key operable) → FAQ accordion → footer links. No keyboard traps.

## Animations
Subtle fade/slide-in on scroll for section reveals (150–200ms, per `acsd/05-Design-System.md`), disabled entirely when `prefers-reduced-motion` is set.

## Performance Requirements
- Lighthouse score 95+ on this page specifically, since it is the highest-traffic entry point.
- Largest Contentful Paint under 2 seconds.
- Hero image/graphic (if any) served as optimized, responsive, lazy-loaded-below-the-fold-only assets.

## Security Considerations
No user data is collected on this page. No third-party scripts beyond self-hosted Umami analytics (see `developer/33-Security.md`).

## SEO Requirements
- Primary target keyword: "free resume builder" and close variants.
- Unique, descriptive `<title>` and meta description.
- Structured data: `SoftwareApplication` schema markup reflecting free price (`$0`).
- Fast load time and mobile-friendliness as ranking-relevant factors — see `developer/27-SEO.md`.

## Acceptance Criteria
- [ ] Visitor can identify what ResumeForge does within 5 seconds of landing.
- [ ] Primary CTA leads directly to `/builder` with zero intermediate steps.
- [ ] Page scores 95+ on Lighthouse (Performance, Accessibility, Best Practices, SEO).
- [ ] Page is fully usable at 320px width.
- [ ] No login, signup, or payment prompt appears anywhere on this page.

## Developer Notes
Keep the hero section's above-the-fold content lightweight — avoid heavy hero illustrations that hurt LCP. Prefer SVG over raster images for any homepage graphics.

## Future Enhancements
- Personalized "continue where you left off" hero variant for returning users with a saved resume.
- Localized homepage copy for non-English markets (see `future/38-Future-Features.md`).

## AI Coding Prompt
"Build the ResumeForge homepage as a statically generated Next.js page using the component tree and layout defined in this document. Use only shadcn/ui + Tailwind per `acsd/05-Design-System.md` and `acsd/06-Component-Library.md`. Do not add any authentication, payment, or forced-signup UI. Ensure full keyboard accessibility and a Lighthouse score of 95+."

## Implementation Checklist
- [ ] Hero section with primary/secondary CTA
- [ ] Trust strip
- [ ] Feature highlight grid
- [ ] Template preview carousel
- [ ] How-it-works section
- [ ] FAQ accordion
- [ ] Full footer sitemap
- [ ] SSG rendering configured

## Testing Checklist
- [ ] Lighthouse audit passes 95+ across all categories
- [ ] Keyboard-only navigation test passes with no traps
- [ ] Screen reader announces headings and CTAs correctly
- [ ] Renders correctly at 320px, 768px, 1024px, 1440px
- [ ] No console errors when LocalStorage is unavailable

## AI Implementation Contract
- Do not add any login, signup, or payment call-to-action to the homepage under any framing.
- Keep this page statically generated (SSG); do not convert it to a client-heavy page requiring hydration before content is visible.
- Do not add third-party tracking scripts beyond the approved self-hosted Umami analytics from `acsd/03-Tech-Stack.md`.
- Preserve the "no account needed" trust messaging in the hero — this is a core conversion and trust element, not decorative copy.
- Any new homepage section must be added to the Component Tree in this document in the same change.
