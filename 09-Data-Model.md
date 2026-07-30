# 09 — Data Model

## Purpose

This document defines the canonical TypeScript data shape for a resume in ResumeForge. Every feature that reads or writes resume content must conform to this schema — it is the single source of truth referenced by `resumeStore` (see `08-State-Management.md`) and by LocalStorage persistence (see `10-LocalStorage.md`).

## Top-Level Resume Type

```typescript
interface Resume {
  id: string;                    // UUID, generated client-side
  createdAt: string;             // ISO 8601
  updatedAt: string;             // ISO 8601
  templateId: string;            // References a template (see features/13-Resume-Templates.md)
  personalInfo: PersonalInfo;
  summary: string;
  experience: ExperienceEntry[];
  education: EducationEntry[];
  skills: SkillEntry[];
  projects: ProjectEntry[];
  certifications: CertificationEntry[];
  languages: LanguageEntry[];
  customSections: CustomSection[];
  sectionOrder: SectionKey[];    // Controls rendered order, see 12-Resume-Builder.md
}
```

## Supporting Types

```typescript
interface PersonalInfo {
  fullName: string;
  email: string;
  phone: string;
  location: string;              // City, State/Country — no full address, for privacy
  linkedInUrl?: string;
  portfolioUrl?: string;
  headline?: string;             // e.g. "Senior Product Manager"
}

interface ExperienceEntry {
  id: string;
  company: string;
  title: string;
  location?: string;
  startDate: string;              // YYYY-MM
  endDate?: string;                // YYYY-MM, undefined if current
  isCurrent: boolean;
  bullets: string[];
}

interface EducationEntry {
  id: string;
  institution: string;
  degree: string;
  fieldOfStudy?: string;
  startDate?: string;
  endDate?: string;
  gpa?: string;
}

interface SkillEntry {
  id: string;
  name: string;
  category?: string;              // e.g. "Technical", "Soft Skills"
}

interface ProjectEntry {
  id: string;
  name: string;
  description: string;
  url?: string;
  bullets: string[];
}

interface CertificationEntry {
  id: string;
  name: string;
  issuer: string;
  dateEarned?: string;
}

interface LanguageEntry {
  id: string;
  name: string;
  proficiency: "Basic" | "Conversational" | "Fluent" | "Native";
}

interface CustomSection {
  id: string;
  title: string;
  content: string;
}

type SectionKey =
  | "summary"
  | "experience"
  | "education"
  | "skills"
  | "projects"
  | "certifications"
  | "languages"
  | string; // custom section ids
```

## Design Rationale

- **All IDs are client-generated UUIDs** — there is no server assigning identity, consistent with the no-server-storage architecture.
- **Dates as `YYYY-MM` strings**, not `Date` objects — avoids timezone bugs and serializes cleanly to/from LocalStorage JSON.
- **`location` in `PersonalInfo` is city/region only**, never a full street address, to minimize personally identifiable information stored and exported.
- **`sectionOrder` is explicit**, not inferred from array position, so users can reorder sections (per `06-Component-Library.md`'s `SectionReorderList`) without restructuring the underlying arrays.
- **Bullets are plain strings**, not rich objects, keeping PDF generation (`features/14-PDF-Engine.md`) and grammar checking (`features/17-Grammar-Checker.md`) simple to implement against.

## Versioning

- The schema includes no explicit `schemaVersion` field in v1, but any future breaking change to this shape must introduce one, along with a migration function in `/lib/storage`, so that resumes saved under an older shape can be safely upgraded when loaded — see `10-LocalStorage.md`.

## Validation

- All required fields, format constraints, and cross-field rules for this schema are defined in `developer/29-Validation-Rules.md`. This file defines shape; that file defines correctness.

## Relationship to Other Documents

- Persistence of this shape: `10-LocalStorage.md`.
- Construction/editing UI: `features/12-Resume-Builder.md`.
- Consumption for PDF export: `features/14-PDF-Engine.md`.
- Consumption for ATS scoring: `features/15-ATS-Checker.md`.

## AI Implementation Contract

- Do not modify this schema without updating this document in the same change, and without adding a migration path if the change is breaking.
- Do not store personally sensitive fields beyond what's defined here (e.g. do not add a full street address, national ID numbers, or date of birth) — this schema intentionally minimizes PII.
- All resume-related components and processing functions must import and use these shared types rather than redefining local, divergent shapes.
- New optional fields are preferred over required ones when extending the schema, to avoid breaking existing stored resumes without a migration.
