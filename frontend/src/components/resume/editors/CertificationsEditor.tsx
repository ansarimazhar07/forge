"use client";

import React, { useState } from "react";
import { useResumeStore } from "src/store/resumeStore";
import { TextField } from "../../ui/form/TextField";
import { PrimaryButton, SecondaryButton } from "../../ui/Button";
import { Plus, Trash2, ChevronDown, ChevronUp } from "lucide-react";

export const CertificationsEditor: React.FC = () => {
  const currentResume = useResumeStore((state) => state.currentResume);
  const addCertification = useResumeStore((state) => state.addCertification);
  const updateCertification = useResumeStore((state) => state.updateCertification);
  const removeCertification = useResumeStore((state) => state.removeCertification);

  const [expandedId, setExpandedId] = useState<string | null>(null);

  if (!currentResume) return null;

  const entries = currentResume.certifications;

  const handleAddCert = () => {
    addCertification();
    setTimeout(() => {
      const updated = useResumeStore.getState().currentResume?.certifications;
      if (updated && updated.length > 0) {
        setExpandedId(updated[updated.length - 1].id);
      }
    }, 50);
  };

  return (
    <div className="space-y-4 animate-in fade-in duration-150">
      <div className="space-y-3">
        {entries.map((cert, idx) => {
          const isExpanded = expandedId === cert.id;
          const labelTitle = cert.name || `Certification #${idx + 1}`;

          return (
            <div key={cert.id} className="border border-border rounded-lg bg-surface overflow-hidden transition-all">
              <button
                type="button"
                onClick={() => setExpandedId(isExpanded ? null : cert.id)}
                className="w-full flex items-center justify-between px-4 py-3 bg-slate-50 dark:bg-slate-800 text-left border-b border-border"
              >
                <span className="text-sm font-semibold text-text-primary truncate">{labelTitle}</span>
                {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </button>

              {isExpanded && (
                <div className="p-4 space-y-4 bg-background animate-in slide-in-from-top-2 duration-200">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <TextField
                      id={`cert-name-${cert.id}`}
                      label="Certification Name"
                      value={cert.name}
                      onChange={(val) => updateCertification(cert.id, { name: val })}
                      placeholder="AWS Certified Solutions Architect"
                      required
                    />
                    <TextField
                      id={`cert-issuer-${cert.id}`}
                      label="Issuer"
                      value={cert.issuer}
                      onChange={(val) => updateCertification(cert.id, { issuer: val })}
                      placeholder="Amazon Web Services"
                      required
                    />
                  </div>

                  <TextField
                    id={`cert-date-${cert.id}`}
                    label="Date Earned (Optional)"
                    type="month"
                    value={cert.dateEarned || ""}
                    onChange={(val) => updateCertification(cert.id, { dateEarned: val })}
                    placeholder="YYYY-MM"
                  />

                  <div className="flex justify-end border-t border-border pt-4 mt-2">
                    <SecondaryButton
                      onClick={() => {
                        if (confirm("Are you sure you want to delete this certification?")) {
                          removeCertification(cert.id);
                        }
                      }}
                      className="text-danger border-danger/20 hover:bg-danger/5 flex items-center gap-1.5"
                    >
                      <Trash2 className="h-4 w-4" /> Remove Certification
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
          <p className="text-xs font-medium">No certifications added yet.</p>
          <PrimaryButton onClick={handleAddCert} className="mt-3 text-xs flex items-center gap-1.5 mx-auto">
            <Plus className="h-4 w-4" /> Add Certification
          </PrimaryButton>
        </div>
      )}

      {entries.length > 0 && (
        <SecondaryButton onClick={handleAddCert} className="w-full flex items-center justify-center gap-1.5">
          <Plus className="h-4 w-4" /> Add Another Certification
        </SecondaryButton>
      )}
    </div>
  );
};
