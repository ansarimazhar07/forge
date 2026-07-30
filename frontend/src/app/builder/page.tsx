"use client";

import React, { useEffect, useState } from "react";
import { useResumeStore } from "src/store/resumeStore";
import { useUiStore } from "src/store/uiStore";
import { AppShell } from "src/components/layout/AppShell";
import { PageContainer } from "src/components/layout/PageContainer";
import { TwoPaneLayout } from "src/components/layout/TwoPaneLayout";
import { SectionCard } from "src/components/layout/SectionCard";
import { ResumePreview } from "src/components/resume/ResumePreview";
import { PersonalInfoEditor } from "src/components/resume/editors/PersonalInfoEditor";
import { SummaryEditor } from "src/components/resume/editors/SummaryEditor";
import { ExperienceEditor } from "src/components/resume/editors/ExperienceEditor";
import { EducationEditor } from "src/components/resume/editors/EducationEditor";
import { SkillsEditor } from "src/components/resume/editors/SkillsEditor";
import { ProjectsEditor } from "src/components/resume/editors/ProjectsEditor";
import { CertificationsEditor } from "src/components/resume/editors/CertificationsEditor";
import { LanguagesEditor } from "src/components/resume/editors/LanguagesEditor";
import { CustomSectionsEditor } from "src/components/resume/editors/CustomSectionsEditor";
import { SectionReorderList } from "src/components/resume/editors/SectionReorderList";
import { ImportFlow } from "src/components/pdf/ImportFlow";
import { generateResumePdf } from "src/lib/pdf/generate";
import { storage } from "src/lib/storage";

// Lucide Icons
import {
  Undo,
  Redo,
  Download,
  Upload,
  Settings,
  Sparkles,
  User,
  FileText,
  Briefcase,
  GraduationCap,
  Hammer,
  FolderKanban,
  Award,
  Languages,
  LayoutGrid,
  ChevronRight,
  Loader2,
} from "lucide-react";

export default function BuilderPage() {
  const currentResume = useResumeStore((state) => state.currentResume);
  const createNewResume = useResumeStore((state) => state.createNewResume);
  const loadResume = useResumeStore((state) => state.loadResume);
  const setTemplateId = useResumeStore((state) => state.setTemplateId);

  // Undo/Redo
  const undo = useResumeStore((state) => state.undo);
  const redo = useResumeStore((state) => state.redo);
  const canUndo = useResumeStore((state) => state.canUndo());
  const canRedo = useResumeStore((state) => state.canRedo());

  // UI Slice
  const activeTab = useUiStore((state) => state.activeTab);
  const setActiveTab = useUiStore((state) => state.setActiveTab);
  const templateSettingsOpen = useUiStore((state) => state.templateSettingsOpen);
  const setTemplateSettingsOpen = useUiStore((state) => state.setTemplateSettingsOpen);
  const activePreviewPane = useUiStore((state) => state.activePreviewPane);
  const setActivePreviewPane = useUiStore((state) => state.setActivePreviewPane);

  // Local state
  const [hydrated, setHydrated] = useState(false);
  const [importModalOpen, setImportModalOpen] = useState(false);
  const [downloading, setDownloading] = useState(false);

  // Hydrate on mount
  useEffect(() => {
    setHydrated(true);
    const activeId = storage.getActiveResumeId();
    if (activeId && storage.getResume(activeId)) {
      loadResume(activeId);
    } else {
      const index = storage.getResumeIndex();
      if (index.length > 0) {
        loadResume(index[0].id);
      } else {
        createNewResume();
      }
    }
  }, [loadResume, createNewResume]);

  if (!hydrated || !currentResume) {
    return (
      <AppShell>
        <div className="flex flex-col items-center justify-center min-h-[400px]">
          <Loader2 className="h-8 w-8 animate-spin text-accent" />
          <span className="text-sm text-text-secondary mt-2">Loading builder environment...</span>
        </div>
      </AppShell>
    );
  }

  // Calculate completeness score
  const calculateCompleteness = () => {
    let score = 10; // baseline
    const info = currentResume.personalInfo;
    if (info.fullName) score += 15;
    if (info.email) score += 15;
    if (info.phone) score += 10;
    if (info.location) score += 10;
    if (currentResume.summary) score += 10;
    if (currentResume.experience.length > 0) score += 15;
    if (currentResume.skills.length > 0) score += 15;
    return Math.min(score, 100);
  };

  const completeness = calculateCompleteness();

  // PDF Export
  const handleDownload = async () => {
    setDownloading(true);
    try {
      const bytes = await generateResumePdf(currentResume);
      const blob = new Blob([bytes as any], { type: "application/pdf" });
      const link = document.createElement("a");
      const url = URL.createObjectURL(blob);
      link.href = url;
      link.download = `${currentResume.personalInfo.fullName?.replace(/\s+/g, "_") || "Resume"}_Forge.pdf`;
      link.click();
      URL.revokeObjectURL(url);
    } catch (e) {
      console.error("Failed to export PDF:", e);
      alert("Failed to generate PDF. Please review your sections for uncompleted fields.");
    } finally {
      setDownloading(false);
    }
  };

  const tabs = [
    { id: "personal", label: "Contact Details", icon: <User className="h-4.5 w-4.5" /> },
    { id: "summary", label: "Summary", icon: <FileText className="h-4.5 w-4.5" /> },
    { id: "experience", label: "Experience", icon: <Briefcase className="h-4.5 w-4.5" /> },
    { id: "education", label: "Education", icon: <GraduationCap className="h-4.5 w-4.5" /> },
    { id: "skills", label: "Skills", icon: <Hammer className="h-4.5 w-4.5" /> },
    { id: "projects", label: "Projects", icon: <FolderKanban className="h-4.5 w-4.5" /> },
    { id: "certifications", label: "Certifications", icon: <Award className="h-4.5 w-4.5" /> },
    { id: "languages", label: "Languages", icon: <Languages className="h-4.5 w-4.5" /> },
    { id: "custom", label: "Custom Section", icon: <Sparkles className="h-4.5 w-4.5" /> },
    { id: "reorder", label: "Arrange Sections", icon: <LayoutGrid className="h-4.5 w-4.5" /> },
  ];

  const renderActiveForm = () => {
    switch (activeTab) {
      case "summary":
        return <SummaryEditor />;
      case "experience":
        return <ExperienceEditor />;
      case "education":
        return <EducationEditor />;
      case "skills":
        return <SkillsEditor />;
      case "projects":
        return <ProjectsEditor />;
      case "certifications":
        return <CertificationsEditor />;
      case "languages":
        return <LanguagesEditor />;
      case "custom":
        return <CustomSectionsEditor />;
      case "reorder":
        return <SectionReorderList />;
      case "personal":
      default:
        return <PersonalInfoEditor />;
    }
  };

  const templatesList = [
    { id: "standard", name: "Standard Classic", desc: "Single-column, clean layout" },
    { id: "modern", name: "Modern Sidebar", desc: "Sleek left column highlights" },
    { id: "creative", name: "Creative Active", desc: "Bold headers and design notes" },
    { id: "professional", name: "Professional Clean", desc: "Compact layout for seniors" },
    { id: "minimalist", name: "Spacious Minimal", desc: "Elegant whitespace details" },
  ];

  const leftEditorPane = (
    <div className="space-y-6">
      {/* Sidebar Tabs Select for desktop, dropdown for mobile */}
      <div className="lg:hidden">
        <select
          value={activeTab}
          onChange={(e) => setActiveTab(e.target.value)}
          className="w-full px-3 py-2 border border-border bg-background rounded-md text-sm font-semibold focus:border-accent outline-none"
        >
          {tabs.map((tab) => (
            <option key={tab.id} value={tab.id}>
              {tab.label}
            </option>
          ))}
        </select>
      </div>

      <div className="hidden lg:grid grid-cols-5 gap-1.5 p-1 bg-surface border border-border rounded-lg">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex flex-col items-center justify-center p-2 rounded text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === tab.id
                ? "bg-accent text-white shadow-sm"
                : "text-text-secondary hover:bg-background hover:text-accent"
            }`}
          >
            {tab.icon}
            <span className="mt-1">{tab.label.split(" ")[0]}</span>
          </button>
        ))}
      </div>

      <SectionCard title={tabs.find((t) => t.id === activeTab)?.label}>
        {renderActiveForm()}
      </SectionCard>
    </div>
  );

  return (
    <AppShell>
      <PageContainer>
        <div className="space-y-6">
          {/* Top Builder Control Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border pb-4">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <div>
                <h1 className="text-xl font-bold tracking-tight text-text-primary">
                  Drafting: {currentResume.personalInfo.fullName || "New Resume"}
                </h1>
                {/* Progress bar */}
                <div className="flex items-center gap-2 mt-1">
                  <div className="w-24 bg-border rounded-full h-1.5">
                    <div
                      className="bg-accent h-1.5 rounded-full transition-all duration-300"
                      style={{ width: `${completeness}%` }}
                    />
                  </div>
                  <span className="text-[10px] font-bold text-text-secondary uppercase">
                    {completeness}% Complete
                  </span>
                </div>
              </div>
            </div>

            {/* Global Actions */}
            <div className="flex flex-wrap items-center gap-2.5">
              {/* History undo/redo */}
              <div className="flex items-center border border-border rounded bg-surface p-0.5 shadow-sm">
                <button
                  onClick={undo}
                  disabled={!canUndo}
                  className="p-1.5 rounded hover:bg-background text-text-secondary disabled:opacity-30 disabled:pointer-events-none transition-all cursor-pointer"
                  title="Undo Changes"
                  aria-label="Undo"
                >
                  <Undo className="h-4 w-4" />
                </button>
                <button
                  onClick={redo}
                  disabled={!canRedo}
                  className="p-1.5 rounded hover:bg-background text-text-secondary disabled:opacity-30 disabled:pointer-events-none transition-all cursor-pointer"
                  title="Redo Changes"
                  aria-label="Redo"
                >
                  <Redo className="h-4 w-4" />
                </button>
              </div>

              {/* Template settings */}
              <button
                onClick={() => setTemplateSettingsOpen(!templateSettingsOpen)}
                className={`inline-flex items-center gap-1.5 border border-border px-3.5 py-2 text-xs font-semibold rounded shadow-sm transition-all cursor-pointer ${
                  templateSettingsOpen ? "bg-accent text-white border-accent" : "bg-surface text-text-primary hover:bg-background"
                }`}
              >
                <Settings className="h-4 w-4" />
                Templates
              </button>

              {/* Import Action */}
              <button
                onClick={() => setImportModalOpen(true)}
                className="inline-flex items-center gap-1.5 border border-border bg-surface hover:bg-background px-3.5 py-2 text-xs font-semibold rounded shadow-sm transition-all cursor-pointer"
              >
                <Upload className="h-4 w-4" />
                Import PDF
              </button>

              {/* Download Action */}
              <button
                onClick={handleDownload}
                disabled={downloading}
                className="inline-flex items-center gap-1.5 bg-accent text-white px-4 py-2 text-xs font-bold rounded shadow-md hover:bg-accent-hover disabled:opacity-50 disabled:pointer-events-none transition-all cursor-pointer"
              >
                {downloading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
                Download PDF
              </button>
            </div>
          </div>

          {/* Template side drawer if open */}
          {templateSettingsOpen && (
            <div className="bg-surface border border-accent/20 rounded-lg p-4 grid grid-cols-2 sm:grid-cols-5 gap-3 animate-in slide-in-from-top-4 duration-250">
              {templatesList.map((tpl) => (
                <button
                  key={tpl.id}
                  onClick={() => setTemplateId(tpl.id)}
                  className={`flex flex-col text-left p-3 rounded-lg border transition-all cursor-pointer ${
                    currentResume.templateId === tpl.id
                      ? "border-accent bg-accent/5 ring-1 ring-accent"
                      : "border-border bg-background hover:border-accent/40"
                  }`}
                >
                  <span className="text-xs font-bold text-text-primary">{tpl.name}</span>
                  <span className="text-[10px] text-text-secondary mt-1">{tpl.desc}</span>
                </button>
              ))}
            </div>
          )}

          {/* Mobile Edit/Preview Tabs Toggle */}
          <div className="lg:hidden grid grid-cols-2 gap-1.5 p-1 bg-surface border border-border rounded-lg">
            <button
              onClick={() => setActivePreviewPane("edit")}
              className={`py-2 text-xs font-semibold rounded text-center cursor-pointer ${
                activePreviewPane === "edit" ? "bg-accent text-white" : "text-text-secondary"
              }`}
            >
              Edit Details
            </button>
            <button
              onClick={() => setActivePreviewPane("preview")}
              className={`py-2 text-xs font-semibold rounded text-center cursor-pointer ${
                activePreviewPane === "preview" ? "bg-accent text-white" : "text-text-secondary"
              }`}
            >
              Preview PDF
            </button>
          </div>

          {/* Main Workspace split */}
          <TwoPaneLayout leftPane={leftEditorPane} rightPane={<ResumePreview />} />
        </div>
      </PageContainer>

      {/* Import Modal */}
      {importModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="animate-in zoom-in-95 duration-150 w-full max-w-2xl">
            <ImportFlow
              onComplete={() => setImportModalOpen(false)}
              onCancel={() => setImportModalOpen(false)}
            />
          </div>
        </div>
      )}
    </AppShell>
  );
}
