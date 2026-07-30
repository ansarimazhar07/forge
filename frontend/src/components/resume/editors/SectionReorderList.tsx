"use client";

import React from "react";
import { useResumeStore } from "src/store/resumeStore";
import { ArrowUp, ArrowDown, GripVertical } from "lucide-react";
import { IconButton } from "../../ui/Button";
import { SectionKey } from "src/types/resume";

export const SectionReorderList: React.FC = () => {
  const currentResume = useResumeStore((state) => state.currentResume);
  const setSectionOrder = useResumeStore((state) => state.setSectionOrder);

  if (!currentResume) return null;

  const order = currentResume.sectionOrder;
  const customSections = currentResume.customSections;

  // Map section keys to human-readable titles
  const getSectionTitle = (key: SectionKey): string => {
    switch (key) {
      case "summary":
        return "Professional Summary";
      case "experience":
        return "Work Experience";
      case "education":
        return "Education";
      case "skills":
        return "Skills";
      case "projects":
        return "Key Projects";
      case "certifications":
        return "Certifications";
      case "languages":
        return "Languages";
      default:
        // Try to find custom section title
        const custom = customSections.find((sec) => sec.id === key);
        return custom ? `Custom: ${custom.title}` : `Custom Section`;
    }
  };

  const handleMoveUp = (index: number) => {
    if (index === 0) return;
    const newOrder = [...order];
    const temp = newOrder[index];
    newOrder[index] = newOrder[index - 1];
    newOrder[index - 1] = temp;
    setSectionOrder(newOrder);
  };

  const handleMoveDown = (index: number) => {
    if (index === order.length - 1) return;
    const newOrder = [...order];
    const temp = newOrder[index];
    newOrder[index] = newOrder[index + 1];
    newOrder[index + 1] = temp;
    setSectionOrder(newOrder);
  };

  return (
    <div className="space-y-2.5 animate-in fade-in duration-150">
      <p className="text-xs text-text-secondary mb-3">
        Adjust the order in which sections appear in your final resume layout.
      </p>

      <div className="space-y-2">
        {order.map((key, index) => {
          const title = getSectionTitle(key);
          const isFirst = index === 0;
          const isLast = index === order.length - 1;

          return (
            <div
              key={key}
              className="flex items-center justify-between p-3 border border-border rounded-lg bg-surface hover:border-accent/20 transition-all duration-150"
            >
              <div className="flex items-center gap-3">
                <GripVertical className="h-4.5 w-4.5 text-text-secondary select-none" />
                <span className="text-sm font-semibold text-text-primary">{title}</span>
              </div>

              <div className="flex items-center gap-1.5">
                <IconButton
                  icon={<ArrowUp className="h-4 w-4" />}
                  aria-label={`Move ${title} up`}
                  onClick={() => handleMoveUp(index)}
                  disabled={isFirst}
                  className="disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                />
                <IconButton
                  icon={<ArrowDown className="h-4 w-4" />}
                  aria-label={`Move ${title} down`}
                  onClick={() => handleMoveDown(index)}
                  disabled={isLast}
                  className="disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
