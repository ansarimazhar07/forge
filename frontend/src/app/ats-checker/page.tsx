"use client";

import React, { useState, useEffect } from "react";
import { useResumeStore } from "src/store/resumeStore";
import { storage } from "src/lib/storage";
import { useUiStore } from "src/store/uiStore";
import { runAtsChecks } from "src/lib/ats/checker";
import { ATSScoreGauge } from "src/components/ui/ATSScoreGauge";
import { AppShell } from "src/components/layout/AppShell";
import { PageContainer } from "src/components/layout/PageContainer";
import { SectionCard } from "src/components/layout/SectionCard";
import { PrimaryButton, SecondaryButton } from "src/components/ui/Button";
import { ImportFlow } from "src/components/pdf/ImportFlow";
import { CheckCircle, AlertTriangle, XCircle, ArrowRight, UploadCloud, FileText, Sparkles } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AiBadge } from "src/components/ai/AiBadge";

export default function ATSCheckerPage() {
  const currentResume = useResumeStore((state) => state.currentResume);
  const loadResume = useResumeStore((state) => state.loadResume);
  const createNewResume = useResumeStore((state) => state.createNewResume);
  const setActiveTab = useUiStore((state) => state.setActiveTab);
  const router = useRouter();

  const [showImportModal, setShowImportModal] = useState(false);

  // Hydrate resume from localStorage if not already loaded
  useEffect(() => {
    if (!currentResume) {
      const activeId = storage.getActiveResumeId();
      if (activeId && storage.getResume(activeId)) {
        loadResume(activeId);
      } else {
        const index = storage.getResumeIndex();
        if (index.length > 0) {
          useResumeStore.getState().loadResume(index[0].id);
        }
      }
    }
  }, [currentResume, loadResume]);

  const handleStartResume = () => {
    createNewResume();
    router.push("/builder");
  };

  const getReport = () => {
    if (!currentResume) return null;
    return runAtsChecks(currentResume);
  };

  const report = getReport();

  const handleFixLink = (tab: string) => {
    if (tab === "templates") {
      router.push("/templates");
      return;
    }
    setActiveTab(tab);
    router.push("/builder");
  };

  const renderStatusIcon = (status: "pass" | "fail" | "warning") => {
    switch (status) {
      case "pass":
        return <CheckCircle className="h-5 w-5 text-success shrink-0" />;
      case "warning":
        return <AlertTriangle className="h-5 w-5 text-warning shrink-0" />;
      case "fail":
        return <XCircle className="h-5 w-5 text-danger shrink-0" />;
    }
  };

  return (
    <AppShell>
      <PageContainer>
        <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-200">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-3xl font-bold tracking-tight text-text-primary">
                  ATS Scan & Optimizer
                </h1>
                <AiBadge />
              </div>
              <p className="text-sm text-text-secondary mt-1">
                Scan any PDF resume or active draft to test compliance with Applicant Tracking Systems (ATS).
              </p>
            </div>

            <div className="flex items-center gap-3">
              <SecondaryButton
                onClick={() => setShowImportModal(true)}
                className="flex items-center gap-1.5"
              >
                <UploadCloud className="h-4 w-4" /> Upload PDF Resume
              </SecondaryButton>
            </div>
          </div>

          {!currentResume ? (
            <SectionCard className="text-center py-12 space-y-4">
              <div className="max-w-md mx-auto space-y-2">
                <h3 className="text-lg font-bold text-text-primary">Check Any PDF Resume</h3>
                <p className="text-sm text-text-secondary">
                  Upload an existing PDF resume to get an instant ATS compliance audit and score, or build a new resume for free.
                </p>
              </div>

              <div className="flex flex-wrap justify-center gap-4 pt-2">
                <PrimaryButton onClick={() => setShowImportModal(true)}>
                  <UploadCloud className="h-4 w-4 mr-2" /> Upload PDF to Scan
                </PrimaryButton>
                <SecondaryButton onClick={handleStartResume}>
                  Create Resume Now
                </SecondaryButton>
              </div>
            </SectionCard>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Score Column */}
              <div className="md:col-span-1">
                <SectionCard title="Overall Score" className="h-full flex flex-col justify-between items-center text-center py-6">
                  <div className="my-auto">
                    {report && <ATSScoreGauge score={report.score} size={150} strokeWidth={12} />}
                  </div>
                  <div className="mt-6 text-xs text-text-secondary">
                    Scanned resume: <strong className="text-text-primary">{currentResume.personalInfo.fullName || currentResume.personalInfo.headline || "Active Resume"}</strong>
                  </div>
                </SectionCard>
              </div>

              {/* Checks Column */}
              <div className="md:col-span-2 space-y-4">
                <SectionCard title="Scanner Checklist">
                  <div className="space-y-4 divide-y divide-border">
                    {report &&
                      report.checks.map((check) => (
                        <div
                          key={check.id}
                          className={`flex items-start justify-between gap-4 pt-4 first:pt-0 ${
                            check.status === "fail"
                              ? "bg-danger/[0.02]"
                              : check.status === "warning"
                              ? "bg-warning/[0.02]"
                              : ""
                          }`}
                        >
                          <div className="flex items-start gap-3 py-1">
                            {renderStatusIcon(check.status)}
                            <div>
                              <h4 className="text-sm font-bold text-text-primary">
                                {check.name}
                              </h4>
                              <p className="text-xs text-text-secondary mt-0.5">
                                {check.message}
                              </p>
                            </div>
                          </div>

                          {check.actionLabel && check.actionSection && (
                            <button
                              onClick={() => handleFixLink(check.actionSection!)}
                              className="text-xs font-bold text-accent hover:text-accent-hover flex items-center gap-0.5 shrink-0 py-1 hover:underline cursor-pointer"
                            >
                              {check.actionLabel} <ArrowRight className="h-3 w-3" />
                            </button>
                          )}
                        </div>
                      ))}
                  </div>
                </SectionCard>

                <div className="flex justify-between items-center bg-accent/5 border border-accent/20 rounded-lg p-4">
                  <div className="text-xs text-accent font-medium">
                    Want to test your resume against a specific job description? Try Keyword Matcher.
                  </div>
                  <Link
                    href="/keyword-matcher"
                    className="text-xs font-bold text-accent hover:text-accent-hover shrink-0 flex items-center gap-0.5 hover:underline"
                  >
                    Match Keywords <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </PageContainer>

      {/* Import PDF Modal */}
      {showImportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="w-full max-w-2xl">
            <ImportFlow
              onComplete={() => {
                setShowImportModal(false);
              }}
              onCancel={() => setShowImportModal(false)}
            />
          </div>
        </div>
      )}
    </AppShell>
  );
}
