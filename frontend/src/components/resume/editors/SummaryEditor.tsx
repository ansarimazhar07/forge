"use client";

import React from "react";
import { useResumeStore } from "src/store/resumeStore";
import { TextArea } from "../../ui/form/TextArea";

export const SummaryEditor: React.FC = () => {
  const currentResume = useResumeStore((state) => state.currentResume);
  const updateSummary = useResumeStore((state) => state.updateSummary);

  if (!currentResume) return null;

  return (
    <div className="space-y-4 animate-in fade-in duration-150">
      <TextArea
        id="summary"
        label="Professional Summary"
        value={currentResume.summary}
        onChange={updateSummary}
        placeholder="Briefly describe your career background, key strengths, and achievements. Keep it to 3-5 sentences..."
        maxLength={1000}
        showCharCount
        rows={6}
      />
    </div>
  );
};
