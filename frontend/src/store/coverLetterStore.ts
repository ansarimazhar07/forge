import { create } from "zustand";
import { storage } from "src/lib/storage";

interface CoverLetterState {
  currentResumeId: string | null;
  coverLetterText: string;
  loadCoverLetter: (resumeId: string) => void;
  updateCoverLetter: (text: string) => void;
}

export const useCoverLetterStore = create<CoverLetterState>((set, get) => ({
  currentResumeId: null,
  coverLetterText: "",

  loadCoverLetter: (resumeId) => {
    const text = storage.getCoverLetter(resumeId);
    set({ currentResumeId: resumeId, coverLetterText: text });
  },

  updateCoverLetter: (text) => {
    const { currentResumeId } = get();
    if (!currentResumeId) return;
    storage.saveCoverLetter(currentResumeId, text);
    set({ coverLetterText: text });
  },
}));
