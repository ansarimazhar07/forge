export interface PersonalInfo {
  fullName: string;
  email: string;
  phone: string;
  location: string; // City, State/Country — no full address, for privacy
  linkedInUrl?: string;
  portfolioUrl?: string;
  headline?: string; // e.g. "Senior Product Manager"
}

export interface ExperienceEntry {
  id: string;
  company: string;
  title: string;
  location?: string;
  startDate: string; // YYYY-MM
  endDate?: string; // YYYY-MM
  isCurrent: boolean;
  bullets: string[];
}

export interface EducationEntry {
  id: string;
  institution: string;
  degree: string;
  fieldOfStudy?: string;
  startDate?: string;
  endDate?: string;
  gpa?: string;
}

export interface SkillEntry {
  id: string;
  name: string;
  category?: string; // e.g. "Technical", "Soft Skills"
}

export interface ProjectEntry {
  id: string;
  name: string;
  description: string;
  url?: string;
  bullets: string[];
}

export interface CertificationEntry {
  id: string;
  name: string;
  issuer: string;
  dateEarned?: string;
}

export interface LanguageEntry {
  id: string;
  name: string;
  proficiency: "Basic" | "Conversational" | "Fluent" | "Native";
}

export interface CustomSection {
  id: string;
  title: string;
  content: string;
}

export type SectionKey =
  | "summary"
  | "experience"
  | "education"
  | "skills"
  | "projects"
  | "certifications"
  | "languages"
  | string; // custom section ids

export interface Resume {
  id: string; // UUID, generated client-side
  createdAt: string; // ISO 8601
  updatedAt: string; // ISO 8601
  templateId: string; // References a template
  personalInfo: PersonalInfo;
  summary: string;
  experience: ExperienceEntry[];
  education: EducationEntry[];
  skills: SkillEntry[];
  projects: ProjectEntry[];
  certifications: CertificationEntry[];
  languages: LanguageEntry[];
  customSections: CustomSection[];
  sectionOrder: SectionKey[]; // Controls rendered order
}
