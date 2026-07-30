export interface PersonalInfo {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  headline?: string;
  websiteUrl?: string;
  linkedInUrl?: string;
  githubUrl?: string;
}

export interface ExperienceEntry {
  id: string;
  company: string;
  title: string;
  location?: string;
  startDate: string;
  endDate: string;
  isCurrent: boolean;
  bullets: string[];
}

export interface EducationEntry {
  id: string;
  school: string;
  degree: string;
  fieldOfStudy?: string;
  startDate: string;
  endDate: string;
  isCurrent: boolean;
  gpa?: string;
}

export interface SkillEntry {
  id: string;
  name: string;
  level?: "beginner" | "intermediate" | "advanced" | "expert";
  category?: string;
}

export interface ProjectEntry {
  id: string;
  name: string;
  description: string;
  bullets: string[];
  link?: string;
  technologies?: string[];
}

export interface Resume {
  id: string;
  title: string;
  updatedAt: string;
  templateId: string;
  personalInfo: PersonalInfo;
  experience: ExperienceEntry[];
  education: EducationEntry[];
  skills: SkillEntry[];
  projects: ProjectEntry[];
  summary: string;
  sectionOrder: string[];
}
