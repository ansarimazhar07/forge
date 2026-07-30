import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { AppShell } from "src/components/layout/AppShell";
import { PageContainer } from "src/components/layout/PageContainer";
import { FileX2, Home, Hammer, BookOpen, FileText } from "lucide-react";

export const metadata: Metadata = {
  title: "Page Not Found | ResumeForge",
  description: "The page you are looking for does not exist. Navigate back to ResumeForge tools.",
};

export default function NotFound() {
  const quickLinks = [
    { href: "/", label: "Back to Homepage", icon: <Home className="h-4 w-4" /> },
    { href: "/builder", label: "Resume Builder", icon: <FileText className="h-4 w-4" /> },
    { href: "/ats-checker", label: "ATS Checker", icon: <Hammer className="h-4 w-4" /> },
    { href: "/blog", label: "Career Blog", icon: <BookOpen className="h-4 w-4" /> },
  ];

  return (
    <AppShell>
      <PageContainer>
        <div className="max-w-2xl mx-auto text-center py-20 space-y-8 animate-in fade-in duration-200">
          <div className="flex justify-center">
            <div className="p-6 bg-surface border border-border rounded-2xl shadow-sm">
              <FileX2 className="h-16 w-16 text-accent opacity-60" />
            </div>
          </div>

          <div className="space-y-3">
            <h1 className="text-5xl font-black text-text-primary tracking-tight">404</h1>
            <p className="text-xl font-bold text-text-primary">Page Not Found</p>
            <p className="text-sm text-text-secondary max-w-md mx-auto leading-relaxed">
              The page you&#39;re looking for doesn&#39;t exist or has been moved.
              Don&#39;t worry — your resume data is safe in your browser.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {quickLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex flex-col items-center gap-2 p-4 rounded-lg border border-border bg-surface hover:border-accent/30 hover:bg-background transition-all duration-150 shadow-sm group"
              >
                <span className="text-text-secondary group-hover:text-accent transition-colors">
                  {link.icon}
                </span>
                <span className="text-xs font-semibold text-text-primary text-center">
                  {link.label}
                </span>
              </Link>
            ))}
          </div>

          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-md bg-accent px-6 py-3 text-sm font-bold text-white shadow-lg hover:bg-accent-hover transition-all duration-150"
          >
            Go to Homepage
          </Link>
        </div>
      </PageContainer>
    </AppShell>
  );
}
