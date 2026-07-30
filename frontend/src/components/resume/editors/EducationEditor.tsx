"use client";

import React, { useState } from "react";
import { useResumeStore } from "src/store/resumeStore";
import { TextField } from "../../ui/form/TextField";
import { DateRangePicker } from "../../ui/form/DateRangePicker";
import { PrimaryButton, SecondaryButton } from "../../ui/Button";
import { Plus, Trash2, ChevronDown, ChevronUp } from "lucide-react";

export const EducationEditor: React.FC = () => {
  const currentResume = useResumeStore((state) => state.currentResume);
  const addEducation = useResumeStore((state) => state.addEducation);
  const updateEducation = useResumeStore((state) => state.updateEducation);
  const removeEducation = useResumeStore((state) => state.removeEducation);

  const [expandedId, setExpandedId] = useState<string | null>(null);

  if (!currentResume) return null;

  const entries = currentResume.education;

  const handleAddEducation = () => {
    addEducation();
    setTimeout(() => {
      const updated = useResumeStore.getState().currentResume?.education;
      if (updated && updated.length > 0) {
        setExpandedId(updated[updated.length - 1].id);
      }
    }, 50);
  };

  return (
    <div className="space-y-4 animate-in fade-in duration-150">
      <div className="space-y-3">
        {entries.map((edu, idx) => {
          const isExpanded = expandedId === edu.id;
          const labelTitle = edu.degree || edu.institution ? `${edu.degree || "Degree"} at ${edu.institution || "Institution"}` : `Education #${idx + 1}`;

          return (
            <div key={edu.id} className="border border-border rounded-lg bg-surface overflow-hidden transition-all">
              <button
                type="button"
                onClick={() => setExpandedId(isExpanded ? null : edu.id)}
                className="w-full flex items-center justify-between px-4 py-3 bg-slate-50 dark:bg-slate-800 text-left border-b border-border"
              >
                <span className="text-sm font-semibold text-text-primary truncate">{labelTitle}</span>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-text-secondary hidden sm:inline">
                    {edu.startDate || "Start"} &mdash; {edu.endDate || "End"}
                  </span>
                  {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                </div>
              </button>

              {isExpanded && (
                <div className="p-4 space-y-4 bg-background animate-in slide-in-from-top-2 duration-200">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <TextField
                      id={`institution-${edu.id}`}
                      label="School / Institution"
                      value={edu.institution}
                      onChange={(val) => updateEducation(edu.id, { institution: val })}
                      placeholder="University of Michigan"
                      required
                    />
                    <TextField
                      id={`degree-${edu.id}`}
                      label="Degree / Diploma"
                      value={edu.degree}
                      onChange={(val) => updateEducation(edu.id, { degree: val })}
                      placeholder="Bachelor of Science"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <TextField
                      id={`field-${edu.id}`}
                      label="Field of Study"
                      value={edu.fieldOfStudy || ""}
                      onChange={(val) => updateEducation(edu.id, { fieldOfStudy: val })}
                      placeholder="Computer Science"
                    />
                    <TextField
                      id={`gpa-${edu.id}`}
                      label="GPA (Optional)"
                      value={edu.gpa || ""}
                      onChange={(val) => updateEducation(edu.id, { gpa: val })}
                      placeholder="3.8 / 4.0"
                    />
                  </div>

                  <DateRangePicker
                    id={`edu-dates-${edu.id}`}
                    startDate={edu.startDate || ""}
                    endDate={edu.endDate || ""}
                    onStartDateChange={(val) => updateEducation(edu.id, { startDate: val })}
                    onEndDateChange={(val) => updateEducation(edu.id, { endDate: val })}
                  />

                  <div className="flex justify-end border-t border-border pt-4 mt-2">
                    <SecondaryButton
                      onClick={() => {
                        if (confirm("Are you sure you want to delete this education entry?")) {
                          removeEducation(edu.id);
                        }
                      }}
                      className="text-danger border-danger/20 hover:bg-danger/5 flex items-center gap-1.5"
                    >
                      <Trash2 className="h-4 w-4" /> Remove Education
                    </SecondaryButton>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {entries.length === 0 && (
        <div className="text-center p-6 border border-dashed border-border rounded-lg bg-surface text-text-secondary">
          <p className="text-xs font-medium">No education added yet.</p>
          <PrimaryButton onClick={handleAddEducation} className="mt-3 text-xs flex items-center gap-1.5 mx-auto">
            <Plus className="h-4 w-4" /> Add Education
          </PrimaryButton>
        </div>
      )}

      {entries.length > 0 && (
        <SecondaryButton onClick={handleAddEducation} className="w-full flex items-center justify-center gap-1.5">
          <Plus className="h-4 w-4" /> Add Another Education Entry
        </SecondaryButton>
      )}
    </div>
  );
};
