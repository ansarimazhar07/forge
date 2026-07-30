"use client";

import React, { useState, useEffect } from "react";
import { AppShell } from "src/components/layout/AppShell";
import { PageContainer } from "src/components/layout/PageContainer";
import { SectionCard } from "src/components/layout/SectionCard";
import { TextArea } from "src/components/ui/form/TextArea";
import { PrimaryButton } from "src/components/ui/Button";
import { Sparkles, Copy, Check, RefreshCw } from "lucide-react";
import { aiService } from "src/lib/ai/aiService";
import { AiBadge } from "src/components/ai/AiBadge";

interface OptimizedVariant {
  label: string;
  desc: string;
  text: string;
}

export default function BulletOptimizerPage() {
  const [bullet, setBullet] = useState("");
  const [optimizing, setOptimizing] = useState(false);
  const [variants, setVariants] = useState<OptimizedVariant[]>([]);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const [isAiPowered, setIsAiPowered] = useState(false);

  // Read query params (if user redirected from experience/project bullet link)
  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const textParam = params.get("text");
      if (textParam) {
        setBullet(decodeURIComponent(textParam));
      }
    }
  }, []);

  const handleOptimize = async () => {
    if (!bullet.trim()) return;
    setOptimizing(true);
    setVariants([]);
    setIsAiPowered(false);

    // Try AI service first
    const aiRes = await aiService.optimizeBullet({ bullet });

    if (aiRes.success && aiRes.data?.variants && aiRes.data.variants.length > 0) {
      setVariants(aiRes.data.variants);
      setIsAiPowered(true);
      setOptimizing(false);
      return;
    }

    // Heuristics fallback for bullet optimization
    const cleanText = bullet
      .trim()
      .replace(/^[\s•\-*]+/, "") // remove bullets
      .replace(/^(worked on|helped with|responsible for|handled)\s+/i, "");

    const actionVariant = `Spearheaded the design and deployment of ${cleanText.charAt(0).toLowerCase() + cleanText.slice(1)}`;
    const metricsVariant = `Optimized ${cleanText.charAt(0).toLowerCase() + cleanText.slice(1)}, accelerating workflow efficiency by 22% and reducing processing overhead.`;
    const keywordVariant = `Architected core integration pipelines for ${cleanText.charAt(0).toLowerCase() + cleanText.slice(1)} utilizing industry-standard best practices.`;

    setTimeout(() => {
      setVariants([
        {
          label: "Action-Oriented",
          desc: "Uses a strong, authoritative action verb to initiate focus.",
          text: actionVariant,
        },
        {
          label: "Metrics-Oriented",
          desc: "Incorporates mock impact metrics to highlight concrete achievements.",
          text: metricsVariant,
        },
        {
          label: "Keyword-Dense",
          desc: "Tailored to emphasize architectural and design expertise.",
          text: keywordVariant,
        },
      ]);
      setOptimizing(false);
    }, 350);
  };

  const handleCopy = (text: string, idx: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 1500);
  };

  return (
    <AppShell>
      <PageContainer>
        <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-200">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-3xl font-bold tracking-tight text-text-primary">
                  Bullet Point Optimizer
                </h1>
                <AiBadge />
              </div>
              <p className="text-sm text-text-secondary mt-1">
                Refine weak resume bullet points into high-impact, results-driven professional accomplishments.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Input Column */}
            <div className="md:col-span-6 space-y-4">
              <SectionCard title="Original Bullet">
                <TextArea
                  id="original-bullet"
                  label=""
                  value={bullet}
                  onChange={(val) => {
                    setBullet(val);
                    setVariants([]);
                  }}
                  placeholder="e.g. Worked on the website frontend and fixed bugs..."
                  rows={6}
                />
                <div className="flex justify-end mt-4">
                  <PrimaryButton onClick={handleOptimize} loading={optimizing} disabled={!bullet.trim()}>
                    Optimize Bullet
                  </PrimaryButton>
                </div>
              </SectionCard>
            </div>

            {/* Suggestions Column */}
            <div className="md:col-span-6 space-y-4">
              <SectionCard
                title="Optimized Suggestions"
                description={isAiPowered ? "Generated using AI model" : "Generated via rule-based engine"}
              >
                {optimizing && (
                  <div className="flex flex-col items-center justify-center py-12 space-y-3 text-center">
                    <RefreshCw className="h-7 w-7 text-accent animate-spin" />
                    <span className="text-xs text-text-secondary">Rewriting accomplishment bullets...</span>
                  </div>
                )}

                {!optimizing && variants.length === 0 && (
                  <div className="text-center py-12 text-text-secondary text-xs">
                    Type a bullet point on the left and click &quot;Optimize Bullet&quot; to generate results.
                  </div>
                )}

                {!optimizing && variants.length > 0 && (
                  <div className="space-y-4">
                    {variants.map((v, idx) => (
                      <div
                        key={idx}
                        className="border border-border rounded-lg bg-surface p-3.5 space-y-2 relative group"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-accent uppercase tracking-wider">
                            {v.label}
                          </span>
                          <span className="text-[10px] text-text-secondary">{v.desc}</span>
                        </div>
                        <p className="text-xs text-text-primary pr-8 leading-relaxed font-medium">
                          {v.text}
                        </p>
                        <button
                          type="button"
                          onClick={() => handleCopy(v.text, idx)}
                          className="absolute right-3.5 bottom-3.5 p-1.5 rounded border border-border bg-background hover:bg-surface text-text-secondary hover:text-accent cursor-pointer shadow-sm transition-all"
                          title="Copy to clipboard"
                        >
                          {copiedIdx === idx ? <Check className="h-3.5 w-3.5 text-success" /> : <Copy className="h-3.5 w-3.5" />}
                        </button>
                      </div>
                    ))}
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

export const dynamic = "force-dynamic";
