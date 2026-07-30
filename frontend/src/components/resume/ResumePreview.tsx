"use client";

import React from "react";
import { useResumeStore } from "src/store/resumeStore";
import { StandardTemplate } from "./templates/StandardTemplate";
import { ModernTemplate } from "./templates/ModernTemplate";
import { CreativeTemplate } from "./templates/CreativeTemplate";
import { ProfessionalTemplate } from "./templates/ProfessionalTemplate";
import { MinimalistTemplate } from "./templates/MinimalistTemplate";

export const ResumePreview: React.FC = () => {
  const currentResume = useResumeStore((state) => state.currentResume);

  if (!currentResume) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[500px] border-2 border-dashed border-border rounded-lg bg-surface text-center p-6">
        <p className="text-sm text-text-secondary font-medium">No resume active. Create one to preview.</p>
      </div>
    );
  }

  const { templateId } = currentResume;

  const renderTemplate = () => {
    switch (templateId) {
      case "modern":
        return <ModernTemplate resume={currentResume} />;
      case "creative":
        return <CreativeTemplate resume={currentResume} />;
      case "professional":
        return <ProfessionalTemplate resume={currentResume} />;
      case "minimalist":
        return <MinimalistTemplate resume={currentResume} />;
      case "standard":
      default:
        return <StandardTemplate resume={currentResume} />;
    }
  };

  return (
    <div className="w-full overflow-hidden select-none bg-slate-100 dark:bg-slate-900 rounded-lg p-2 sm:p-4 shadow-inner">
      <div className="w-full flex items-center justify-between text-xs text-text-secondary mb-2 px-1">
        <span className="font-semibold uppercase tracking-wider text-[10px]">Live Preview</span>
        <span className="bg-success/10 text-success px-2 py-0.5 rounded font-bold uppercase tracking-wider text-[9px] animate-pulse">
          Synced
        </span>
      </div>
      <div className="w-full max-w-full overflow-x-auto shadow-md">
        <div className="min-w-[600px] md:min-w-0">
          {renderTemplate()}
        </div>
      </div>
    </div>
  );
};
export default ResumePreview;
