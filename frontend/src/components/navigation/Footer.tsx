import React from "react";
import Link from "next/link";
import { PageContainer } from "../layout/PageContainer";
import { Heart, Code, Lock, ShieldCheck } from "lucide-react";

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const columns = [
    {
      title: "Builder Suite",
      links: [
        { name: "Resume Builder", href: "/builder" },
        { name: "Templates Gallery", href: "/templates" },
        { name: "Resume Examples", href: "/examples" },
        { name: "Site Search", href: "/search" },
      ],
    },
    {
      title: "AI & Optimizers",
      links: [
        { name: "ATS Score Checker", href: "/ats-checker" },
        { name: "Keyword Matcher", href: "/keyword-matcher" },
        { name: "Grammar Checker", href: "/grammar-checker" },
        { name: "Bullet Optimizer", href: "/bullet-optimizer" },
      ],
    },
    {
      title: "Career Tools",
      links: [
        { name: "Cover Letter Builder", href: "/cover-letter-builder" },
        { name: "Skills Generator", href: "/skills-generator" },
        { name: "Summary Generator", href: "/resume-summary-generator" },
        { name: "Action Verbs List", href: "/action-verbs" },
        { name: "LinkedIn Profile Tools", href: "/linkedin-tools" },
      ],
    },
    {
      title: "Forge Project",
      links: [
        { name: "Resources Blog", href: "/blog" },
        { name: "About ResumeForge", href: "/#about" },
        { name: "Privacy Policy", href: "/#privacy" },
      ],
    },
  ];

  return (
    <footer className="mt-auto bg-surface border-t border-border py-12 md:py-16 transition-colors duration-200">
      <PageContainer>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 pb-12 border-b border-border">
          {columns.map((col, idx) => (
            <div key={idx} className="flex flex-col space-y-4">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-text-primary">
                {col.title}
              </h3>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-text-secondary hover:text-accent transition-colors duration-150"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start space-y-2">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded bg-accent text-white font-black text-sm">
                F
              </div>
              <span className="text-lg font-bold tracking-tight text-text-primary">
                Resume<span className="text-accent">Forge</span>
              </span>
            </div>
            <p className="text-xs text-text-secondary text-center md:text-left mt-1">
              &copy; {currentYear} ResumeForge. Open source, SaaS-free, client-first.
            </p>
          </div>

          {/* Privacy & Trust Strips */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-text-secondary">
            <div className="flex items-center gap-1.5 bg-background border border-border px-3 py-1.5 rounded-full shadow-sm">
              <Lock className="h-3.5 w-3.5 text-accent" />
              <span>Zero Account Needed</span>
            </div>
            <div className="flex items-center gap-1.5 bg-background border border-border px-3 py-1.5 rounded-full shadow-sm">
              <ShieldCheck className="h-3.5 w-3.5 text-success" />
              <span>100% Client-Side Privacy</span>
            </div>
            <a
              href="https://github.com/nextjs/create-next-app"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-accent transition-colors"
            >
              <Code className="h-4 w-4" />
              <span>Open Source</span>
            </a>
          </div>
        </div>

        <div className="mt-8 text-center text-[10px] text-text-secondary flex items-center justify-center gap-1">
          Made with <Heart className="h-3 w-3 text-red-500 fill-red-500" /> for job seekers everywhere.
        </div>
      </PageContainer>
    </footer>
  );
};
