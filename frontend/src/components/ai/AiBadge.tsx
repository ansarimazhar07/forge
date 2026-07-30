"use client";

import React, { useState, useEffect } from "react";
import { Sparkles, Settings } from "lucide-react";
import { getStoredAiConfig, AiConfig } from "src/lib/ai/aiService";
import { AiSettingsModal } from "./AiSettingsModal";

interface AiBadgeProps {
  className?: string;
}

export const AiBadge: React.FC<AiBadgeProps> = ({ className = "" }) => {
  const [config, setConfig] = useState<AiConfig>({ provider: "gemini", apiKey: "", enabled: true });
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    setConfig(getStoredAiConfig());
  }, [isModalOpen]);

  return (
    <>
      <div className={`inline-flex items-center gap-2 ${className}`}>
        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-accent/10 border border-accent/20 text-accent hover:bg-accent/20 transition-all cursor-pointer shadow-sm group"
          title="Click to configure AI provider and key"
        >
          <Sparkles className="h-3.5 w-3.5 animate-pulse text-accent" />
          <span>AI {config.provider === "openai" ? "OpenAI" : "Gemini"}</span>
          <Settings className="h-3 w-3 opacity-60 group-hover:opacity-100 transition-opacity ml-0.5" />
        </button>
      </div>

      <AiSettingsModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
};
