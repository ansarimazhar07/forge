import { create } from "zustand";

interface UiState {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  
  isMobileMenuOpen: boolean;
  setMobileMenuOpen: (isOpen: boolean) => void;
  toggleMobileMenu: () => void;
  
  activePreviewPane: "edit" | "preview"; // for mobile stacked layouts
  setActivePreviewPane: (pane: "edit" | "preview") => void;

  templateSettingsOpen: boolean;
  setTemplateSettingsOpen: (isOpen: boolean) => void;

  tipsDismissed: string[];
  dismissTip: (tipId: string) => void;
}

export const useUiStore = create<UiState>((set) => ({
  activeTab: "personal",
  setActiveTab: (tab) => set({ activeTab: tab }),

  isMobileMenuOpen: false,
  setMobileMenuOpen: (isOpen) => set({ isMobileMenuOpen: isOpen }),
  toggleMobileMenu: () => set((state) => ({ isMobileMenuOpen: !state.isMobileMenuOpen })),

  activePreviewPane: "edit",
  setActivePreviewPane: (pane) => set({ activePreviewPane: pane }),

  templateSettingsOpen: false,
  setTemplateSettingsOpen: (isOpen) => set({ templateSettingsOpen: isOpen }),

  tipsDismissed: [],
  dismissTip: (tipId) =>
    set((state) => {
      const updated = [...state.tipsDismissed, tipId];
      return { tipsDismissed: updated };
    }),
}));
