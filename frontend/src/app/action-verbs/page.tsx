"use client";

import React, { useState } from "react";
import { AppShell } from "src/components/layout/AppShell";
import { PageContainer } from "src/components/layout/PageContainer";
import { SectionCard } from "src/components/layout/SectionCard";
import { TextField } from "src/components/ui/form/TextField";
import { Check } from "lucide-react";

export default function ActionVerbsPage() {
  const [search, setSearch] = useState("");
  const [copiedVerb, setCopiedVerb] = useState<string | null>(null);

  const categories = [
    {
      title: "Leadership & Management",
      desc: "For leading teams, driving projects, or coordinating efforts.",
      verbs: [
        "Administered", "Chaired", "Coordinated", "Directed", "Executed",
        "Headed", "Led", "Managed", "Mobilized", "Orchestrated",
        "Oversaw", "Spearheaded", "Supervised", "Championed", "Governed",
      ],
    },
    {
      title: "Innovation & Creation",
      desc: "For designing, building, or introducing new ideas/systems.",
      verbs: [
        "Architected", "Built", "Created", "Designed", "Developed",
        "Devised", "Engineered", "Established", "Formulated", "Founded",
        "Implemented", "Initiated", "Integrated", "Invented", "Pioneered",
      ],
    },
    {
      title: "Results & Efficiency",
      desc: "For increasing output, cutting costs, or saving time.",
      verbs: [
        "Accelerated", "Amplified", "Automated", "Boosted", "Consolidated",
        "Decreased", "Enhanced", "Expedited", "Generated", "Improved",
        "Maximized", "Minimized", "Reduced", "Streamlined", "Yielded",
      ],
    },
    {
      title: "Analysis & Problem-Solving",
      desc: "For researching, diagnosing, and solving complex challenges.",
      verbs: [
        "Analyzed", "Assessed", "Benchmarked", "Diagnosed", "Evaluated",
        "Examined", "Identified", "Investigated", "Modeled", "Optimized",
        "Prioritized", "Resolved", "Reviewed", "Researched", "Validated",
      ],
    },
    {
      title: "Communication & Collaboration",
      desc: "For working across teams, presenting, or negotiating.",
      verbs: [
        "Advocated", "Authored", "Collaborated", "Communicated", "Consulted",
        "Coordinated", "Facilitated", "Influenced", "Liaised", "Mediated",
        "Negotiated", "Presented", "Persuaded", "Trained", "Unified",
      ],
    },
    {
      title: "Growth & Sales",
      desc: "For revenue generation, market expansion, or client growth.",
      verbs: [
        "Acquired", "Closed", "Cultivated", "Drove", "Expanded",
        "Generated", "Grew", "Launched", "Marketed", "Negotiated",
        "Partnered", "Pitched", "Prospected", "Retained", "Scaled",
      ],
    },
  ];

  const handleCopy = (verb: string) => {
    navigator.clipboard.writeText(verb);
    setCopiedVerb(verb);
    setTimeout(() => setCopiedVerb(null), 1200);
  };

  const filteredCategories = categories
    .map((cat) => ({
      ...cat,
      verbs: cat.verbs.filter((v) => v.toLowerCase().includes(search.toLowerCase())),
    }))
    .filter((cat) => cat.verbs.length > 0);

  return (
    <AppShell>
      <PageContainer>
        <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-200">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-text-primary">
              Action Verbs Dictionary
            </h1>
            <p className="text-sm text-text-secondary mt-1">
              Elevate your resume by replacing weak or passive language with strong, result-driven
              action verbs. Click any verb to copy it instantly.
            </p>
          </div>

          <SectionCard>
            <TextField
              id="verb-search"
              label="Search Action Verbs"
              value={search}
              onChange={setSearch}
              placeholder="e.g. Lead, Manage, Build..."
            />
          </SectionCard>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredCategories.map((cat, idx) => (
              <SectionCard key={idx} title={cat.title} description={cat.desc}>
                <div className="flex flex-wrap gap-2 pt-2">
                  {cat.verbs.map((verb) => (
                    <button
                      key={verb}
                      onClick={() => handleCopy(verb)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 bg-accent/5 border border-accent/15 text-accent rounded text-xs font-bold hover:bg-accent/15 active:scale-95 transition-all cursor-pointer select-none"
                      title="Click to copy"
                    >
                      {verb}
                      {copiedVerb === verb && <Check className="h-3 w-3 text-success" />}
                    </button>
                  ))}
                </div>
              </SectionCard>
            ))}

            {filteredCategories.length === 0 && (
              <div className="col-span-full text-center py-10 text-text-secondary text-xs bg-surface border border-dashed border-border rounded-lg">
                No action verbs matched your search. Try a different word.
              </div>
            )}
          </div>

          <p className="text-center text-xs text-text-secondary pb-4">
            {search.trim() === ""
              ? `${categories.reduce((acc, c) => acc + c.verbs.length, 0)} total action verbs across ${categories.length} categories`
              : `${filteredCategories.reduce((acc, c) => acc + c.verbs.length, 0)} matching verbs found`}
          </p>
        </div>
      </PageContainer>
    </AppShell>
  );
}
export const dynamic = "force-dynamic";
