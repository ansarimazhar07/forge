# 14 — PDF Engine

## Purpose
Generate clean, ATS-parsable, watermark-free PDF exports of the user's resume entirely client-side, and support importing an existing PDF resume to pre-fill the builder.

## Problem Statement
Resume PDFs must look professional to humans and parse cleanly to ATS software, which typically means avoiding text-in-images, complex tables, and non-standard fonts. Export must also happen without any server round-trip, to preserve privacy and avoid infrastructure cost.

## Business Goal
Deliver the moment of value that defines the product — a real, downloadable, professional PDF — reliably and instantly, with zero cost and zero data leaving the browser.

## Target User
All personas; critical trust moment for "The Budget-Conscious Skeptic" (David), since this is where paywalls typically appear in competing products.

## User Story
As a job seeker, I want to download my finished resume as a clean PDF with one click, with no payment prompt, watermark, or login, so that I can submit it to job applications immediately.

## Success Metrics
- Export success rate (PDF generated without error).
- Time from clicking "Download" to file saved.
- % of imported PDFs successfully parsed into a usable draft resume.

## Page Layout
Not a standalone page — the export function is invoked via `DownloadButton` from the Builder (`features/12-Resume-Builder.md`); import is invoked via `FileDropzone` on a "Start from an existing resume" entry point (homepage and builder).

## Component Tree
```
DownloadButton (in BuilderPage)
  → triggers /lib/pdf/generateResumePdf()

ImportFlow
├── FileDropzone
├── ImportProgressIndicator
└── ImportReviewScreen (shows parsed fields for user confirmation before committing to resumeStore)
```

## UI Elements
Download button (with loading spinner state during generation), file dropzone for import, a review screen listing parsed fields for user confirmation/edit before they're saved.

## Navigation
No dedicated route; integrated into `/builder` flow per `acsd/07-Routing.md`.

## Responsive Layout
Download button and dropzone are full-width on mobile, inline-sized on desktop; import review screen uses the same responsive form patterns as the builder.

## State Management
Export reads directly from `resumeStore` + `templateStore` at the moment of the click — no separate PDF state is persisted. Import writes into a temporary draft state for user review before committing to `resumeStore`, so a bad parse never silently overwrites existing data.

## Data Flow
**Export**: `resumeStore` + `templateStore` → `renderTemplatePDF(resume, templateId)` (pdf-lib) → in-memory `Blob` → browser download trigger. No network call.
**Import**: File → `pdf.js` text extraction (or `Tesseract.js` OCR fallback for scanned/image PDFs) → heuristic field parser → draft `Resume`-shaped object → `ImportReviewScreen` → user confirms → committed to `resumeStore`.

## Validation Rules
Imported data is passed through the same validation as manual entry (`developer/29-Validation-Rules.md`) before being committed; fields that fail to parse confidently are left blank rather than guessed incorrectly.

## Algorithms
- **PDF generation**: deterministic layout function mapping `Resume` fields to pdf-lib drawing calls, using embedded standard fonts (no external font fetch at export time, for both reliability and privacy).
- **PDF parsing**: `pdf.js` extracts raw text with position data; a heuristic segmenter groups lines into likely sections (contact info, experience, education) using pattern matching (date ranges, common section headers) rather than a paid AI parsing API, per `acsd/03-Tech-Stack.md`.
- **OCR fallback**: if `pdf.js` extraction returns near-empty text (indicating a scanned/image-based PDF), `Tesseract.js` runs client-side OCR before handing off to the same heuristic segmenter.

## Local Storage Keys
None directly — the PDF Engine is a pure processing module operating on data already in `resumeStore`/`templateStore` (see `acsd/10-LocalStorage.md`).

## Error Handling
- Export failures (rare, e.g. corrupted font embed) show a `Toast` error with a retry option; the user's data in `resumeStore` is never at risk since export is read-only.
- Import failures (unparsable file, unsupported format) show a clear error and let the user proceed to manual entry instead — import is a convenience, never a hard gate.

## Loading States
Export shows a brief spinner/progress state on `DownloadButton` (typically sub-second, but always represented since generation is synchronous work on the main thread or a Web Worker). Import shows a determinate or indeterminate `ImportProgressIndicator`, especially important for the OCR path, which is slower.

## Empty States
Not applicable — export requires existing resume content (blocked with a friendly message if the resume is entirely empty); import's `EmptyState` covers the dropzone before a file is selected.

## Accessibility
Download and import controls are standard, labeled, keyboard-operable buttons; progress indicators use `aria-live="polite"` announcements ("Generating your PDF…", "Import complete — please review your details").

## Keyboard Navigation
Dropzone is operable via a hidden native file input triggered by a keyboard-focusable button, not solely drag-and-drop.

## Animations
Simple spinner/progress bar only; no decorative motion.

## Performance Requirements
- PDF generation should complete in under 1 second for a typical one-to-two-page resume.
- Heavy OCR processing should run off the main thread (Web Worker) to avoid freezing the UI.

## Security Considerations
- No resume content or uploaded file is ever transmitted to a server — both generation and parsing run entirely client-side.
- Imported files are processed in-memory and discarded after parsing; the raw file is never persisted, only the extracted structured data (after user review).

## SEO Requirements
Not applicable — this is a functional module, not an indexable page.

## Acceptance Criteria
- [ ] Exported PDF is clean, watermark-free, and ATS-parsable (verified via re-import test).
- [ ] Export requires no network request.
- [ ] Imported PDF/text resumes populate a reviewable draft, never silently overwriting existing data.
- [ ] OCR fallback activates automatically for scanned/image-based PDFs.

## Developer Notes
Keep `generateResumePdf` and the parsing pipeline as pure, framework-agnostic modules in `/lib/pdf` and `/lib/parsing` respectively (per `acsd/04-System-Architecture.md`), independently unit-testable without mounting any React component.

## Future Enhancements
- DOCX export option, using an open-source DOCX generation library.
- Improved parsing heuristics or an optional self-hosted open-source NLP model for higher-fidelity import (never a paid API).

## AI Coding Prompt
"Implement client-side PDF generation using pdf-lib and PDF/text parsing using pdf.js with a Tesseract.js OCR fallback, per this document. Both must run entirely in the browser with no server calls. Import must always route through a user-reviewable draft state before committing to `resumeStore`."

## Implementation Checklist
- [ ] `generateResumePdf(resume, templateId)` pure function
- [ ] Download trigger wired to `DownloadButton`
- [ ] `pdf.js` text extraction pipeline
- [ ] Heuristic section/field segmenter
- [ ] `Tesseract.js` OCR fallback for scanned PDFs
- [ ] Import review screen with edit-before-commit flow

## Testing Checklist
- [ ] Unit tests for PDF generation across all templates
- [ ] Round-trip test: export PDF → re-import → fields match original within tolerance
- [ ] OCR fallback test against a sample scanned resume
- [ ] Performance test confirming sub-1-second export for a typical resume
- [ ] Confirm zero network requests fire during export via network-tab assertion in tests

## AI Implementation Contract
- Export and import must never make a network request; both must be implemented and verified to run fully client-side.
- Never persist an uploaded file's raw bytes — only the structured, user-reviewed data may be committed to `resumeStore`/LocalStorage.
- Do not introduce a paid AI parsing API as a shortcut for import heuristics; prefer deterministic pattern-matching or open-source, self-hostable tools per `acsd/03-Tech-Stack.md`.
- Imported data must always pass through a human review step before overwriting or merging into existing resume content — never auto-commit a parse result.
- Keep PDF generation and parsing logic framework-agnostic and located in `/lib/pdf` and `/lib/parsing`, not embedded in UI components.
