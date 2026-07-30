"use client";

import React, { useState } from "react";
import { useResumeStore } from "src/store/resumeStore";
import { TextField } from "../../ui/form/TextField";
import { DateRangePicker } from "../../ui/form/DateRangePicker";
import { PrimaryButton, SecondaryButton, IconButton } from "../../ui/Button";
import { Plus, Trash2, ChevronDown, ChevronUp, Sparkles } from "lucide-react";
import Link from "next/link";

export const ExperienceEditor: React.FC = () => {
  const currentResume = useResumeStore((state) => state.currentResume);
  const addExperience = useResumeStore((state) => state.addExperience);
  const updateExperience = useResumeStore((state) => state.updateExperience);
  const removeExperience = useResumeStore((state) => state.removeExperience);
  
  // Track which entry is expanded
  const [expandedId, setExpandedId] = useState<string | null>(null);

  if (!currentResume) return null;

  const entries = currentResume.experience;

  const handleAddRole = () => {
    addExperience();
    // Expand the new item. Since addExperience updates the store asynchronously,
    // we expand it in a small timeout or let the store handle it.
    // The easiest is: expand the last item in the list after adding.
    setTimeout(() => {
      const updated = useResumeStore.getState().currentResume?.experience;
      if (updated && updated.length > 0) {
        setExpandedId(updated[updated.length - 1].id);
      }
    }, 50);
  };

  const handleBulletChange = (entryId: string, bullets: string[], index: number, value: string) => {
    const updatedBullets = [...bullets];
    updatedBullets[index] = value;
    updateExperience(entryId, { bullets: updatedBullets });
  };

  const handleAddBullet = (entryId: string, bullets: string[]) => {
    updateExperience(entryId, { bullets: [...bullets, ""] });
  };

  const handleRemoveBullet = (entryId: string, bullets: string[], index: number) => {
    const updatedBullets = bullets.filter((_, idx) => idx !== index);
    updateExperience(entryId, { bullets: updatedBullets.length > 0 ? updatedBullets : [""] });
  };

  return (
    <div className="space-y-4 animate-in fade-in duration-150">
      <div className="space-y-3">
        {entries.map((exp, idx) => {
          const isExpanded = expandedId === exp.id;
          const roleTitle = exp.title || exp.company ? `${exp.title || "Untitled Role"} at ${exp.company || "Untitled Company"}` : `Role #${idx + 1}`;

          return (
            <div key={exp.id} className="border border-border rounded-lg bg-surface overflow-hidden transition-all">
              {/* Header Toggler */}
              <button
                type="button"
                onClick={() => setExpandedId(isExpanded ? null : exp.id)}
                className="w-full flex items-center justify-between px-4 py-3 bg-slate-50 dark:bg-slate-800 text-left border-b border-border"
              >
                <span className="text-sm font-semibold text-text-primary truncate">{roleTitle}</span>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-text-secondary hidden sm:inline">
                    {exp.startDate || "Start"} &mdash; {exp.isCurrent ? "Present" : exp.endDate || "End"}
                  </span>
                  {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                </div>
              </button>

              {/* Collapsible Form content */}
              {isExpanded && (
                <div className="p-4 space-y-4 bg-background animate-in slide-in-from-top-2 duration-200">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <TextField
                      id={`company-${exp.id}`}
                      label="Company / Employer"
                      value={exp.company}
                      onChange={(val) => updateExperience(exp.id, { company: val })}
                      placeholder="Acme Corp"
                      required
                    />
                    <TextField
                      id={`title-${exp.id}`}
                      label="Job Title"
                      value={exp.title}
                      onChange={(val) => updateExperience(exp.id, { title: val })}
                      placeholder="Software Engineer"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <TextField
                      id={`location-${exp.id}`}
                      label="Location (City, State)"
                      value={exp.location || ""}
                      onChange={(val) => updateExperience(exp.id, { location: val })}
                      placeholder="Chicago, IL"
                    />
                    <DateRangePicker
                      id={`dates-${exp.id}`}
                      startDate={exp.startDate}
                      endDate={exp.endDate}
                      isCurrent={exp.isCurrent}
                      onStartDateChange={(val) => updateExperience(exp.id, { startDate: val })}
                      onEndDateChange={(val) => updateExperience(exp.id, { endDate: val })}
                      onIsCurrentChange={(val) => updateExperience(exp.id, { isCurrent: val })}
                      showCurrentToggle
                    />
                  </div>

                  {/* Bullet points list */}
                  <div className="space-y-2 border-t border-border pt-4">
                    <label className="text-sm font-semibold text-text-primary">Responsibility & Accomplishments</label>
                    <div className="space-y-2.5">
                      {exp.bullets.map((bullet, bIdx) => (
                        <div key={bIdx} className="flex gap-2 items-start">
                          <textarea
                            value={bullet}
                            onChange={(e) => handleBulletChange(exp.id, exp.bullets, bIdx, e.target.value)}
                            placeholder="Developed and launched X which increased revenue by Y%..."
                            rows={2}
                            className="flex-grow px-3 py-1.5 text-xs rounded border border-border bg-background outline-none focus:border-accent resize-none text-text-primary"
                          />
                          <div className="flex flex-col gap-1.5 justify-center">
                            <IconButton
                              icon={<Trash2 className="h-3.5 w-3.5" />}
                              aria-label="Remove Bullet"
                              onClick={() => handleRemoveBullet(exp.id, exp.bullets, bIdx)}
                              className="text-danger border-danger/25 hover:bg-danger/5"
                            />
                            {/* In-app Optimizer link with AI indicator */}
                            <Link
                              href={`/bullet-optimizer?text=${encodeURIComponent(bullet)}`}
                              className="inline-flex items-center justify-center p-1.5 rounded border border-accent/25 text-accent hover:bg-accent/10 transition-all"
                              title="Optimize with AI Bullet Optimizer"
                            >
                              <Sparkles className="h-3.5 w-3.5" />
                            </Link>
                          </div>
                        </div>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => handleAddBullet(exp.id, exp.bullets)}
                      className="mt-2 text-xs font-semibold text-accent hover:text-accent-hover flex items-center gap-1"
                    >
                      <Plus className="h-3.5 w-3.5" /> Add Accomplishment / Bullet
                    </button>
                  </div>

                  <div className="flex justify-end border-t border-border pt-4 mt-2">
                    <SecondaryButton
                      onClick={() => {
                        if (confirm("Are you sure you want to delete this role?")) {
                          removeExperience(exp.id);
                        }
                      }}
                      className="text-danger border-danger/20 hover:bg-danger/5 flex items-center gap-1.5"
                    >
                      <Trash2 className="h-4 w-4" /> Remove Role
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
          <p className="text-xs font-medium">No experience added yet.</p>
          <PrimaryButton onClick={handleAddRole} className="mt-3 text-xs flex items-center gap-1.5 mx-auto">
            <Plus className="h-4 w-4" /> Add Experience Entry
          </PrimaryButton>
        </div>
      )}

      {entries.length > 0 && (
        <SecondaryButton onClick={handleAddRole} className="w-full flex items-center justify-center gap-1.5">
          <Plus className="h-4 w-4" /> Add Another Experience Entry
        </SecondaryButton>
      )}
    </div>
  );
};
