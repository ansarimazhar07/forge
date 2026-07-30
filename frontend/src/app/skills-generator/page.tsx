"use client";

import React, { useState, useEffect } from "react";
import { storage } from "src/lib/storage";
import { AppShell } from "src/components/layout/AppShell";
import { PageContainer } from "src/components/layout/PageContainer";
import { SectionCard } from "src/components/layout/SectionCard";
import { SelectField } from "src/components/ui/form/SelectField";
import { PrimaryButton } from "src/components/ui/Button";
import { Sparkles, Copy, Check, RefreshCw, Plus, ArrowRight } from "lucide-react";
import { useResumeStore } from "src/store/resumeStore";
import Link from "next/link";
import { aiService } from "src/lib/ai/aiService";
import { AiBadge } from "src/components/ai/AiBadge";

interface SuggestedSkillGroup {
  category: string;
  items: string[];
}

export default function SkillsGeneratorPage() {
  const [field, setField] = useState("software");
  const [generating, setGenerating] = useState(false);
  const [skillsList, setSkillsList] = useState<SuggestedSkillGroup[]>([]);
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const [addedSkills, setAddedSkills] = useState<Set<string>>(new Set());
  const [isAiPowered, setIsAiPowered] = useState(false);

  const currentResume = useResumeStore((state) => state.currentResume);
  const addSkill = useResumeStore((state) => state.addSkill);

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

  const fields = [
    { value: "software", label: "Software Engineering & Tech" },
    { value: "marketing", label: "Marketing & Growth" },
    { value: "admin", label: "Administration & HR" },
    { value: "design", label: "Design & UX/UI" },
    { value: "finance", label: "Finance & Accounting" },
    { value: "pm", label: "Product Management" },
    { value: "data", label: "Data & Analytics" },
  ];

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setGenerating(true);
    setSkillsList([]);
    setAddedSkills(new Set());
    setIsAiPowered(false);

    const selectedLabel = fields.find((f) => f.value === field)?.label || field;

    // Try AI Service first
    const aiRes = await aiService.generateSkills({ fieldOrRole: selectedLabel });
    if (aiRes.success && aiRes.data?.categories && aiRes.data.categories.length > 0) {
      setSkillsList(aiRes.data.categories);
      setIsAiPowered(true);
      setGenerating(false);
      return;
    }

    // Heuristics fallback
    let suggestions: SuggestedSkillGroup[] = [];

    if (field === "software") {
      suggestions = [
        { category: "Languages", items: ["TypeScript", "JavaScript", "Python", "Go", "Java", "SQL", "Rust"] },
        { category: "Frameworks & Libraries", items: ["React", "Next.js", "Node.js", "Express", "Tailwind CSS", "Redux", "GraphQL"] },
        { category: "Tools & Clouds", items: ["Git / GitHub", "Docker", "AWS (S3, EC2)", "Vercel", "PostgreSQL", "Redis", "Kubernetes"] },
      ];
    } else if (field === "marketing") {
      suggestions = [
        { category: "Channels", items: ["Search Engine Optimization (SEO)", "Pay-Per-Click (PPC)", "Social Media Marketing", "Email Campaigns", "Content Strategy"] },
        { category: "Analytics & Tools", items: ["Google Analytics (GA4)", "SEMrush / Ahrefs", "Mailchimp", "HubSpot", "A/B Testing Platforms"] },
        { category: "Core Competencies", items: ["Copywriting", "Brand Strategy", "Conversion Rate Optimization", "Campaign Performance Audits", "Customer Retention"] },
      ];
    } else if (field === "admin") {
      suggestions = [
        { category: "HR & Operations", items: ["Talent Acquisition", "Employee Onboarding", "Conflict Resolution", "Policy Auditing", "Performance Reviews"] },
        { category: "Software & Systems", items: ["Microsoft Office Suite", "Google Workspace", "Salesforce CRM", "Slack / Zoom", "Workday HCM"] },
        { category: "Core Soft Skills", items: ["Calendar Management", "Cross-Functional Cooperation", "Budget Administration", "Vendor Relations", "Compliance Coordination"] },
      ];
    } else if (field === "design") {
      suggestions = [
        { category: "Core Tools", items: ["Figma", "Adobe Creative Suite", "Sketch", "InVision", "Framer", "Webflow"] },
        { category: "UX Methods", items: ["User Personas", "Wireframing", "Interactive Prototyping", "Usability Testing", "Heuristic Evaluation", "Card Sorting"] },
        { category: "Front-end Basics", items: ["Design Systems", "Responsive Breakpoints", "HTML5 / CSS3", "Design Tokens", "Accessibility (WCAG)"] },
      ];
    } else if (field === "finance") {
      suggestions = [
        { category: "Financial Systems", items: ["Excel Financial Modeling", "QuickBooks", "SAP ERP", "SQL Reporting", "Power BI"] },
        { category: "Accounting Competencies", items: ["General Ledger Auditing", "Accounts Payable/Receivable", "Tax Compliance", "GAAP Standards", "Month-End Close"] },
        { category: "Strategic Analysis", items: ["Budget Planning", "Revenue Forecasting", "Expense Control", "Variance Reports", "Risk Assessment"] },
      ];
    } else if (field === "pm") {
      suggestions = [
        { category: "Process & Frameworks", items: ["Agile / Scrum", "Kanban", "OKR Frameworks", "JIRA / Confluence", "Product Roadmapping", "User Story Mapping"] },
        { category: "Analytics & Research", items: ["A/B Testing", "Funnel Analysis", "Cohort Analysis", "NPS Surveys", "Mixpanel / Amplitude"] },
        { category: "Soft Skills", items: ["Stakeholder Alignment", "Cross-Functional Leadership", "Prioritization Frameworks", "Go-To-Market Planning", "Executive Communication"] },
      ];
    } else if (field === "data") {
      suggestions = [
        { category: "Programming & Querying", items: ["Python (Pandas, NumPy)", "SQL", "R", "Spark", "Jupyter Notebooks", "dbt"] },
        { category: "Visualization & BI", items: ["Tableau", "Power BI", "Looker", "Matplotlib / Seaborn", "Google Data Studio"] },
        { category: "Machine Learning", items: ["Scikit-learn", "TensorFlow", "Feature Engineering", "Regression Modeling", "Time Series Analysis"] },
      ];
    }

    setTimeout(() => {
      setSkillsList(suggestions);
      setGenerating(false);
    }, 350);
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(text);
    setTimeout(() => setCopiedText(null), 1500);
  };

  const handleAddToResume = (skill: string, category: string) => {
    if (!currentResume) return;
    addSkill(skill, category);
    setAddedSkills((prev) => new Set(prev).add(skill));
  };

  return (
    <AppShell>
      <PageContainer>
        <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-200">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-3xl font-bold tracking-tight text-text-primary">
                  Core Skills Generator
                </h1>
                <AiBadge />
              </div>
              <p className="text-sm text-text-secondary mt-1">
                Select your career vertical and get AI-suggested hard and soft skills keywords that parse
                cleanly in ATS systems. Click any skill to copy it, or add it directly to your resume.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Form Column */}
            <div className="md:col-span-4 space-y-4">
              <SectionCard title="Vertical Selection">
                <form onSubmit={handleGenerate} className="space-y-4">
                  <SelectField
                    id="skills-field"
                    label="Career Field"
                    value={field}
                    options={fields}
                    onChange={setField}
                  />
                  <PrimaryButton type="submit" className="w-full flex items-center justify-center gap-1.5 mt-2">
                    <Sparkles className="h-4 w-4" /> Suggest Skills
                  </PrimaryButton>
                </form>
              </SectionCard>

              {/* Add to Resume CTA */}
              {skillsList.length > 0 && (
                <div className="bg-accent/5 border border-accent/20 rounded-lg p-3 space-y-2">
                  <p className="text-xs text-text-secondary">
                    {currentResume ? (
                      <>
                        Click <strong className="text-text-primary">+ Add</strong> on any skill to
                        add it to your active resume.
                      </>
                    ) : (
                      <>Build a resume first to enable direct skill additions.</>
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
                  {addedSkills.size > 0 && (
                    <p className="text-xs text-success font-semibold">
                      ✓ {addedSkills.size} skill{addedSkills.size > 1 ? "s" : ""} added to resume
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Results Column */}
            <div className="md:col-span-8 space-y-4">
              <SectionCard title="Suggested Skills to Add">
                {generating && (
                  <div className="flex flex-col items-center justify-center py-14 space-y-3 text-center">
                    <RefreshCw className="h-7 w-7 text-accent animate-spin" />
                    <span className="text-xs text-text-secondary">Generating suggested list...</span>
                  </div>
                )}

                {!generating && skillsList.length === 0 && (
                  <div className="text-center py-14 text-text-secondary text-xs">
                    Choose a career vertical on the left and click &quot;Suggest Skills&quot; to
                    review recommendations.
                  </div>
                )}

                {!generating && skillsList.length > 0 && (
                  <div className="space-y-6">
                    {skillsList.map((g) => (
                      <div key={g.category} className="space-y-2.5">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-text-secondary">
                          {g.category}
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {g.items.map((item) => {
                            const isAdded = addedSkills.has(item);
                            const isCopied = copiedText === item;
                            return (
                              <div
                                key={item}
                                className="inline-flex items-center gap-1 border border-border bg-background rounded-full shadow-sm text-xs font-semibold overflow-hidden"
                              >
                                <button
                                  onClick={() => handleCopy(item)}
                                  className="px-3 py-1.5 text-text-primary hover:bg-surface transition-all duration-150 cursor-pointer"
                                  title="Copy skill"
                                >
                                  {item}
                                  {isCopied && <Check className="inline h-3 w-3 text-success ml-1" />}
                                </button>
                                {currentResume && (
                                  <button
                                    onClick={() => handleAddToResume(item, g.category)}
                                    disabled={isAdded}
                                    className={`border-l border-border px-2 py-1.5 transition-all duration-150 cursor-pointer ${
                                      isAdded
                                        ? "bg-success/5 text-success"
                                        : "hover:bg-accent/10 hover:text-accent text-text-secondary"
                                    }`}
                                    title={isAdded ? "Already added" : "Add to resume"}
                                  >
                                    {isAdded ? (
                                      <Check className="h-3 w-3" />
                                    ) : (
                                      <Plus className="h-3 w-3" />
                                    )}
                                  </button>
                                )}
                              </div>
                            );
                          })}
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
