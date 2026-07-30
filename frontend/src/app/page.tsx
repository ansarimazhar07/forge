"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AppShell } from "src/components/layout/AppShell";
import { PageContainer } from "src/components/layout/PageContainer";
import { storage } from "src/lib/storage";
import {
  Sparkles,
  ArrowRight,
  ShieldAlert,
  FileCheck2,
  Lock,
  ChevronDown,
  LayoutTemplate,
  Binary,
  PenTool,
  BookmarkCheck,
} from "lucide-react";

export default function HomePage() {
  const [hasExisting, setHasExisting] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(null);

  useEffect(() => {
    // Check if user has saved draft
    const index = storage.getResumeIndex();
    if (index.length > 0) {
      setHasExisting(true);
    }
  }, []);

  const features = [
    {
      icon: <FileCheck2 className="h-6 w-6 text-accent" />,
      title: "ATS Checker",
      desc: "Instant checklist screening formatting risks, layouts, and header alignment.",
      href: "/ats-checker",
    },
    {
      icon: <Binary className="h-6 w-6 text-accent" />,
      title: "Keyword Matcher",
      desc: "Compare your draft against specific job descriptions to audit skill density.",
      href: "/keyword-matcher",
    },
    {
      icon: <PenTool className="h-6 w-6 text-accent" />,
      title: "Bullet Optimizer",
      desc: "In-app optimizer suggesting active verb and metric-driven variants.",
      href: "/bullet-optimizer",
    },
    {
      icon: <LayoutTemplate className="h-6 w-6 text-accent" />,
      title: "SaaS-Free Templates",
      desc: "Elegant, single-column and sidebar templates designed client-side.",
      href: "/templates",
    },
  ];

  const templates = [
    { id: "standard", name: "Standard Classic", tag: "Most Popular" },
    { id: "modern", name: "Modern Sidebar", tag: "Creative Field" },
    { id: "creative", name: "Creative Active", tag: "Tech & UX" },
    { id: "professional", name: "Professional Clean", tag: "Executive" },
    { id: "minimalist", name: "Spacious Minimal", tag: "Ultra Clean" },
  ];

  const faqs = [
    {
      q: "Is it really free? No credit card required?",
      a: "Yes. ResumeForge is built on the principle of removing paywalls from job applications. There are no premium features, no subscriptions, and zero payments. Your clean PDF downloads instantly with no watermarks.",
    },
    {
      q: "Do I need to sign up or create an account?",
      a: "No. You never have to create an account or provide an email address. The application is completely usable anonymously from your very first session.",
    },
    {
      q: "Is my resume data private and secure?",
      a: "Absolutely. All resume contents and uploaded documents are stored locally in your browser's LocalStorage and processed client-side. Nothing is ever sent to or stored on a server, ensuring 100% data privacy.",
    },
    {
      q: "How does the ATS Scanner work?",
      a: "Our scanner runs deterministic, open-source compliance checks directly in your browser. It scans for standard sections, parses date ranges, reviews contact detail structures, and assesses column configurations.",
    },
  ];

  return (
    <AppShell>
      <PageContainer>
        <div className="space-y-20 pb-16 animate-in fade-in duration-300">
          {/* Hero Section */}
          <section className="text-center pt-8 md:pt-16 max-w-4xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-1.5 bg-accent/5 border border-accent/20 px-3 py-1.5 rounded-full text-xs font-semibold text-accent animate-pulse">
              <Sparkles className="h-3.5 w-3.5" /> Free Forever &bull; Account-Free
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-text-primary leading-[1.1]">
              Create a Professional, <br className="hidden sm:inline" />
              <span className="text-accent">ATS-Friendly Resume</span> in 5 Minutes
            </h1>
            
            <p className="text-base sm:text-lg text-text-secondary max-w-2xl mx-auto leading-relaxed">
              Design structured, parsed resumes with live local previews, built-in keyword checkers, and zero payments. Your data stays entirely in your browser.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
              <Link
                href="/builder"
                className="w-full sm:w-auto inline-flex items-center justify-center rounded-md bg-accent px-6 py-3 text-sm font-bold text-white shadow-lg hover:bg-accent-hover hover:shadow-accent/25 transition-all duration-150"
              >
                {hasExisting ? "Continue Editing Resume" : "Build My Resume — Free"}
                <ArrowRight className="ml-2 h-4.5 w-4.5" />
              </Link>
              <Link
                href="/templates"
                className="w-full sm:w-auto inline-flex items-center justify-center rounded-md border border-border bg-surface px-6 py-3 text-sm font-semibold text-text-primary hover:bg-background shadow-sm transition-all"
              >
                Browse Templates
              </Link>
            </div>

            {/* Reassurance Strip */}
            <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-2 pt-6 text-xs text-text-secondary font-medium">
              <span className="flex items-center gap-1"><BookmarkCheck className="h-4 w-4 text-success" /> No Paywalls</span>
              <span className="flex items-center gap-1"><ShieldAlert className="h-4 w-4 text-success" /> No Watermarks</span>
              <span className="flex items-center gap-1"><Lock className="h-4 w-4 text-success" /> 100% Private Local Storage</span>
            </div>
          </section>

          {/* Social Proof Strip */}
          <section className="bg-surface border border-border rounded-xl p-6 sm:p-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="space-y-1">
              <h3 className="text-2xl font-black text-accent">$0</h3>
              <p className="text-sm font-bold text-text-primary">Free Forever</p>
              <p className="text-xs text-text-secondary">No premium tiers, upsells, or payment loops.</p>
            </div>
            <div className="space-y-1 border-t md:border-t-0 md:border-x border-border pt-6 md:pt-0">
              <h3 className="text-2xl font-black text-accent">0%</h3>
              <p className="text-sm font-bold text-text-primary">No Data Shared</p>
              <p className="text-xs text-text-secondary">All contents saved in browser. Completely local.</p>
            </div>
            <div className="space-y-1 border-t md:border-t-0 pt-6 md:pt-0">
              <h3 className="text-2xl font-black text-accent">100%</h3>
              <p className="text-sm font-bold text-text-primary">ATS Friendly</p>
              <p className="text-xs text-text-secondary">Single column and parsed standard headers compliance.</p>
            </div>
          </section>

          {/* Features Highlight */}
          <section className="space-y-10">
            <div className="text-center space-y-2">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-text-primary">
                Built-in Resume Optimization Tools
              </h2>
              <p className="text-sm text-text-secondary max-w-xl mx-auto">
                No need to guess. Leverage integrated client-side scanners to audit formatting and requirements.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((f, idx) => (
                <div key={idx} className="border border-border bg-surface rounded-lg p-5 flex flex-col justify-between hover:border-accent/30 hover:shadow-sm transition-all duration-150">
                  <div className="space-y-3">
                    <div className="p-2.5 bg-background border border-border w-fit rounded-md shadow-sm">
                      {f.icon}
                    </div>
                    <h3 className="text-sm font-bold text-text-primary">{f.title}</h3>
                    <p className="text-xs text-text-secondary leading-relaxed">{f.desc}</p>
                  </div>
                  <Link
                    href={f.href}
                    className="inline-flex items-center text-xs font-bold text-accent hover:text-accent-hover mt-4 hover:underline"
                  >
                    Open Tool <ArrowRight className="h-3.5 w-3.5 ml-1" />
                  </Link>
                </div>
              ))}
            </div>
          </section>

          {/* Template preview carousel */}
          <section className="space-y-8">
            <div className="text-center space-y-2">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-text-primary">
                ATS-Optimized Templates
              </h2>
              <p className="text-sm text-text-secondary">
                Designed to satisfy applicant tracking scanners and impress hiring teams.
              </p>
            </div>

            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-thin snap-x">
              {templates.map((t) => (
                <div
                  key={t.id}
                  className="min-w-[200px] flex-shrink-0 bg-surface border border-border hover:border-accent/40 rounded-lg p-4 snap-center flex flex-col justify-between text-left h-44 shadow-sm"
                >
                  <div>
                    <span className="text-[9px] bg-accent/10 text-accent px-2 py-0.5 rounded font-black uppercase tracking-wider">
                      {t.tag}
                    </span>
                    <h4 className="text-sm font-bold text-text-primary mt-2">{t.name}</h4>
                    <p className="text-xs text-text-secondary mt-1">Pre-configured styling and page-break support.</p>
                  </div>
                  <Link
                    href="/builder"
                    className="text-xs font-semibold text-accent hover:underline flex items-center gap-0.5"
                  >
                    Use Template <ChevronDown className="h-3.5 w-3.5 -rotate-90" />
                  </Link>
                </div>
              ))}
            </div>
          </section>

          {/* "How it works" Section */}
          <section className="space-y-12">
            <div className="text-center space-y-2">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-text-primary">
                How It Works
              </h2>
              <p className="text-sm text-text-secondary">
                Get an optimized, downloadable resume in three simple client-side steps.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center relative">
              <div className="space-y-3 relative z-10 bg-background p-4 rounded-lg">
                <div className="h-10 w-10 bg-accent text-white font-extrabold text-lg rounded-full flex items-center justify-center mx-auto shadow">
                  1
                </div>
                <h3 className="text-sm font-bold text-text-primary">Input Your Details</h3>
                <p className="text-xs text-text-secondary leading-relaxed">
                  Fill in your experience, skills, and contacts section by section, or upload an existing resume.
                </p>
              </div>

              <div className="space-y-3 relative z-10 bg-background p-4 rounded-lg">
                <div className="h-10 w-10 bg-accent text-white font-extrabold text-lg rounded-full flex items-center justify-center mx-auto shadow">
                  2
                </div>
                <h3 className="text-sm font-bold text-text-primary">Optimize Score</h3>
                <p className="text-xs text-text-secondary leading-relaxed">
                  Review scan results, run keyword matching, and optimize formatting anomalies.
                </p>
              </div>

              <div className="space-y-3 relative z-10 bg-background p-4 rounded-lg">
                <div className="h-10 w-10 bg-accent text-white font-extrabold text-lg rounded-full flex items-center justify-center mx-auto shadow">
                  3
                </div>
                <h3 className="text-sm font-bold text-text-primary">Download Clean PDF</h3>
                <p className="text-xs text-text-secondary leading-relaxed">
                  Click download to generate a professional, watermark-free PDF. No server required.
                </p>
              </div>
            </div>
          </section>

          {/* FAQ Section */}
          <section className="space-y-8 max-w-3xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-text-primary text-center">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {faqs.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div key={idx} className="border border-border rounded-lg bg-surface overflow-hidden">
                    <button
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between px-5 py-4 text-left font-bold text-sm text-text-primary"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown className={`h-4.5 w-4.5 text-text-secondary transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 text-xs text-text-secondary leading-relaxed animate-in slide-in-from-top-1.5 duration-200">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </PageContainer>
    </AppShell>
  );
}
