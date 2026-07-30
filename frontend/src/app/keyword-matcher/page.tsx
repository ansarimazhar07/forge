"use client";

import React, { useState, useEffect } from "react";
import { useResumeStore } from "src/store/resumeStore";
import { useAtsStore } from "src/store/atsStore";
import { storage } from "src/lib/storage";
import { AppShell } from "src/components/layout/AppShell";
import { PageContainer } from "src/components/layout/PageContainer";
import { SectionCard } from "src/components/layout/SectionCard";
import { TextArea } from "src/components/ui/form/TextArea";
import { ATSScoreGauge } from "src/components/ui/ATSScoreGauge";
import { PrimaryButton } from "src/components/ui/Button";
import { Check, X, ArrowRight, Sparkles, RefreshCw } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { aiService } from "src/lib/ai/aiService";
import { AiBadge } from "src/components/ai/AiBadge";

export default function KeywordMatcherPage() {
  const currentResume = useResumeStore((state) => state.currentResume);
  const loadResume = useResumeStore((state) => state.loadResume);
  const createNewResume = useResumeStore((state) => state.createNewResume);
  const { jobDescription, keywords, atsScore, suggestions, setJobDescription, recomputeAts } = useAtsStore();
  const router = useRouter();

  const [aiAnalyzing, setAiAnalyzing] = useState(false);
  const [aiResult, setAiResult] = useState<{
    atsScore?: number;
    missingKeywords?: string[];
    matchedKeywords?: string[];
    suggestions?: Array<{ type: string; title: string; detail: string }>;
  } | null>(null);

  // Hydrate resume from localStorage if not already loaded
  useEffect(() => {
    if (!currentResume) {
      const activeId = storage.getActiveResumeId();
      if (activeId && storage.getResume(activeId)) {
        loadResume(activeId);
      } else {
        const index = storage.getResumeIndex();
        if (index.length > 0) {
          loadResume(index[0].id);
        }
      }
    }
  }, [currentResume, loadResume]);

  // Re-run matching if the resume changes
  useEffect(() => {
    recomputeAts(currentResume);
  }, [currentResume, recomputeAts]);

  const handleStartResume = () => {
    createNewResume();
    router.push("/builder");
  };

  const handleJdChange = (val: string) => {
    setJobDescription(val, currentResume);
    setAiResult(null);
  };

  const handleAiAnalyze = async () => {
    if (!currentResume || !jobDescription.trim()) return;
    setAiAnalyzing(true);

    const resumeText = JSON.stringify({
      info: currentResume.personalInfo,
      experience: currentResume.experience,
      skills: currentResume.skills,
      projects: currentResume.projects,
      summary: currentResume.summary,
    });

    const aiRes = await aiService.matchKeywords({
      resumeText,
      jobDescription,
    });

    if (aiRes.success && aiRes.data) {
      setAiResult(aiRes.data);
    }
    setAiAnalyzing(false);
  };

  return (
    <AppShell>
      <PageContainer>
        <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-200">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-3xl font-bold tracking-tight text-text-primary">
                  Resume Keyword Matcher
                </h1>
                <AiBadge />
              </div>
              <p className="text-sm text-text-secondary mt-1">
                Paste the target job description to analyze how well your resume matches its key skills and requirements.
              </p>
            </div>
          </div>

          {!currentResume ? (
            <SectionCard className="text-center py-10">
              <p className="text-sm text-text-secondary">
                You haven&apos;t created a resume in this browser yet. Build one for free first!
              </p>
              <button
                onClick={handleStartResume}
                className="mt-4 inline-flex items-center justify-center rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-accent-hover transition-colors"
              >
                Create Resume Now
              </button>
            </SectionCard>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Left Column - Input JD */}
              <div className="md:col-span-2 space-y-4">
                <SectionCard title="Job Description" description="Paste the full job posting text below">
                  <TextArea
                    id="job-desc-input"
                    label=""
                    value={jobDescription}
                    onChange={handleJdChange}
                    placeholder="Paste skills, requirements, and responsibilities here..."
                    rows={10}
                  />
                  {jobDescription.trim() && (
                    <div className="mt-3 flex justify-end">
                      <PrimaryButton onClick={handleAiAnalyze} loading={aiAnalyzing}>
                        <Sparkles className="h-4 w-4 mr-1.5" /> AI Keyword Analysis
                      </PrimaryButton>
                    </div>
                  )}
                </SectionCard>

                {jobDescription.trim() && (
                  <SectionCard title="Keyword Checklist" description="Extracted key phrases from job posting">
                    <div className="flex flex-wrap gap-2 pt-2">
                      {keywords.map((kw) => (
                        <div
                          key={kw.keyword}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border shadow-sm transition-all duration-150 ${
                            kw.matched
                              ? "bg-success/5 border-success/20 text-success"
                              : "bg-danger/5 border-danger/20 text-danger"
                          }`}
                        >
                          {kw.matched ? <Check className="h-3.5 w-3.5" /> : <X className="h-3.5 w-3.5" />}
                          <span>{kw.keyword}</span>
                          <span className="text-[10px] opacity-75 font-normal">({kw.count} matches)</span>
                        </div>
                      ))}
                    </div>
                  </SectionCard>
                )}
              </div>

              {/* Right Column - Results */}
              <div className="md:col-span-1 space-y-4">
                <SectionCard title="Match Rate" className="flex flex-col items-center justify-center text-center py-6">
                  <ATSScoreGauge score={atsScore} size={130} strokeWidth={10} className="mb-4" />
                  <p className="text-xs text-text-secondary">
                    Percentage of extracted keywords found in your resume.
                  </p>
                </SectionCard>

                {jobDescription.trim() && (
                  <SectionCard title="AI Checklist">
                    <ul className="space-y-3">
                      {suggestions.map((s, idx) => (
                        <li key={idx} className="text-xs text-text-primary leading-relaxed bg-slate-50 dark:bg-slate-800 p-2.5 rounded border border-border">
                          {s}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-4 border-t border-border pt-4 text-center">
                      <Link
                        href="/builder"
                        className="inline-flex items-center gap-1 text-xs font-bold text-accent hover:text-accent-hover hover:underline"
                      >
                        Edit in Builder <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </SectionCard>
                )}
              </div>
            </div>
          )}
        </div>
      </PageContainer>
    </AppShell>
  );
}
