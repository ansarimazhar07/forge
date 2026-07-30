"use client";

import React, { useState } from "react";
import { SectionCard } from "./layout/SectionCard";
import { TextField } from "./ui/form/TextField";
import Link from "next/link";
import { Search, ArrowRight } from "lucide-react";

export const SearchContainer: React.FC = () => {
  const [query, setQuery] = useState("");

  const items = [
    { name: "Resume Builder", desc: "Our main section-by-section resume drafting tool with live client previews.", href: "/builder" },
    { name: "Templates Gallery", desc: "Select or switch layout settings including Standard, Modern, and Creative profiles.", href: "/templates" },
    { name: "ATS Score Checker", desc: "Analyze structural compliance, header labels, contact detail blocks, and file formats.", href: "/ats-checker" },
    { name: "Keyword Matcher", desc: "Check resume keyword density and match requirements from target job posts.", href: "/keyword-matcher" },
    { name: "Grammar & Style Checker", desc: "Proofread resume texts for whitespace, repeated words, capitalization, and punctuation.", href: "/grammar-checker" },
    { name: "Cover Letter Builder", desc: "Generate tailored cover letters pulling details from active drafts.", href: "/cover-letter-builder" },
    { name: "Bullet Point Optimizer", desc: "In-app optimizer rewriting accomplishments with active verbs and impact metrics.", href: "/bullet-optimizer" },
    { name: "Action Verbs Dictionary", desc: "A dictionary listing strong action verbs categorized by career domain.", href: "/action-verbs" },
    { name: "LinkedIn Profile Tools", desc: "Optimizer checklist and headlines builder to elevate LinkedIn ranking.", href: "/linkedin-tools" },
    { name: "Blog: Career Advice", desc: "Professional guides detailing ATS scanner behaviors and resume templates guidance.", href: "/blog" },
  ];

  const results = items.filter(
    (item) =>
      item.name.toLowerCase().includes(query.toLowerCase()) ||
      item.desc.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <SectionCard>
        <TextField
          id="search-query"
          label="Enter keyword"
          value={query}
          onChange={setQuery}
          placeholder="e.g. Optimizer, ATS, Cover Letter..."
        />
      </SectionCard>

      <div className="space-y-4">
        {query.trim() && results.map((item, idx) => (
          <div
            key={idx}
            className="border border-border bg-surface rounded-lg p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-accent/20 transition-all duration-150 animate-in fade-in"
          >
            <div>
              <h4 className="text-sm font-bold text-text-primary flex items-center gap-1.5">
                <Search className="h-4 w-4 text-accent" /> {item.name}
              </h4>
              <p className="text-xs text-text-secondary mt-1 leading-relaxed max-w-2xl">
                {item.desc}
              </p>
            </div>
            <Link
              href={item.href}
              className="inline-flex items-center justify-center rounded bg-accent/5 border border-accent/20 px-3 py-1.5 text-xs font-bold text-accent hover:bg-accent/15 transition-all shrink-0 cursor-pointer"
            >
              Open Page <ArrowRight className="h-3.5 w-3.5 ml-1" />
            </Link>
          </div>
        ))}

        {query.trim() && results.length === 0 && (
          <div className="text-center py-10 text-text-secondary text-xs bg-surface border border-dashed border-border rounded-lg">
            No tools or pages matched &quot;{query}&quot;. Try search keywords like &quot;Builder&quot; or &quot;Checker&quot;.
          </div>
        )}

        {!query.trim() && (
          <div className="text-center py-10 text-text-secondary text-xs bg-surface border border-dashed border-border rounded-lg">
            Type a query above to explore ResumeForge.
          </div>
        )}
      </div>
    </div>
  );
};
export default SearchContainer;
