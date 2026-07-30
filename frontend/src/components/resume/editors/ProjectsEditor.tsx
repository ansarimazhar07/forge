"use client";

import React, { useState } from "react";
import { useResumeStore } from "src/store/resumeStore";
import { TextField } from "../../ui/form/TextField";
import { TextArea } from "../../ui/form/TextArea";
import { PrimaryButton, SecondaryButton, IconButton } from "../../ui/Button";
import { Plus, Trash2, ChevronDown, ChevronUp, Sparkles } from "lucide-react";
import Link from "next/link";

export const ProjectsEditor: React.FC = () => {
  const currentResume = useResumeStore((state) => state.currentResume);
  const addProject = useResumeStore((state) => state.addProject);
  const updateProject = useResumeStore((state) => state.updateProject);
  const removeProject = useResumeStore((state) => state.removeProject);

  const [expandedId, setExpandedId] = useState<string | null>(null);

  if (!currentResume) return null;

  const entries = currentResume.projects;

  const handleAddProject = () => {
    addProject();
    setTimeout(() => {
      const updated = useResumeStore.getState().currentResume?.projects;
      if (updated && updated.length > 0) {
        setExpandedId(updated[updated.length - 1].id);
      }
    }, 50);
  };

  const handleBulletChange = (entryId: string, bullets: string[], index: number, value: string) => {
    const updatedBullets = [...bullets];
    updatedBullets[index] = value;
    updateProject(entryId, { bullets: updatedBullets });
  };

  const handleAddBullet = (entryId: string, bullets: string[]) => {
    updateProject(entryId, { bullets: [...bullets, ""] });
  };

  const handleRemoveBullet = (entryId: string, bullets: string[], index: number) => {
    const updatedBullets = bullets.filter((_, idx) => idx !== index);
    updateProject(entryId, { bullets: updatedBullets.length > 0 ? updatedBullets : [""] });
  };

  return (
    <div className="space-y-4 animate-in fade-in duration-150">
      <div className="space-y-3">
        {entries.map((proj, idx) => {
          const isExpanded = expandedId === proj.id;
          const labelTitle = proj.name || `Project #${idx + 1}`;

          return (
            <div key={proj.id} className="border border-border rounded-lg bg-surface overflow-hidden transition-all">
              <button
                type="button"
                onClick={() => setExpandedId(isExpanded ? null : proj.id)}
                className="w-full flex items-center justify-between px-4 py-3 bg-slate-50 dark:bg-slate-800 text-left border-b border-border"
              >
                <span className="text-sm font-semibold text-text-primary truncate">{labelTitle}</span>
                {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </button>

              {isExpanded && (
                <div className="p-4 space-y-4 bg-background animate-in slide-in-from-top-2 duration-200">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <TextField
                      id={`project-name-${proj.id}`}
                      label="Project Name"
                      value={proj.name}
                      onChange={(val) => updateProject(proj.id, { name: val })}
                      placeholder="ResumeForge"
                      required
                    />
                    <TextField
                      id={`project-url-${proj.id}`}
                      label="Project URL / Link"
                      type="url"
                      value={proj.url || ""}
                      onChange={(val) => updateProject(proj.id, { url: val })}
                      placeholder="https://github.com/username/project"
                    />
                  </div>

                  <TextArea
                    id={`project-desc-${proj.id}`}
                    label="Description"
                    value={proj.description}
                    onChange={(val) => updateProject(proj.id, { description: val })}
                    placeholder="Briefly describe what this project is and its main technologies..."
                    maxLength={500}
                    showCharCount
                    rows={3}
                  />

                  {/* Bullet points list */}
                  <div className="space-y-2 border-t border-border pt-4">
                    <label className="text-sm font-semibold text-text-primary">Key Contributions / Highlights</label>
                    <div className="space-y-2.5">
                      {proj.bullets.map((bullet, bIdx) => (
                        <div key={bIdx} className="flex gap-2 items-start">
                          <textarea
                            value={bullet}
                            onChange={(e) => handleBulletChange(proj.id, proj.bullets, bIdx, e.target.value)}
                            placeholder="Implemented client-side image processing which saved $500/month..."
                            rows={2}
                            className="flex-grow px-3 py-1.5 text-xs rounded border border-border bg-background outline-none focus:border-accent resize-none text-text-primary"
                          />
                          <div className="flex flex-col gap-1.5 justify-center">
                            <IconButton
                              icon={<Trash2 className="h-3.5 w-3.5" />}
                              aria-label="Remove Bullet"
                              onClick={() => handleRemoveBullet(proj.id, proj.bullets, bIdx)}
                              className="text-danger border-danger/25 hover:bg-danger/5"
                            />
                            <Link
                              href={`/bullet-optimizer?text=${encodeURIComponent(bullet)}`}
                              className="inline-flex items-center justify-center p-1.5 rounded border border-accent/25 text-accent hover:bg-accent/5 transition-all"
                              title="Optimize Bullet Point"
                            >
                              <Sparkles className="h-3.5 w-3.5" />
                            </Link>
                          </div>
                        </div>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => handleAddBullet(proj.id, proj.bullets)}
                      className="mt-2 text-xs font-semibold text-accent hover:text-accent-hover flex items-center gap-1"
                    >
                      <Plus className="h-3.5 w-3.5" /> Add Project Bullet
                    </button>
                  </div>

                  <div className="flex justify-end border-t border-border pt-4 mt-2">
                    <SecondaryButton
                      onClick={() => {
                        if (confirm("Are you sure you want to delete this project?")) {
                          removeProject(proj.id);
                        }
                      }}
                      className="text-danger border-danger/20 hover:bg-danger/5 flex items-center gap-1.5"
                    >
                      <Trash2 className="h-4 w-4" /> Remove Project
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
          <p className="text-xs font-medium">No projects added yet.</p>
          <PrimaryButton onClick={handleAddProject} className="mt-3 text-xs flex items-center gap-1.5 mx-auto">
            <Plus className="h-4 w-4" /> Add Project
          </PrimaryButton>
        </div>
      )}

      {entries.length > 0 && (
        <SecondaryButton onClick={handleAddProject} className="w-full flex items-center justify-center gap-1.5">
          <Plus className="h-4 w-4" /> Add Another Project
        </SecondaryButton>
      )}
    </div>
  );
};
