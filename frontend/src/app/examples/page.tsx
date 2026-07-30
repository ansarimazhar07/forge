"use client";

import React, { useEffect } from "react";
import { storage } from "src/lib/storage";
import { AppShell } from "src/components/layout/AppShell";
import { PageContainer } from "src/components/layout/PageContainer";
import { SectionCard } from "src/components/layout/SectionCard";
import { useResumeStore } from "src/store/resumeStore";
import { FileText, ArrowRight, Eye } from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";

import { examplesData } from "src/lib/examples";
import { Resume } from "src/types/resume";

export default function ExamplesPage() {
  const importResume = useResumeStore((state) => state.importResume);
  const router = useRouter();

  // Hydrate resume from localStorage if not already loaded
  useEffect(() => {
    if (!useResumeStore.getState().currentResume) {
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
  }, []);

  const examples = Object.values(examplesData);

  const handleUseExample = (slug: string) => {
    const config = examplesData[slug];
    if (!config) return;

    const clone: Resume = JSON.parse(JSON.stringify(config.resume));
    clone.id = crypto.randomUUID();
    clone.createdAt = new Date().toISOString();
    clone.updatedAt = new Date().toISOString();

    importResume(clone);
    router.push("/builder");
  };

  return (
    <AppShell>
      <PageContainer>
        <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-200">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-text-primary">
              Professional Resume Examples
            </h1>
            <p className="text-sm text-text-secondary mt-1">
              Browse ready-to-use resume examples by role. Click "View Example" to preview the full
              resume, or "Use Example" to load it directly in the builder.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {examples.map((ex, idx) => (
              <SectionCard
                key={idx}
                title={ex.role}
                actions={
                  <div className="flex items-center gap-1.5">
                    <span className="text-[9px] bg-surface border border-border text-text-secondary font-black px-1.5 py-0.5 rounded uppercase tracking-wider">
                      {ex.level}
                    </span>
                    <span className="text-[9px] bg-accent/10 text-accent font-black px-2 py-0.5 rounded uppercase tracking-wider">
                      {ex.industry}
                    </span>
                  </div>
                }
                className="flex flex-col justify-between h-full"
              >
                <div className="space-y-4 pt-1 flex flex-col justify-between h-full">
                  <p className="text-xs text-text-secondary italic leading-relaxed">
                    &ldquo;{ex.resume.summary.substring(0, 110)}...&rdquo;
                  </p>

                  <div className="space-y-1.5">
                    <span className="text-[10px] uppercase font-bold text-text-secondary">
                      Key Skills
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {ex.resume.skills.slice(0, 5).map((sk) => (
                        <span
                          key={sk.id}
                          className="text-[9px] bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2 py-0.5 rounded font-medium"
                        >
                          {sk.name}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-3 border-t border-border mt-auto">
                    <Link
                      href={`/examples/${ex.slug}`}
                      className="flex-1 inline-flex items-center justify-center gap-1 rounded-md border border-border bg-surface px-3 py-2 text-xs font-semibold text-text-primary hover:border-accent/30 hover:bg-background transition-all cursor-pointer shadow-sm"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      Preview
                    </Link>
                    <button
                      onClick={() => handleUseExample(ex.slug)}
                      className="flex-1 inline-flex items-center justify-center gap-1 rounded-md bg-accent px-3 py-2 text-xs font-bold text-white shadow hover:bg-accent-hover transition-all cursor-pointer"
                    >
                      Use <ArrowRight className="h-3.5 w-3.5" />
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
