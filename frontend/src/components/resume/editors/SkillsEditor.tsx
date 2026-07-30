"use client";

import React, { useState } from "react";
import { useResumeStore } from "src/store/resumeStore";
import { TextField } from "../../ui/form/TextField";
import { PrimaryButton } from "../../ui/Button";
import { Plus, X } from "lucide-react";

export const SkillsEditor: React.FC = () => {
  const currentResume = useResumeStore((state) => state.currentResume);
  const addSkill = useResumeStore((state) => state.addSkill);
  const removeSkill = useResumeStore((state) => state.removeSkill);

  const [skillName, setSkillName] = useState("");
  const [category, setCategory] = useState("");

  if (!currentResume) return null;

  const skills = currentResume.skills;

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!skillName.trim()) return;
    addSkill(skillName.trim(), category.trim() || undefined);
    setSkillName("");
  };

  // Group skills by category for nice layout
  const categories: { [key: string]: typeof skills } = {};
  const uncategorized: typeof skills = [];

  skills.forEach((sk) => {
    if (sk.category) {
      if (!categories[sk.category]) categories[sk.category] = [];
      categories[sk.category].push(sk);
    } else {
      uncategorized.push(sk);
    }
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-150">
      {/* Add Skill Form */}
      <form onSubmit={handleAdd} className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end border-b border-border pb-5">
        <div className="sm:col-span-6">
          <TextField
            id="new-skill-name"
            label="Skill Name"
            value={skillName}
            onChange={setSkillName}
            placeholder="e.g. React, Project Management, SEO"
            required
          />
        </div>
        <div className="sm:col-span-4">
          <TextField
            id="new-skill-category"
            label="Category (Optional)"
            value={category}
            onChange={setCategory}
            placeholder="e.g. Frontend, Soft Skills"
          />
        </div>
        <div className="sm:col-span-2">
          <PrimaryButton type="submit" className="w-full flex items-center justify-center gap-1.5 h-[38px]">
            <Plus className="h-4 w-4" /> Add
          </PrimaryButton>
        </div>
      </form>

      {/* Added Skills List */}
      <div className="space-y-4">
        {Object.entries(categories).map(([cat, list]) => (
          <div key={cat} className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-text-secondary">{cat}</h4>
            <div className="flex flex-wrap gap-2">
              {list.map((sk) => (
                <div
                  key={sk.id}
                  className="inline-flex items-center gap-1.5 bg-accent/5 border border-accent/20 text-accent text-xs font-semibold px-2.5 py-1 rounded-full"
                >
                  <span>{sk.name}</span>
                  <button
                    type="button"
                    onClick={() => removeSkill(sk.id)}
                    className="p-0.5 rounded-full hover:bg-accent/10 transition-colors text-accent cursor-pointer"
                    aria-label={`Remove skill ${sk.name}`}
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}

        {uncategorized.length > 0 && (
          <div className="space-y-2">
            {Object.keys(categories).length > 0 && (
              <h4 className="text-xs font-bold uppercase tracking-wider text-text-secondary">Other Skills</h4>
            )}
            <div className="flex flex-wrap gap-2">
              {uncategorized.map((sk) => (
                <div
                  key={sk.id}
                  className="inline-flex items-center gap-1.5 bg-surface border border-border text-text-primary text-xs font-semibold px-2.5 py-1 rounded-full"
                >
                  <span>{sk.name}</span>
                  <button
                    type="button"
                    onClick={() => removeSkill(sk.id)}
                    className="p-0.5 rounded-full hover:bg-border transition-colors text-text-secondary cursor-pointer"
                    aria-label={`Remove skill ${sk.name}`}
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {skills.length === 0 && (
          <div className="text-center py-6 text-text-secondary text-xs bg-surface border border-dashed border-border rounded-lg">
            No skills added yet. Use the form above to add skills.
          </div>
        )}
      </div>
    </div>
  );
};
