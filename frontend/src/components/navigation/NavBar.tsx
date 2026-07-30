"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, Sparkles, Moon, Sun } from "lucide-react";
import { PageContainer } from "../layout/PageContainer";
import { useUiStore } from "src/store/uiStore";
import { storage } from "src/lib/storage";

export const NavBar: React.FC = () => {
  const pathname = usePathname();
  const [isToolsOpen, setIsToolsOpen] = useState(false);
  const { isMobileMenuOpen, toggleMobileMenu, setMobileMenuOpen } = useUiStore();
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    // Initial load of dark mode setting
    const prefs = storage.getPreferences();
    setDarkMode(prefs.darkMode);
    if (prefs.darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const toggleDarkMode = () => {
    const nextDark = !darkMode;
    setDarkMode(nextDark);
    const prefs = storage.getPreferences();
    storage.savePreferences({ ...prefs, darkMode: nextDark });
    if (nextDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  const navLinks = [
    { name: "Builder", href: "/builder" },
    { name: "Templates", href: "/templates" },
    { name: "ATS Checker", href: "/ats-checker" },
    { name: "Cover Letter", href: "/cover-letter-builder" },
    { name: "Blog", href: "/blog" },
  ];

  const toolsLinks = [
    { name: "Keyword Matcher", href: "/keyword-matcher" },
    { name: "Grammar Checker", href: "/grammar-checker" },
    { name: "Summary Generator", href: "/resume-summary-generator" },
    { name: "Skills Generator", href: "/skills-generator" },
    { name: "Bullet Optimizer", href: "/bullet-optimizer" },
    { name: "Action Verbs", href: "/action-verbs" },
    { name: "LinkedIn Tools", href: "/linkedin-tools" },
  ];

  const isActive = (href: string) => pathname === href;

  return (
    <header className="sticky top-0 z-50 bg-background/85 backdrop-blur-md border-b border-border transition-colors duration-200">
      <PageContainer>
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2" onClick={() => setMobileMenuOpen(false)}>
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-white font-black text-xl shadow-md shadow-accent/20">
              F
            </div>
            <span className="text-xl font-bold tracking-tight text-text-primary">
              Resume<span className="text-accent">Forge</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-accent ${
                  isActive(link.href) ? "text-accent font-semibold" : "text-text-secondary"
                }`}
              >
                {link.name}
              </Link>
            ))}

            {/* Tools Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsToolsOpen(!isToolsOpen)}
                className={`flex items-center gap-1 text-sm font-medium transition-colors hover:text-accent text-text-secondary ${
                  isToolsOpen ? "text-accent" : ""
                }`}
              >
                Tools <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${isToolsOpen ? "rotate-180" : ""}`} />
              </button>
              {isToolsOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setIsToolsOpen(false)} />
                  <div className="absolute right-0 mt-2 w-56 origin-top-right rounded-md border border-border bg-background p-2 shadow-lg ring-1 ring-black/5 focus:outline-none z-20">
                    <div className="px-3 py-1.5 text-xs font-semibold text-text-secondary uppercase tracking-wider flex items-center gap-1 border-b border-border mb-1">
                      <Sparkles className="h-3 w-3 text-accent" /> AI & Optimizer Suite
                    </div>
                    {toolsLinks.map((tool) => (
                      <Link
                        key={tool.href}
                        href={tool.href}
                        onClick={() => setIsToolsOpen(false)}
                        className={`block px-3 py-2 text-sm rounded-md transition-colors hover:bg-surface hover:text-accent ${
                          isActive(tool.href) ? "bg-surface text-accent font-medium" : "text-text-secondary"
                        }`}
                      >
                        {tool.name}
                      </Link>
                    ))}
                  </div>
                </>
              )}
            </div>
          </nav>

          {/* Action Area */}
          <div className="flex items-center gap-3">
            {/* Theme Toggle */}
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg border border-border bg-surface text-text-secondary hover:text-accent hover:border-accent/30 transition-all shadow-sm"
              aria-label="Toggle Dark Mode"
            >
              {darkMode ? <Sun className="h-4.5 w-4.5 text-amber-500" /> : <Moon className="h-4.5 w-4.5" />}
            </button>

            {/* CTA Button */}
            <Link
              href="/builder"
              className="hidden sm:inline-flex items-center justify-center rounded-md bg-accent px-4 py-2 text-sm font-semibold text-white shadow-md hover:bg-accent-hover transition-all duration-150 hover:shadow-accent/20"
            >
              Create Free
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              onClick={toggleMobileMenu}
              className="p-2 md:hidden text-text-secondary hover:text-text-primary"
              aria-expanded={isMobileMenuOpen}
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </PageContainer>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-background shadow-lg absolute left-0 right-0 p-4 space-y-4 animate-in fade-in slide-in-from-top-4 duration-150">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-3 py-2 text-base font-medium rounded-md hover:bg-surface hover:text-accent transition-colors ${
                  isActive(link.href) ? "bg-surface text-accent font-semibold" : "text-text-secondary"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="border-t border-border pt-3">
            <div className="px-3 pb-2 text-xs font-semibold text-text-secondary uppercase tracking-wider flex items-center gap-1">
              <Sparkles className="h-3 w-3 text-accent" /> AI & Optimizer Suite
            </div>
            <div className="grid grid-cols-2 gap-1 pl-1">
              {toolsLinks.map((tool) => (
                <Link
                  key={tool.href}
                  href={tool.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-2.5 py-2 text-sm rounded-md hover:bg-surface hover:text-accent transition-colors ${
                    isActive(tool.href) ? "bg-surface text-accent font-medium" : "text-text-secondary"
                  }`}
                >
                  {tool.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="border-t border-border pt-3">
            <Link
              href="/builder"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full inline-flex items-center justify-center rounded-md bg-accent py-2.5 text-sm font-semibold text-white shadow-md hover:bg-accent-hover"
            >
              Create Free Resume
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
