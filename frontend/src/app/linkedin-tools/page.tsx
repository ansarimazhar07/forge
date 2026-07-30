"use client";

import React, { useState, useEffect } from "react";
import { useResumeStore } from "src/store/resumeStore";
import { storage } from "src/lib/storage";
import { AppShell } from "src/components/layout/AppShell";
import { PageContainer } from "src/components/layout/PageContainer";
import { SectionCard } from "src/components/layout/SectionCard";
import { PrimaryButton } from "src/components/ui/Button";
import { CheckCircle2, Lock, Copy, Check, Sparkles, RefreshCw } from "lucide-react";
import { useRouter } from "next/navigation";
import { aiService } from "src/lib/ai/aiService";
import { AiBadge } from "src/components/ai/AiBadge";

export default function LinkedInToolsPage() {
  const currentResume = useResumeStore((state) => state.currentResume);
  const createNewResume = useResumeStore((state) => state.createNewResume);
  const router = useRouter();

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

  const [copiedText, setCopiedText] = useState<string | null>(null);
  const [generating, setGenerating] = useState(false);
  const [aiData, setAiData] = useState<{
    headlines: string[];
    aboutSection: string;
    connectionNote: string;
  } | null>(null);

  const handleStartResume = () => {
    createNewResume();
    router.push("/builder");
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(text);
    setTimeout(() => setCopiedText(null), 1500);
  };

  // Generate default headline fallback
  const getHeadlineRecommendation = () => {
    if (!currentResume) return "";
    const info = currentResume.personalInfo;
    const headline = info.headline || "Professional";
    const topSkills = currentResume.skills.slice(0, 3).map((s) => s.name).join(" | ");
    return `${headline} | Specializing in ${topSkills} | Helping organizations solve core challenges with scalable systems`;
  };

  const defaultHeadline = getHeadlineRecommendation();

  const handleGenerateAi = async () => {
    if (!currentResume) return;
    setGenerating(true);

    const info = currentResume.personalInfo;
    const topSkillsArray = currentResume.skills.map((s) => s.name);
    const latestExp = currentResume.experience[0];

    const res = await aiService.generateLinkedin({
      fullName: info.fullName || "Candidate",
      headline: info.headline || "Professional",
      topSkills: topSkillsArray,
      recentRole: latestExp ? `${latestExp.title} at ${latestExp.company}` : undefined,
    });

    if (res.success && res.data) {
      setAiData(res.data);
    }
    setGenerating(false);
  };

  const checklistItems = [
    {
      title: "Profile Photo & Background Banner",
      desc: "Use a high-quality headshot under good lighting, and set a background banner representing your career domain (e.g. coding patterns, project wireframes, neat graphics).",
    },
    {
      title: "LinkedIn Headline Formula",
      desc: "Don't just list your job title. Use: 'Role | Top Skills | Value Statement'. (See recommended preview below).",
    },
    {
      title: "The About Summary",
      desc: "Write in the first person ('I'). Share your professional passion, list your top skills, and include a call to action (e.g., 'Open to networking at email@example.com').",
    },
    {
      title: "Rich Work History",
      desc: "Map your resume accomplishments to your LinkedIn experience roles. Keep descriptions concise, focusing on metrics and business outcome values.",
    },
    {
      title: "Skills & Endorsements",
      desc: "List at least 15 relevant skills. Pin your top 3 skills to match the core job postings you are applying to.",
    },
  ];

  return (
    <AppShell>
      <PageContainer>
        <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-200">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-3xl font-bold tracking-tight text-text-primary">
                  LinkedIn Profile Optimizer
                </h1>
                <AiBadge />
              </div>
              <p className="text-sm text-text-secondary mt-1">
                Optimize your LinkedIn profile structure and generate AI headlines, about section, and connection notes.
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
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              {/* Left Column: Checklist & AI Output */}
              <div className="md:col-span-7 space-y-4">
                <SectionCard title="Optimization Checklist" description="Follow these steps to maximize profile search visibility">
                  <div className="space-y-4 pt-2">
                    {checklistItems.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                        <div>
                          <h4 className="text-sm font-bold text-text-primary">{item.title}</h4>
                          <p className="text-xs text-text-secondary mt-0.5 leading-relaxed">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </SectionCard>

                {aiData?.aboutSection && (
                  <SectionCard title="AI About Summary" description="Ready to paste into your LinkedIn profile">
                    <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded border border-border space-y-3 relative">
                      <p className="text-xs text-text-primary leading-relaxed whitespace-pre-line select-all">
                        {aiData.aboutSection}
                      </p>
                      <div className="flex justify-end pt-1">
                        <button
                          onClick={() => handleCopy(aiData.aboutSection)}
                          className="p-1.5 rounded border border-border bg-background hover:bg-surface text-text-secondary hover:text-accent cursor-pointer shadow-sm text-xs font-bold flex items-center gap-1.5"
                        >
                          {copiedText === aiData.aboutSection ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-success" /> Copied
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" /> Copy About Section
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </SectionCard>
                )}

                {aiData?.connectionNote && (
                  <SectionCard title="AI Connection Note" description="250-character recruiter/peer outreach message">
                    <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded border border-border space-y-3 relative">
                      <p className="text-xs text-text-primary leading-relaxed font-medium select-all">
                        {aiData.connectionNote}
                      </p>
                      <div className="flex justify-end pt-1">
                        <button
                          onClick={() => handleCopy(aiData.connectionNote)}
                          className="p-1.5 rounded border border-border bg-background hover:bg-surface text-text-secondary hover:text-accent cursor-pointer shadow-sm text-xs font-bold flex items-center gap-1.5"
                        >
                          {copiedText === aiData.connectionNote ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-success" /> Copied
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" /> Copy Note
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </SectionCard>
                )}
              </div>

              {/* Right Column: AI Generators & Recommendations */}
              <div className="md:col-span-5 space-y-4">
                <SectionCard
                  title="Headline Generator"
                  description="Optimized headlines for recruiter search algorithm"
                >
                  <div className="space-y-4">
                    <PrimaryButton
                      onClick={handleGenerateAi}
                      loading={generating}
                      className="w-full justify-center"
                    >
                      <Sparkles className="h-4 w-4 mr-2" /> Generate AI Profile Content
                    </PrimaryButton>

                    <div className="space-y-3 pt-2">
                      <h4 className="text-xs font-bold text-text-primary uppercase tracking-wider">
                        Recommended Headlines
                      </h4>

                      {(aiData?.headlines || [defaultHeadline]).map((hl, idx) => (
                        <div
                          key={idx}
                          className="p-3 bg-slate-50 dark:bg-slate-800 rounded border border-border space-y-2 relative group"
                        >
                          <p className="text-xs text-text-primary font-semibold leading-relaxed pr-8 select-all">
                            {hl}
                          </p>
                          <div className="flex justify-end">
                            <button
                              onClick={() => handleCopy(hl)}
                              className="p-1 rounded border border-border bg-background hover:bg-surface text-text-secondary hover:text-accent cursor-pointer shadow-sm text-[11px] font-semibold flex items-center gap-1"
                            >
                              {copiedText === hl ? (
                                <Check className="h-3 w-3 text-success" />
                              ) : (
                                <Copy className="h-3 w-3" />
                              )}
                              <span>Copy</span>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </SectionCard>

                <div className="bg-surface border border-border p-4 rounded-lg flex items-start gap-3">
                  <Lock className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                  <div className="text-xs text-text-secondary">
                    <strong className="text-text-primary block mb-0.5">Privacy Assured</strong>
                    Your resume details are sanitized and processed safely without recording profile data.
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </PageContainer>
    </AppShell>
  );
}
export const dynamic = "force-dynamic";

