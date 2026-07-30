import React from "react";
import type { Metadata } from "next";
import { AppShell } from "src/components/layout/AppShell";
import { PageContainer } from "src/components/layout/PageContainer";
import { SectionCard } from "src/components/layout/SectionCard";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Career & Resume Advice Blog | ResumeForge",
  description:
    "Expert guides on ATS compliance, writing strong resume bullets, privacy best practices, and job search strategies — all free.",
  keywords: ["resume tips", "ATS resume advice", "resume writing guide", "job search blog"],
};

export default function BlogIndexPage() {
  const posts = [
    {
      title: "Demystifying the ATS Scan: How Resume Filters Work",
      slug: "demystifying-ats-scan",
      date: "July 7, 2026",
      readTime: "5 min read",
      excerpt:
        "Understand exactly how modern Applicant Tracking Systems parse and filter candidate resumes. Learn formatting hacks to bypass automatic rejection screens.",
      category: "ATS Compliance",
    },
    {
      title: "Write High-Impact Resume Bullets Using Action Verbs",
      slug: "write-high-impact-bullets",
      date: "June 28, 2026",
      readTime: "4 min read",
      excerpt:
        "Replace weak phrases like 'responsible for' with result-driven action verbs. We provide formulas to integrate key metrics that catch recruiter attention.",
      category: "Writing Advice",
    },
    {
      title: "Privacy Checklist: Keep Your Resume Content Private",
      slug: "privacy-checklist-resume",
      date: "June 15, 2026",
      readTime: "3 min read",
      excerpt:
        "Why you should avoid cloud-based resume sites that resell candidate profiles. Learn why browser LocalStorage is the safest route for secure drafts.",
      category: "Data Privacy",
    },
  ];

  return (
    <AppShell>
      <PageContainer>
        <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-200">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-text-primary">
              Career & Resume Advice
            </h1>
            <p className="text-sm text-text-secondary mt-1">
              Read professional guides compiling ATS compliance standards, writing formulas, and privacy protection protocols.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {posts.map((post, idx) => (
              <SectionCard
                key={idx}
                title={post.title}
                actions={
                  <span className="text-[9px] bg-accent/10 text-accent font-black px-2 py-0.5 rounded uppercase tracking-wider">
                    {post.category}
                  </span>
                }
                className="flex flex-col justify-between h-full"
              >
                <div className="space-y-4 pt-1 flex flex-col justify-between h-full">
                  <p className="text-xs text-text-secondary leading-relaxed flex-grow">
                    {post.excerpt}
                  </p>
                  
                  <div className="border-t border-border pt-3 mt-4 space-y-3">
                    <div className="flex justify-between items-center text-[10px] text-text-secondary">
                      <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {post.date}</span>
                      <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {post.readTime}</span>
                    </div>
                    <div className="text-right">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-bold text-accent hover:text-accent-hover hover:underline"
                      >
                        Read Article <ArrowRight className="h-3 w-3" />
                      </Link>
                    </div>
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
