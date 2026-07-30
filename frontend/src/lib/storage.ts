import { Resume } from "src/types/resume";

const PREFIX = "resumeforge:";

export interface ResumeIndexEntry {
  id: string;
  title: string;
  updatedAt: string;
}

export interface AppPreferences {
  darkMode: boolean;
  dismissedTips: string[];
}

export interface TemplateSettings {
  id: string;
  fontFamily?: string;
  fontSize?: string;
  margins?: string;
  themeColor?: string;
}

// Safe check for window
const isClient = () => typeof window !== "undefined";

export const storage = {
  // Resume index operations
  getResumeIndex(): ResumeIndexEntry[] {
    if (!isClient()) return [];
    try {
      const data = localStorage.getItem(`${PREFIX}resumes:index`);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error("Failed to read resume index from LocalStorage", e);
      return [];
    }
  },

  saveResumeIndex(index: ResumeIndexEntry[]): boolean {
    if (!isClient()) return false;
    try {
      localStorage.setItem(`${PREFIX}resumes:index`, JSON.stringify(index));
      return true;
    } catch (e) {
      console.error("Failed to write resume index to LocalStorage", e);
      return false;
    }
  },

  // Full resume operations
  getResume(id: string): Resume | null {
    if (!isClient()) return null;
    try {
      const data = localStorage.getItem(`${PREFIX}resumes:${id}`);
      return data ? JSON.parse(data) : null;
    } catch (e) {
      console.error(`Failed to read resume ${id} from LocalStorage`, e);
      return null;
    }
  },

  saveResume(resume: Resume): boolean {
    if (!isClient()) return false;
    try {
      localStorage.setItem(`${PREFIX}resumes:${resume.id}`, JSON.stringify(resume));
      
      // Update index as well
      const index = this.getResumeIndex();
      const name = resume.personalInfo.fullName || "Untitled Resume";
      const existingIdx = index.findIndex((item) => item.id === resume.id);
      
      const entry: ResumeIndexEntry = {
        id: resume.id,
        title: name,
        updatedAt: resume.updatedAt,
      };

      if (existingIdx >= 0) {
        index[existingIdx] = entry;
      } else {
        index.push(entry);
      }

      this.saveResumeIndex(index);
      return true;
    } catch (e) {
      console.error(`Failed to write resume ${resume.id} to LocalStorage`, e);
      // Check for QuotaExceededError
      if (e instanceof DOMException && (e.name === "QuotaExceededError" || e.name === "NS_ERROR_DOM_QUOTA_REACHED")) {
        throw new Error("QuotaExceeded");
      }
      return false;
    }
  },

  deleteResume(id: string): void {
    if (!isClient()) return;
    try {
      localStorage.removeItem(`${PREFIX}resumes:${id}`);
      localStorage.removeItem(`${PREFIX}templateSettings:${id}`);
      localStorage.removeItem(`${PREFIX}coverLetters:${id}`);
      
      const index = this.getResumeIndex();
      const updatedIndex = index.filter((item) => item.id !== id);
      this.saveResumeIndex(updatedIndex);
    } catch (e) {
      console.error(`Failed to delete resume ${id} from LocalStorage`, e);
    }
  },

  // Template settings
  getTemplateSettings(id: string): TemplateSettings | null {
    if (!isClient()) return null;
    try {
      const data = localStorage.getItem(`${PREFIX}templateSettings:${id}`);
      return data ? JSON.parse(data) : null;
    } catch (e) {
      console.error(`Failed to read template settings for ${id}`, e);
      return null;
    }
  },

  saveTemplateSettings(id: string, settings: TemplateSettings): void {
    if (!isClient()) return;
    try {
      localStorage.setItem(`${PREFIX}templateSettings:${id}`, JSON.stringify(settings));
    } catch (e) {
      console.error(`Failed to write template settings for ${id}`, e);
    }
  },

  // Cover letters
  getCoverLetter(resumeId: string): string {
    if (!isClient()) return "";
    try {
      return localStorage.getItem(`${PREFIX}coverLetters:${resumeId}`) || "";
    } catch (e) {
      console.error(`Failed to read cover letter for resume ${resumeId}`, e);
      return "";
    }
  },

  saveCoverLetter(resumeId: string, content: string): void {
    if (!isClient()) return;
    try {
      localStorage.setItem(`${PREFIX}coverLetters:${resumeId}`, content);
    } catch (e) {
      console.error(`Failed to write cover letter for resume ${resumeId}`, e);
    }
  },

  // Preferences
  getPreferences(): AppPreferences {
    const defaultPrefs: AppPreferences = { darkMode: false, dismissedTips: [] };
    if (!isClient()) return defaultPrefs;
    try {
      const data = localStorage.getItem(`${PREFIX}preferences`);
      return data ? JSON.parse(data) : defaultPrefs;
    } catch (e) {
      console.error("Failed to read app preferences", e);
      return defaultPrefs;
    }
  },

  savePreferences(prefs: AppPreferences): void {
    if (!isClient()) return;
    try {
      localStorage.setItem(`${PREFIX}preferences`, JSON.stringify(prefs));
    } catch (e) {
      console.error("Failed to write app preferences", e);
    }
  },

  // Active Resume tracking
  getActiveResumeId(): string | null {
    if (!isClient()) return null;
    try {
      return localStorage.getItem(`${PREFIX}activeResumeId`);
    } catch (e) {
      return null;
    }
  },

  setActiveResumeId(id: string | null): void {
    if (!isClient()) return;
    try {
      if (id) {
        localStorage.setItem(`${PREFIX}activeResumeId`, id);
      } else {
        localStorage.removeItem(`${PREFIX}activeResumeId`);
      }
    } catch (e) {}
  },
};
