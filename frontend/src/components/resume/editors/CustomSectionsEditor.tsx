"use client";

import React, { useState } from "react";
import { useResumeStore } from "src/store/resumeStore";
import { TextField } from "../../ui/form/TextField";
import { TextArea } from "../../ui/form/TextArea";
import { PrimaryButton, SecondaryButton } from "../../ui/Button";
import { Plus, Trash2, ChevronDown, ChevronUp } from "lucide-react";

export const CustomSectionsEditor: React.FC = () => {
  const currentResume = useResumeStore((state) => state.currentResume);
  const addCustomSection = useResumeStore((state) => state.addCustomSection);
  const updateCustomSection = useResumeStore((state) => state.updateCustomSection);
  const removeCustomSection = useResumeStore((state) => state.removeCustomSection);

  const [newTitle, setNewTitle] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  if (!currentResume) return null;

  const sections = currentResume.customSections;

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    addCustomSection(newTitle.trim());
    setNewTitle("");
    
    setTimeout(() => {
      const updated = useResumeStore.getState().currentResume?.customSections;
      if (updated && updated.length > 0) {
        setExpandedId(updated[updated.length - 1].id);
      }
    }, 50);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-150">
      {/* Create custom section */}
      <form onSubmit={handleAdd} className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end border-b border-border pb-5">
        <div className="sm:col-span-9">
          <TextField
            id="custom-section-title-new"
            label="Create Custom Section"
            value={newTitle}
            onChange={setNewTitle}
            placeholder="e.g. Volunteer Experience, Publications"
            required
          />
        </div>
        <div className="sm:col-span-3">
          <PrimaryButton type="submit" className="w-full flex items-center justify-center gap-1.5 h-[38px]">
            <Plus className="h-4 w-4" /> Create
          </PrimaryButton>
        </div>
      </form>

      {/* Accordion list */}
      <div className="space-y-3">
        {sections.map((sec) => {
          const isExpanded = expandedId === sec.id;

          return (
            <div key={sec.id} className="border border-border rounded-lg bg-surface overflow-hidden transition-all">
              <button
                type="button"
                onClick={() => setExpandedId(isExpanded ? null : sec.id)}
                className="w-full flex items-center justify-between px-4 py-3 bg-slate-50 dark:bg-slate-800 text-left border-b border-border"
              >
                <span className="text-sm font-semibold text-text-primary truncate">{sec.title}</span>
                {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </button>

              {isExpanded && (
                <div className="p-4 space-y-4 bg-background animate-in slide-in-from-top-2 duration-200">
                  <TextField
                    id={`custom-title-${sec.id}`}
                    label="Section Title"
                    value={sec.title}
                    onChange={(val) => updateCustomSection(sec.id, { title: val })}
                    placeholder="e.g. Publications"
                    required
                  />

                  <TextArea
                    id={`custom-content-${sec.id}`}
                    label="Content"
                    value={sec.content}
                    onChange={(val) => updateCustomSection(sec.id, { content: val })}
                    placeholder="Write anything in this custom section..."
                    maxLength={2000}
                    showCharCount
                    rows={6}
                  />

                  <div className="flex justify-end border-t border-border pt-4 mt-2">
                    <SecondaryButton
                      onClick={() => {
                        if (confirm(`Are you sure you want to delete the "${sec.title}" section?`)) {
                          removeCustomSection(sec.id);
                        }
                      }}
                      className="text-danger border-danger/20 hover:bg-danger/5 flex items-center gap-1.5"
                    >
                      <Trash2 className="h-4 w-4" /> Delete Section
                    </SecondaryButton>
                  </div>
                </div>
              )}
            </div>
          );
        })}

        {sections.length === 0 && (
          <div className="text-center py-6 text-text-secondary text-xs bg-surface border border-dashed border-border rounded-lg w-full">
            No custom sections created yet. Use the form above to create one.
          </div>
        )}
      </div>
    </div>
  );
};
