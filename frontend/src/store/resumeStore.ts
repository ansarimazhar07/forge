import { create } from "zustand";
import {
  Resume,
  PersonalInfo,
  ExperienceEntry,
  EducationEntry,
  SkillEntry,
  ProjectEntry,
  CertificationEntry,
  LanguageEntry,
  CustomSection,
  SectionKey,
} from "src/types/resume";
import { storage } from "src/lib/storage";
import { debounce } from "src/lib/debounce";

// Generate empty default resume
export const createEmptyResume = (id: string = crypto.randomUUID()): Resume => {
  const now = new Date().toISOString();
  return {
    id,
    createdAt: now,
    updatedAt: now,
    templateId: "standard",
    personalInfo: {
      fullName: "",
      email: "",
      phone: "",
      location: "",
      linkedInUrl: "",
      portfolioUrl: "",
      headline: "",
    },
    summary: "",
    experience: [],
    education: [],
    skills: [],
    projects: [],
    certifications: [],
    languages: [],
    customSections: [],
    sectionOrder: [
      "summary",
      "experience",
      "education",
      "skills",
      "projects",
      "certifications",
      "languages",
    ],
  };
};

// Debounced persistence function
const debouncedSave = debounce((resume: Resume) => {
  try {
    storage.saveResume(resume);
  } catch (e) {
    console.error("Autosave failed:", e);
  }
}, 400);

interface ResumeState {
  currentResume: Resume | null;
  past: Resume[];
  future: Resume[];
  
  // Lifecycle
  loadResume: (id: string) => void;
  createNewResume: () => string;
  importResume: (resume: Resume) => void;
  deleteResume: (id: string) => void;
  
  // Undo/Redo
  saveHistory: () => void;
  undo: () => void;
  redo: () => void;
  canUndo: () => boolean;
  canRedo: () => boolean;
  
  // Updates
  updatePersonalInfo: (info: Partial<PersonalInfo>) => void;
  updateSummary: (summary: string) => void;
  setTemplateId: (templateId: string) => void;
  setSectionOrder: (order: SectionKey[]) => void;
  
  // Experience
  addExperience: () => void;
  updateExperience: (id: string, entry: Partial<ExperienceEntry>) => void;
  removeExperience: (id: string) => void;
  
  // Education
  addEducation: () => void;
  updateEducation: (id: string, entry: Partial<EducationEntry>) => void;
  removeEducation: (id: string) => void;
  
  // Skills
  addSkill: (name: string, category?: string) => void;
  removeSkill: (id: string) => void;
  
  // Projects
  addProject: () => void;
  updateProject: (id: string, entry: Partial<ProjectEntry>) => void;
  removeProject: (id: string) => void;
  
  // Certifications
  addCertification: () => void;
  updateCertification: (id: string, entry: Partial<CertificationEntry>) => void;
  removeCertification: (id: string) => void;
  
  // Languages
  addLanguage: (name: string, proficiency: LanguageEntry["proficiency"]) => void;
  removeLanguage: (id: string) => void;
  
  // Custom Sections
  addCustomSection: (title: string) => void;
  updateCustomSection: (id: string, content: Partial<CustomSection>) => void;
  removeCustomSection: (id: string) => void;
}

export const useResumeStore = create<ResumeState>((set, get) => {
  // Helper to trigger save & update timestamp
  const setResumeAndPersist = (updater: (resume: Resume) => Resume) => {
    set((state) => {
      if (!state.currentResume) return {};
      const updated = updater({
        ...state.currentResume,
        updatedAt: new Date().toISOString(),
      });
      debouncedSave(updated);
      return { currentResume: updated };
    });
  };

  return {
    currentResume: null,
    past: [],
    future: [],

    loadResume: (id) => {
      const resume = storage.getResume(id);
      if (resume) {
        storage.setActiveResumeId(id);
        set({ currentResume: resume, past: [], future: [] });
      }
    },

    createNewResume: () => {
      const newId = crypto.randomUUID();
      const newResume = createEmptyResume(newId);
      storage.saveResume(newResume);
      storage.setActiveResumeId(newId);
      set({ currentResume: newResume, past: [], future: [] });
      return newId;
    },

    importResume: (resume) => {
      const savedState = get().currentResume;
      if (savedState) {
        get().saveHistory();
      }
      storage.saveResume(resume);
      storage.setActiveResumeId(resume.id);
      set({ currentResume: resume, future: [] });
    },

    deleteResume: (id) => {
      storage.deleteResume(id);
      if (get().currentResume?.id === id) {
        storage.setActiveResumeId(null);
        set({ currentResume: null, past: [], future: [] });
      }
    },

    // History tracking
    saveHistory: () => {
      const { currentResume, past } = get();
      if (!currentResume) return;
      // Cap past history at 20 entries
      const newPast = [...past, JSON.parse(JSON.stringify(currentResume))].slice(-20);
      set({ past: newPast, future: [] });
    },

    undo: () => {
      const { currentResume, past, future } = get();
      if (past.length === 0 || !currentResume) return;
      const previous = past[past.length - 1];
      const newPast = past.slice(0, past.length - 1);
      const newFuture = [JSON.parse(JSON.stringify(currentResume)), ...future];
      storage.saveResume(previous);
      set({ currentResume: previous, past: newPast, future: newFuture });
    },

    redo: () => {
      const { currentResume, past, future } = get();
      if (future.length === 0 || !currentResume) return;
      const next = future[0];
      const newFuture = future.slice(1);
      const newPast = [...past, JSON.parse(JSON.stringify(currentResume))];
      storage.saveResume(next);
      set({ currentResume: next, past: newPast, future: newFuture });
    },

    canUndo: () => get().past.length > 0,
    canRedo: () => get().future.length > 0,

    // Personal Info
    updatePersonalInfo: (info) => {
      setResumeAndPersist((resume) => ({
        ...resume,
        personalInfo: { ...resume.personalInfo, ...info },
      }));
    },

    // Summary
    updateSummary: (summary) => {
      setResumeAndPersist((resume) => ({
        ...resume,
        summary,
      }));
    },

    // Template
    setTemplateId: (templateId) => {
      get().saveHistory();
      setResumeAndPersist((resume) => ({
        ...resume,
        templateId,
      }));
    },

    // Reorder Section Keys
    setSectionOrder: (order) => {
      get().saveHistory();
      setResumeAndPersist((resume) => ({
        ...resume,
        sectionOrder: order,
      }));
    },

    // Experience
    addExperience: () => {
      get().saveHistory();
      setResumeAndPersist((resume) => {
        const newEntry: ExperienceEntry = {
          id: crypto.randomUUID(),
          company: "",
          title: "",
          startDate: "",
          endDate: "",
          isCurrent: false,
          bullets: [""],
        };
        return {
          ...resume,
          experience: [...resume.experience, newEntry],
        };
      });
    },

    updateExperience: (id, entry) => {
      setResumeAndPersist((resume) => ({
        ...resume,
        experience: resume.experience.map((exp) =>
          exp.id === id ? { ...exp, ...entry } : exp
        ),
      }));
    },

    removeExperience: (id) => {
      get().saveHistory();
      setResumeAndPersist((resume) => ({
        ...resume,
        experience: resume.experience.filter((exp) => exp.id !== id),
      }));
    },

    // Education
    addEducation: () => {
      get().saveHistory();
      setResumeAndPersist((resume) => {
        const newEntry: EducationEntry = {
          id: crypto.randomUUID(),
          institution: "",
          degree: "",
          startDate: "",
          endDate: "",
        };
        return {
          ...resume,
          education: [...resume.education, newEntry],
        };
      });
    },

    updateEducation: (id, entry) => {
      setResumeAndPersist((resume) => ({
        ...resume,
        education: resume.education.map((edu) =>
          edu.id === id ? { ...edu, ...entry } : edu
        ),
      }));
    },

    removeEducation: (id) => {
      get().saveHistory();
      setResumeAndPersist((resume) => ({
        ...resume,
        education: resume.education.filter((edu) => edu.id !== id),
      }));
    },

    // Skills
    addSkill: (name, category) => {
      get().saveHistory();
      setResumeAndPersist((resume) => {
        const newEntry: SkillEntry = {
          id: crypto.randomUUID(),
          name,
          category,
        };
        return {
          ...resume,
          skills: [...resume.skills, newEntry],
        };
      });
    },

    removeSkill: (id) => {
      get().saveHistory();
      setResumeAndPersist((resume) => ({
        ...resume,
        skills: resume.skills.filter((sk) => sk.id !== id),
      }));
    },

    // Projects
    addProject: () => {
      get().saveHistory();
      setResumeAndPersist((resume) => {
        const newEntry: ProjectEntry = {
          id: crypto.randomUUID(),
          name: "",
          description: "",
          bullets: [""],
        };
        return {
          ...resume,
          projects: [...resume.projects, newEntry],
        };
      });
    },

    updateProject: (id, entry) => {
      setResumeAndPersist((resume) => ({
        ...resume,
        projects: resume.projects.map((proj) =>
          proj.id === id ? { ...proj, ...entry } : proj
        ),
      }));
    },

    removeProject: (id) => {
      get().saveHistory();
      setResumeAndPersist((resume) => ({
        ...resume,
        projects: resume.projects.filter((proj) => proj.id !== id),
      }));
    },

    // Certifications
    addCertification: () => {
      get().saveHistory();
      setResumeAndPersist((resume) => {
        const newEntry: CertificationEntry = {
          id: crypto.randomUUID(),
          name: "",
          issuer: "",
        };
        return {
          ...resume,
          certifications: [...resume.certifications, newEntry],
        };
      });
    },

    updateCertification: (id, entry) => {
      setResumeAndPersist((resume) => ({
        ...resume,
        certifications: resume.certifications.map((cert) =>
          cert.id === id ? { ...cert, ...entry } : cert
        ),
      }));
    },

    removeCertification: (id) => {
      get().saveHistory();
      setResumeAndPersist((resume) => ({
        ...resume,
        certifications: resume.certifications.filter((cert) => cert.id !== id),
      }));
    },

    // Languages
    addLanguage: (name, proficiency) => {
      get().saveHistory();
      setResumeAndPersist((resume) => {
        const newEntry: LanguageEntry = {
          id: crypto.randomUUID(),
          name,
          proficiency,
        };
        return {
          ...resume,
          languages: [...resume.languages, newEntry],
        };
      });
    },

    removeLanguage: (id) => {
      get().saveHistory();
      setResumeAndPersist((resume) => ({
        ...resume,
        languages: resume.languages.filter((lang) => lang.id !== id),
      }));
    },

    // Custom Sections
    addCustomSection: (title) => {
      get().saveHistory();
      setResumeAndPersist((resume) => {
        const customId = `custom_${crypto.randomUUID()}`;
        const newEntry: CustomSection = {
          id: customId,
          title,
          content: "",
        };
        return {
          ...resume,
          customSections: [...resume.customSections, newEntry],
          sectionOrder: [...resume.sectionOrder, customId],
        };
      });
    },

    updateCustomSection: (id, content) => {
      setResumeAndPersist((resume) => ({
        ...resume,
        customSections: resume.customSections.map((sec) =>
          sec.id === id ? { ...sec, ...content } : sec
        ),
      }));
    },

    removeCustomSection: (id) => {
      get().saveHistory();
      setResumeAndPersist((resume) => ({
        ...resume,
        customSections: resume.customSections.filter((sec) => sec.id !== id),
        sectionOrder: resume.sectionOrder.filter((key) => key !== id),
      }));
    },
  };
});
