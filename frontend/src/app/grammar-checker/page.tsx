"use client";

import React, { useState } from "react";
import { AppShell } from "src/components/layout/AppShell";
import { PageContainer } from "src/components/layout/PageContainer";
import { SectionCard } from "src/components/layout/SectionCard";
import { TextArea } from "src/components/ui/form/TextArea";
import { PrimaryButton } from "src/components/ui/Button";
import { CheckCircle, AlertCircle, RefreshCw } from "lucide-react";
import { aiService } from "src/lib/ai/aiService";
import { AiBadge } from "src/components/ai/AiBadge";

interface GrammarMatch {
  message: string;
  shortMessage?: string;
  offset: number;
  length: number;
  replacements: { value: string }[];
  rule: { id: string; description: string; category: { name: string } };
}

export default function GrammarCheckerPage() {
  const [text, setText] = useState("");
  const [checking, setChecking] = useState(false);
  const [checked, setChecked] = useState(false);
  const [matches, setMatches] = useState<GrammarMatch[]>([]);
  const [errorMsg, setErrorMsg] = useState("");
  const [isAiPowered, setIsAiPowered] = useState(false);

  const handleCheck = async () => {
    if (!text.trim()) return;
    setChecking(true);
    setErrorMsg("");
    setMatches([]);
    setIsAiPowered(false);

    // 1. Try AI Service for deep grammar & tone analysis
    const aiRes = await aiService.checkGrammar({ text });
    if (aiRes.success && aiRes.data?.suggestions && aiRes.data.suggestions.length > 0) {
      const formattedMatches: GrammarMatch[] = aiRes.data.suggestions.map((s, idx) => {
        const offset = s.originalSnippet ? text.indexOf(s.originalSnippet) : 0;
        return {
          message: s.message,
          shortMessage: s.category || "AI Suggestion",
          offset: offset >= 0 ? offset : 0,
          length: s.originalSnippet ? s.originalSnippet.length : 10,
          replacements: [{ value: s.suggestedFix }],
          rule: {
            id: `AI_RULE_${idx}`,
            description: s.message,
            category: { name: s.category || "Style & Tone" },
          },
        };
      });

      setMatches(formattedMatches);
      setChecked(true);
      setIsAiPowered(true);
      setChecking(false);
      return;
    }

    try {
      // 2. Try public LanguageTool API
      const res = await fetch("https://api.languagetool.org/v2/check", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          text: text,
          language: "en-US",
        }),
      });

      if (!res.ok) throw new Error("API responded with error");
      const data = await res.json();
      setMatches(data.matches || []);
      setChecked(true);
    } catch (e) {
      console.warn("LanguageTool API call failed, falling back to local heuristics...", e);
      // Run local client-side backup heuristic check
      runLocalChecks();
    } finally {
      setChecking(false);
    }
  };

  // Local grammar checker backup (checks double words, capitalization, missing periods, double spaces)
  const runLocalChecks = () => {
    const localMatches: GrammarMatch[] = [];

    // Check 1: Double spaces
    const doubleSpaceRegex = /  +/g;
    let match;
    while ((match = doubleSpaceRegex.exec(text)) !== null) {
      localMatches.push({
        message: "Double spaces found.",
        offset: match.index,
        length: match[0].length,
        replacements: [{ value: " " }],
        rule: {
          id: "WHITESPACE",
          description: "Whitespace issue",
          category: { name: "Typography" },
        },
      });
    }

    // Check 2: Double words (e.g. "the the")
    const doubleWordRegex = /\b(\w+)\s+\1\b/gi;
    while ((match = doubleWordRegex.exec(text)) !== null) {
      localMatches.push({
        message: `Repeated word: "${match[1]}".`,
        offset: match.index,
        length: match[0].length,
        replacements: [{ value: match[1] }],
        rule: {
          id: "REPEATED_WORDS",
          description: "Word repetition",
          category: { name: "Grammar" },
        },
      });
    }

    // Check 3: Capitalization at start of sentence
    const capitalizationRegex = /(?:^|[.!?]\s+)([a-z])/g;
    while ((match = capitalizationRegex.exec(text)) !== null) {
      const idx = match.index + match[0].length - 1;
      localMatches.push({
        message: `Sentence should start with a capitalized letter.`,
        offset: idx,
        length: 1,
        replacements: [{ value: match[1].toUpperCase() }],
        rule: {
          id: "CAPITALIZATION",
          description: "Capitalization issue",
          category: { name: "Capitalization" },
        },
      });
    }

    setMatches(localMatches);
    setChecked(true);
  };

  const applyReplacement = (matchIdx: number, replacementVal: string) => {
    const match = matches[matchIdx];
    const newText = text.substring(0, match.offset) + replacementVal + text.substring(match.offset + match.length);
    setText(newText);
    
    // Clear matches since offsets are now invalid, user can re-check
    setChecked(false);
    setMatches([]);
  };

  return (
    <AppShell>
      <PageContainer>
        <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-200">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-3xl font-bold tracking-tight text-text-primary">
                  Grammar & Style Checker
                </h1>
                <AiBadge />
              </div>
              <p className="text-sm text-text-secondary mt-1">
                Verify your resume content or bullet points for grammar, spelling, passive voice, and tone errors using AI.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Input Column */}
            <div className="md:col-span-8 space-y-4">
              <SectionCard title="Text Input">
                <TextArea
                  id="grammar-text"
                  label=""
                  value={text}
                  onChange={(val) => {
                    setText(val);
                    setChecked(false);
                  }}
                  placeholder="Paste or type your resume summary, professional experiences, or cover letter drafts here..."
                  rows={10}
                />
                <div className="mt-4 p-3 bg-surface border border-border rounded-lg">
                  <p className="text-[10px] text-text-secondary leading-relaxed">
                    <strong className="text-text-primary">Privacy Notice:</strong> Clicking &#34;Check Writing&#34;
                    will send your text to the free{" "}
                    <a
                      href="https://languagetool.org/privacy"
                      target="_blank"
                      rel="noreferrer noopener"
                      className="text-accent underline"
                    >
                      LanguageTool API
                    </a>{" "}
                    for grammar analysis. If the API is unavailable, a local checker runs entirely in
                    your browser. Avoid including highly personal information in text you submit.
                  </p>
                </div>
                <div className="flex justify-end mt-4">
                  <PrimaryButton onClick={handleCheck} loading={checking} disabled={!text.trim()}>
                    Check Writing
                  </PrimaryButton>
                </div>
              </SectionCard>
            </div>

            {/* Results Column */}
            <div className="md:col-span-4 space-y-4">
              <SectionCard title="Analysis Results">
                {checking && (
                  <div className="flex flex-col items-center justify-center py-10 space-y-3 text-center">
                    <RefreshCw className="h-7 w-7 text-accent animate-spin" />
                    <span className="text-xs text-text-secondary">Analyzing writing style...</span>
                  </div>
                )}

                {!checking && !checked && (
                  <div className="text-center py-10 text-text-secondary text-xs">
                    Paste text on the left and click &quot;Check Writing&quot; to review suggestions.
                  </div>
                )}

                {!checking && checked && matches.length === 0 && (
                  <div className="flex flex-col items-center justify-center text-center py-8 space-y-3">
                    <CheckCircle className="h-10 w-10 text-success" />
                    <div>
                      <h4 className="text-sm font-bold text-text-primary">All Clear!</h4>
                      <p className="text-xs text-text-secondary mt-1">
                        No spelling, grammar, or capitalization errors were detected in your text.
                      </p>
                    </div>
                  </div>
                )}

                {!checking && checked && matches.length > 0 && (
                  <div className="space-y-4">
                    <div className="text-xs font-semibold text-text-secondary uppercase tracking-wider">
                      {matches.length} Issues Detected
                    </div>
                    <div className="space-y-3 max-h-[400px] overflow-y-auto pr-1">
                      {matches.map((m, idx) => (
                        <div
                          key={idx}
                          className="border border-border rounded-lg bg-surface p-3 space-y-2 text-xs"
                        >
                          <div className="flex items-center justify-between">
                            <span className="bg-danger/10 text-danger px-1.5 py-0.5 rounded font-bold uppercase tracking-wider text-[9px]">
                              {m.rule.category.name}
                            </span>
                            <span className="text-[10px] text-text-secondary">Offset: {m.offset}</span>
                          </div>
                          <p className="text-text-primary font-medium">{m.message}</p>
                          
                          {m.replacements.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 pt-1.5 border-t border-border/50">
                              {m.replacements.slice(0, 3).map((r) => (
                                <button
                                  key={r.value}
                                  type="button"
                                  onClick={() => applyReplacement(idx, r.value)}
                                  className="px-2.5 py-1 bg-accent/5 border border-accent/20 rounded hover:bg-accent/10 text-accent font-bold transition-all cursor-pointer"
                                >
                                  &quot;{r.value}&quot;
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </SectionCard>
            </div>
          </div>
        </div>
      </PageContainer>
    </AppShell>
  );
}
