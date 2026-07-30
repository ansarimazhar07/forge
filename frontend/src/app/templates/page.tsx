"use client";

import React from "react";
import { AppShell } from "src/components/layout/AppShell";
import { PageContainer } from "src/components/layout/PageContainer";
import { SectionCard } from "src/components/layout/SectionCard";
import { useResumeStore } from "src/store/resumeStore";
import { ArrowRight, Star } from "lucide-react";
import { useRouter } from "next/navigation";

export default function TemplatesPage() {
  const setTemplateId = useResumeStore((state) => state.setTemplateId);
  const createNewResume = useResumeStore((state) => state.createNewResume);
  const router = useRouter();

  const templates = [
    {
      id: "standard",
      name: "Standard Classic",
      desc: "Top centered header, single-column alignment, clean borders. Ideal for traditional fields (Finance, Legal, Operations).",
      tags: ["Traditional", "Best Seller"],
    },
    {
      id: "modern",
      name: "Modern Sidebar",
      desc: "A neat two-column layout highlighting skills and languages in a gray left sidebar. Excellent for tech, product, and sales.",
      tags: ["Sidebar", "Popular"],
    },
    {
      id: "creative",
      name: "Creative Active",
      desc: "Modern typography weights, accent badges, and timeline grids. Ideal for designers, marketers, and startup applicants.",
      tags: ["Bold", "Timeline"],
    },
    {
      id: "professional",
      name: "Professional Clean",
      desc: "Compact layouts, top right contacts, and clean horizontal dividers. Best suited for senior executives and developers.",
      tags: ["Compact", "Executive"],
    },
    {
      id: "minimalist",
      name: "Spacious Minimal",
      desc: "Spacious margin alignment, ultra-clean headers, and light typography. Perfect for freelancers or career switchers.",
      tags: ["Modern", "Whitespace"],
    },
  ];

  const handleUseTemplate = (id: string) => {
    // Check if resume is active. If not, create one.
    const active = useResumeStore.getState().currentResume;
    if (!active) {
      createNewResume();
    }
    setTemplateId(id);
    router.push("/builder");
  };

  return (
    <AppShell>
      <PageContainer>
        <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-200">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-text-primary">
              Resume Templates Gallery
            </h1>
            <p className="text-sm text-text-secondary mt-1">
              Select an ATS-optimized layout to begin building your resume. Swap layouts at any time in the builder without losing data.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {templates.map((tpl) => (
              <SectionCard
                key={tpl.id}
                title={tpl.name}
                actions={
                  <div className="flex gap-1.5">
                    {tpl.tags.map((t) => (
                      <span
                        key={t}
                        className="text-[9px] bg-accent/10 text-accent font-black px-2 py-0.5 rounded uppercase tracking-wider flex items-center gap-0.5"
                      >
                        <Star className="h-2 w-2 fill-accent" /> {t}
                      </span>
                    ))}
                  </div>
                }
              >
                <div className="space-y-4 pt-1">
                  <p className="text-xs text-text-secondary leading-relaxed h-14">
                    {tpl.desc}
                  </p>
                  <div className="flex justify-end pt-2 border-t border-border">
                    <button
                      onClick={() => handleUseTemplate(tpl.id)}
                      className="inline-flex items-center justify-center rounded-md bg-accent px-4 py-2 text-xs font-bold text-white shadow hover:bg-accent-hover transition-all cursor-pointer"
                    >
                      Use Template <ArrowRight className="h-3.5 w-3.5 ml-1" />
                    </button>
                  </div>
                </div>
              </SectionCard>
            ))}
          </div>
        </div>
      </PageContainer>
    </AppShell>
  );
}
export const dynamic = "force-dynamic";
