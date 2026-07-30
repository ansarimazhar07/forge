"use client";

import React, { useState } from "react";
import { useResumeStore } from "src/store/resumeStore";
import { TextField } from "../../ui/form/TextField";
import { SelectField } from "../../ui/form/SelectField";
import { PrimaryButton } from "../../ui/Button";
import { Plus, X } from "lucide-react";
import { LanguageEntry } from "src/types/resume";

export const LanguagesEditor: React.FC = () => {
  const currentResume = useResumeStore((state) => state.currentResume);
  const addLanguage = useResumeStore((state) => state.addLanguage);
  const removeLanguage = useResumeStore((state) => state.removeLanguage);

  const [langName, setLangName] = useState("");
  const [proficiency, setProficiency] = useState<LanguageEntry["proficiency"]>("Conversational");

  if (!currentResume) return null;

  const languages = currentResume.languages;

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!langName.trim()) return;
    addLanguage(langName.trim(), proficiency);
    setLangName("");
  };

  const proficiencyOptions: { value: LanguageEntry["proficiency"]; label: string }[] = [
    { value: "Basic", label: "Basic (A1/A2)" },
    { value: "Conversational", label: "Conversational (B1/B2)" },
    { value: "Fluent", label: "Fluent (C1/C2)" },
    { value: "Native", label: "Native / Bilingual" },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-150">
      <form onSubmit={handleAdd} className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end border-b border-border pb-5">
        <div className="sm:col-span-6">
          <TextField
            id="lang-name"
            label="Language"
            value={langName}
            onChange={setLangName}
            placeholder="e.g. Spanish, French, Japanese"
            required
          />
        </div>
        <div className="sm:col-span-4">
          <SelectField
            id="lang-proficiency"
            label="Proficiency"
            value={proficiency}
            options={proficiencyOptions}
            onChange={(val) => setProficiency(val as LanguageEntry["proficiency"])}
          />
        </div>
        <div className="sm:col-span-2">
          <PrimaryButton type="submit" className="w-full flex items-center justify-center gap-1.5 h-[38px]">
            <Plus className="h-4 w-4" /> Add
          </PrimaryButton>
        </div>
      </form>

      <div className="flex flex-wrap gap-3">
        {languages.map((lang) => (
          <div
            key={lang.id}
            className="inline-flex items-center gap-2 bg-surface border border-border px-3 py-1.5 rounded text-xs font-semibold text-text-primary shadow-sm"
          >
            <span>{lang.name}</span>
            <span className="text-text-secondary font-medium">({lang.proficiency})</span>
            <button
              type="button"
              onClick={() => removeLanguage(lang.id)}
              className="p-0.5 rounded-full hover:bg-border transition-colors text-text-secondary cursor-pointer ml-1"
              aria-label={`Remove language ${lang.name}`}
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}

        {languages.length === 0 && (
          <div className="text-center py-6 text-text-secondary text-xs bg-surface border border-dashed border-border rounded-lg w-full">
            No languages added yet.
          </div>
        )}
      </div>
    </div>
  );
};
