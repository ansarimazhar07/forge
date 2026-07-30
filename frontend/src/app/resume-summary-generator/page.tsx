"use client";

import React, { useState, useEffect } from "react";
import { storage } from "src/lib/storage";
import { AppShell } from "src/components/layout/AppShell";
import { PageContainer } from "src/components/layout/PageContainer";
import { SectionCard } from "src/components/layout/SectionCard";
import { TextField } from "src/components/ui/form/TextField";
import { PrimaryButton } from "src/components/ui/Button";
import { Sparkles, Copy, Check, RefreshCw, ArrowRight } from "lucide-react";
import { useResumeStore } from "src/store/resumeStore";
import Link from "next/link";
import { aiService } from "src/lib/ai/aiService";
import { AiBadge } from "src/components/ai/AiBadge";

interface SummaryDraft {
  style: string;
  text: string;
}

export default function ResumeSummaryGeneratorPage() {
  const [title, setTitle] = useState("");
  const [years, setYears] = useState("");
  const [skills, setSkills] = useState("");
  const [generating, setGenerating] = useState(false);
  const [drafts, setDrafts] = useState<SummaryDraft[]>([]);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const [appliedIdx, setAppliedIdx] = useState<number | null>(null);
  const [isAiPowered, setIsAiPowered] = useState(false);

  const currentResume = useResumeStore((state) => state.currentResume);
  const updateSummary = useResumeStore((state) => state.updateSummary);

  // Hydrate resume from localStorage if not already loaded
  useEffect(() => {
    if (!currentResume) {
      const activeId = storage.getActiveResumeId();
      if (activeId && storage.getResume(activeId)) {
        useResumeStore.getState().loadResume(activeId);
      } else {
        const index = storage.getResumeIndex();
        if (index.length > 0) {
          useResumeStore.getState().loadResume(index[0].id);
        }
      }
    }
  }, [currentResume]);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    setGenerating(true);
    setDrafts([]);
    setAppliedIdx(null);
    setIsAiPowered(false);

    // Try AI Service first
    const aiRes = await aiService.generateSummary({
      targetRole: title.trim(),
      yearsOfExperience: years.trim(),
      topSkills: skills.trim(),
    });

    if (aiRes.success && aiRes.data?.drafts && aiRes.data.drafts.length > 0) {
      setDrafts(aiRes.data.drafts);
      setIsAiPowered(true);
      setGenerating(false);
      return;
    }

    // Heuristics fallback
    const cleanTitle = title.trim();
    const cleanYears = years.trim() ? `${years.trim()}+ years of` : "proven";
    const cleanSkills = skills.trim()
      ? `specializing in ${skills.trim()}`
      : "with a focus on project efficiency and scalable delivery";

    const classic = `Results-oriented ${cleanTitle} with ${cleanYears} experience ${cleanSkills}. Proven track record of improving operational performance, managing core lifecycles, and collaborating with cross-functional partners to consistently hit targets on time and within scope.`;

    const creative = `Dynamic and innovative ${cleanTitle} driven by creating impactful solutions ${cleanSkills}. Brings ${cleanYears} experience leading high-priority initiatives, solving complex customer-facing friction points, and implementing modern best-practice patterns that scale.`;

    const executive = `Executive-caliber ${cleanTitle} possessing ${cleanYears} comprehensive background ${cleanSkills}. Dedicated to aligning technical capabilities with strategic business goals, optimizing overhead, and empowering teams to exceed performance milestones.`;

    setTimeout(() => {
      setDrafts([
        { style: "Classic / Professional", text: classic },
        { style: "Creative / Action-Driven", text: creative },
        { style: "Executive / Senior", text: executive },
      ]);
      setGenerating(false);
    }, 350);
  };

  const handleCopy = (text: string, idx: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 1500);
  };

  const handleApply = (text: string, idx: number) => {
    if (!currentResume) return;
    updateSummary(text);
    setAppliedIdx(idx);
  };

  return (
    <AppShell>
      <PageContainer>
        <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-200">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-3xl font-bold tracking-tight text-text-primary">
                  Professional Summary Generator
                </h1>
                <AiBadge />
              </div>
              <p className="text-sm text-text-secondary mt-1">
                Generate tailored, professional resume summary statements based on your target role and
                top skills using AI. Copy or apply directly to your active resume.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Form Column */}
            <div className="md:col-span-5 space-y-4">
              <SectionCard title="Summary Details">
                <form onSubmit={handleGenerate} className="space-y-4">
                  <TextField
                    id="sum-title"
                    label="Target Job Title"
                    value={title}
                    onChange={setTitle}
                    placeholder="e.g. Frontend Developer"
                    required
                  />
                  <TextField
                    id="sum-years"
                    label="Years of Experience"
                    value={years}
                    onChange={setYears}
                    placeholder="e.g. 5"
                  />
                  <TextField
                    id="sum-skills"
                    label="Top 2–3 Skills"
                    value={skills}
                    onChange={setSkills}
                    placeholder="e.g. React, TypeScript, Node.js"
                  />
                  <PrimaryButton
                    type="submit"
                    className="w-full flex items-center justify-center gap-1.5 mt-2"
                    loading={generating}
                  >
                    <Sparkles className="h-4 w-4" /> Generate Summaries
                  </PrimaryButton>
                </form>
              </SectionCard>

              {/* Apply to Resume notice */}
              {drafts.length > 0 && (
                <div className="bg-accent/5 border border-accent/20 rounded-lg p-3 space-y-1.5">
                  <p className="text-xs text-text-secondary">
                    {currentResume ? (
                      <>
                        Click <strong className="text-text-primary">Apply to Resume</strong> to
                        instantly update your Summary section.
                      </>
                    ) : (
                      <>Build a resume to enable the &quot;Apply to Resume&quot; button.</>
                    )}
                  </p>
                  {!currentResume && (
                    <Link
                      href="/builder"
                      className="inline-flex items-center gap-1 text-xs font-bold text-accent hover:underline"
                    >
                      Start Builder <ArrowRight className="h-3 w-3" />
                    </Link>
                  )}
                  {appliedIdx !== null && (
                    <p className="text-xs text-success font-semibold">
                      ✓ Summary applied to your resume
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Results Column */}
            <div className="md:col-span-7 space-y-4">
              <SectionCard title="Generated Drafts">
                {generating && (
                  <div className="flex flex-col items-center justify-center py-14 space-y-3 text-center">
                    <RefreshCw className="h-7 w-7 text-accent animate-spin" />
                    <span className="text-xs text-text-secondary">Synthesizing summaries...</span>
                  </div>
                )}

                {!generating && drafts.length === 0 && (
                  <div className="text-center py-14 text-text-secondary text-xs">
                    Fill in the form on the left and click &quot;Generate Summaries&quot; to review
                    suggestions.
                  </div>
                )}

                {!generating && drafts.length > 0 && (
                  <div className="space-y-4">
                    {drafts.map((d, idx) => (
                      <div
                        key={idx}
                        className={`border rounded-lg bg-surface p-4 space-y-3 transition-all ${
                          appliedIdx === idx
                            ? "border-success/40 bg-success/5"
                            : "border-border"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-accent uppercase tracking-wider">
                            {d.style}
                          </span>
                          {appliedIdx === idx && (
                            <span className="text-[9px] bg-success/10 text-success font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                              Applied
                            </span>
                          )}
                        </div>

                        <p className="text-xs text-text-primary leading-relaxed">{d.text}</p>

                        <div className="flex gap-2 pt-1 border-t border-border">
                          <button
                            type="button"
                            onClick={() => handleCopy(d.text, idx)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-border bg-background hover:bg-surface text-text-secondary hover:text-accent cursor-pointer shadow-sm transition-all text-xs font-semibold"
                          >
                            {copiedIdx === idx ? (
                              <>
                                <Check className="h-3.5 w-3.5 text-success" /> Copied
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5" /> Copy
                              </>
                            )}
                          </button>

                          {currentResume && (
                            <button
                              type="button"
                              onClick={() => handleApply(d.text, idx)}
                              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-bold cursor-pointer transition-all ${
                                appliedIdx === idx
                                  ? "bg-success/10 text-success border border-success/30"
                                  : "bg-accent text-white hover:bg-accent-hover shadow"
                              }`}
                            >
                              {appliedIdx === idx ? (
                                <>
                                  <Check className="h-3.5 w-3.5" /> Applied
                                </>
                              ) : (
                                <>
                                  <ArrowRight className="h-3.5 w-3.5" /> Apply to Resume
                                </>
                              )}
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </SectionCard>
            </div>
          </div>
        </div>
      </PageContainer>
    </AppShell>
  );
}
export const dynamic = "force-dynamic";
