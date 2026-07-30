"use client";

import React, { useEffect, useState } from "react";
import { useResumeStore } from "src/store/resumeStore";
import { useCoverLetterStore } from "src/store/coverLetterStore";
import { storage } from "src/lib/storage";
import { AppShell } from "src/components/layout/AppShell";
import { PageContainer } from "src/components/layout/PageContainer";
import { SectionCard } from "src/components/layout/SectionCard";
import { TextField } from "src/components/ui/form/TextField";
import { TextArea } from "src/components/ui/form/TextArea";
import { PrimaryButton, SecondaryButton } from "src/components/ui/Button";
import { Download, Sparkles, RefreshCw, FileText, Copy, Check } from "lucide-react";
import { useRouter } from "next/navigation";
import { aiService } from "src/lib/ai/aiService";
import { AiBadge } from "src/components/ai/AiBadge";

export default function CoverLetterBuilderPage() {
  const currentResume = useResumeStore((state) => state.currentResume);
  const createNewResume = useResumeStore((state) => state.createNewResume);
  const { coverLetterText, loadCoverLetter, updateCoverLetter } = useCoverLetterStore();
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

  const [company, setCompany] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [hiringManager, setHiringManager] = useState("Hiring Manager");
  const [jobDescription, setJobDescription] = useState("");
  const [generating, setGenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isAiGenerated, setIsAiGenerated] = useState(false);

  // Sync letter store on mount
  useEffect(() => {
    if (currentResume) {
      loadCoverLetter(currentResume.id);
    }
  }, [currentResume, loadCoverLetter]);

  const handleStartResume = () => {
    createNewResume();
    router.push("/builder");
  };

  const handleGenerate = async () => {
    if (!currentResume) return;
    setGenerating(true);
    setIsAiGenerated(false);

    const info = currentResume.personalInfo;
    const name = info.fullName || "[Your Name]";
    const email = info.email || "[Your Email]";
    const phone = info.phone || "[Your Phone]";
    const location = info.location || "[Your Location]";
    const linkedIn = info.linkedInUrl ? `\nLinkedIn: ${info.linkedInUrl}` : "";
    const date = new Date().toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
    const targetComp = company || "[Company Name]";
    const targetRole = jobTitle || info.headline || "[Job Title]";
    const topSkillsArray = currentResume.skills.map((s) => s.name);
    const topSkills = topSkillsArray.slice(0, 3).join(", ") || "core professional competencies";

    const latestExp = currentResume.experience[0];

    // Try AI service call first
    const aiRes = await aiService.generateCoverLetter({
      fullName: name,
      email,
      phone,
      location,
      linkedInUrl: info.linkedInUrl,
      targetCompany: targetComp,
      targetRole,
      hiringManager,
      topSkills: topSkillsArray,
      latestRole: latestExp
        ? { title: latestExp.title, company: latestExp.company, bullet: latestExp.bullets[0] }
        : undefined,
      jobDescription: jobDescription.trim() || undefined,
    });

    if (aiRes.success && (aiRes.rawText || aiRes.data)) {
      const generatedText = aiRes.rawText || (aiRes.data as string);
      updateCoverLetter(generatedText);
      setIsAiGenerated(true);
      setGenerating(false);
      return;
    }

    // Heuristics Fallback template
    const expSentence = latestExp
      ? `In my most recent role at ${latestExp.company} as ${latestExp.title}, I ${latestExp.bullets[0]?.toLowerCase() || "made meaningful contributions to the team's objectives"}.`
      : "Throughout my career, I have consistently delivered high-quality results across dynamic, fast-paced environments.";

    const template = `${name}
${location}${phone ? ` · ${phone}` : ""}${email ? ` · ${email}` : ""}${linkedIn}

${date}

${hiringManager}
${targetComp}

Dear ${hiringManager},

I am writing to express my strong interest in the ${targetRole} position at ${targetComp}. With my professional background in ${topSkills}, I am confident I can make an immediate, meaningful contribution to your team.

${expSentence} This experience has sharpened my ability to take on complex challenges, deliver quality results under tight timelines, and collaborate effectively with stakeholders at every level of the organization.

What excites me most about ${targetComp} is the opportunity to bring my skills to an organization that is making a real impact in its field. I am particularly drawn to roles that value both technical depth and collaborative problem-solving — qualities I strive to embody in every position I take on.

I would welcome the opportunity to discuss how my background, skills, and enthusiasm align with the needs of your team. Thank you very much for your time and consideration.

Sincerely,

${name}`;

    setTimeout(() => {
      updateCoverLetter(template);
      setGenerating(false);
    }, 400);
  };

  const handleDownloadTxt = () => {
    if (!coverLetterText) return;
    const element = document.createElement("a");
    const file = new Blob([coverLetterText], { type: "text/plain" });
    const url = URL.createObjectURL(file);
    element.href = url;
    element.download = `Cover_Letter_${(company || "Forge").replace(/\s+/g, "_")}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    URL.revokeObjectURL(url);
  };

  const handleCopy = () => {
    if (!coverLetterText) return;
    navigator.clipboard.writeText(coverLetterText);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const wordCount = coverLetterText
    ? coverLetterText.trim().split(/\s+/).filter(Boolean).length
    : 0;

  return (
    <AppShell>
      <PageContainer>
        <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-200">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-3xl font-bold tracking-tight text-text-primary">
                  Cover Letter Builder
                </h1>
                <AiBadge />
              </div>
              <p className="text-sm text-text-secondary mt-1">
                Generate a professional, tailored cover letter using your active resume data and AI. Edit the
                draft directly, then download or copy to send.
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
              {/* Left Column: Target Details Form */}
              <div className="md:col-span-5 space-y-4">
                <SectionCard title="Target Role Details" description="Provide context for letter tailoring">
                  <div className="space-y-4">
                    <TextField
                      id="target-company"
                      label="Company Name"
                      value={company}
                      onChange={setCompany}
                      placeholder="e.g. Acme Corp"
                    />
                    <TextField
                      id="target-job-title"
                      label="Target Job Title"
                      value={jobTitle}
                      onChange={setJobTitle}
                      placeholder="e.g. Senior Software Engineer"
                    />
                    <TextField
                      id="hiring-manager"
                      label="Hiring Manager Name"
                      value={hiringManager}
                      onChange={setHiringManager}
                      placeholder="e.g. Jane Doe or Hiring Manager"
                    />
                    <TextArea
                      id="job-desc-context"
                      label="Target Job Description (Optional)"
                      value={jobDescription}
                      onChange={setJobDescription}
                      placeholder="Paste key responsibilities or requirements to tailor the letter..."
                      rows={4}
                    />

                    <div className="pt-2">
                      <PrimaryButton
                        onClick={handleGenerate}
                        loading={generating}
                        className="w-full justify-center"
                      >
                        <Sparkles className="h-4 w-4 mr-2" />
                        Generate Cover Letter
                      </PrimaryButton>
                    </div>
                  </div>
                </SectionCard>

                {/* Resume context preview */}
                <div className="bg-surface border border-border p-4 rounded-lg space-y-2 text-xs">
                  <p className="text-[10px] uppercase font-bold text-text-secondary tracking-wider flex items-center gap-1">
                    <FileText className="h-3 w-3" /> Pulling from Resume
                  </p>
                  <p className="text-text-primary font-semibold">
                    {currentResume.personalInfo.fullName || "No name set"}
                  </p>
                  <p className="text-text-secondary">
                    {currentResume.personalInfo.headline || "No headline set"}
                  </p>
                  <p className="text-text-secondary text-[10px]">
                    {currentResume.skills.length} skills ·{" "}
                    {currentResume.experience.length} experience entries
                  </p>
                </div>
              </div>

              {/* Editor column */}
              <div className="md:col-span-8 space-y-4">
                <SectionCard
                  title="Cover Letter Draft"
                  actions={
                    coverLetterText ? (
                      <div className="flex gap-2">
                        <button
                          onClick={handleCopy}
                          className="inline-flex items-center gap-1 text-xs font-semibold border border-border bg-surface hover:bg-background px-2.5 py-1.5 rounded shadow-sm transition-all cursor-pointer"
                        >
                          {copied ? (
                            <><Check className="h-3.5 w-3.5 text-success" /> Copied</>
                          ) : (
                            <><Copy className="h-3.5 w-3.5" /> Copy</>
                          )}
                        </button>
                        <button
                          onClick={handleDownloadTxt}
                          className="inline-flex items-center gap-1 text-xs font-semibold border border-border bg-surface hover:bg-background px-2.5 py-1.5 rounded shadow-sm transition-all cursor-pointer"
                        >
                          <Download className="h-3.5 w-3.5" /> Save .txt
                        </button>
                      </div>
                    ) : null
                  }
                >
                  {generating ? (
                    <div className="flex flex-col items-center justify-center py-14 space-y-3">
                      <RefreshCw className="h-7 w-7 text-accent animate-spin" />
                      <span className="text-xs text-text-secondary">
                        Generating tailored cover letter...
                      </span>
                    </div>
                  ) : (
                    <>
                      <TextArea
                        id="cover-letter-text"
                        label=""
                        value={coverLetterText}
                        onChange={updateCoverLetter}
                        placeholder="Fill in the details on the left and click 'Synthesize Letter' to generate your cover letter draft..."
                        rows={22}
                      />
                      {wordCount > 0 && (
                        <p className="text-right text-[10px] text-text-secondary mt-2">
                          {wordCount} words
                        </p>
                      )}
                    </>
                  )}
                </SectionCard>
              </div>
            </div>
          )}
        </div>
      </PageContainer>
    </AppShell>
  );
}
export const dynamic = "force-dynamic";
