import React from "react";
import type { Metadata } from "next";
import { AppShell } from "src/components/layout/AppShell";
import { PageContainer } from "src/components/layout/PageContainer";
import { SearchContainer } from "src/components/SearchContainer";

export const metadata: Metadata = {
  title: "Search | ResumeForge",
  description: "Search tools, advice articles, and cover letter builders.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function SearchPage() {
  return (
    <AppShell>
      <PageContainer>
        <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-200">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-text-primary">
              Site Search
            </h1>
            <p className="text-sm text-text-secondary mt-1">
              Find optimization tools, cover letter builders, dictionaries, or blog articles across ResumeForge.
            </p>
          </div>

          <SearchContainer />
        </div>
      </PageContainer>
    </AppShell>
  );
}
