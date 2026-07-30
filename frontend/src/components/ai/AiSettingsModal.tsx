"use client";

import React, { useState, useEffect } from "react";
import { Sparkles, Key, Check, X, ShieldCheck, AlertTriangle } from "lucide-react";
import { getStoredAiConfig, saveAiConfig, AiProvider, AiConfig } from "src/lib/ai/aiService";
import { PrimaryButton, SecondaryButton } from "src/components/ui/Button";

interface AiSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AiSettingsModal: React.FC<AiSettingsModalProps> = ({ isOpen, onClose }) => {
  const [config, setConfig] = useState<AiConfig>({ provider: "gemini", apiKey: "", enabled: true });
  const [savedSuccess, setSavedSuccess] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setConfig(getStoredAiConfig());
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSave = () => {
    saveAiConfig(config);
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      onClose();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-surface border border-border rounded-xl shadow-2xl max-w-md w-full p-6 space-y-6 overflow-hidden relative">
        <div className="flex items-center justify-between border-b border-border pb-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-accent/10 text-accent">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-text-primary">AI API Settings</h2>
              <p className="text-xs text-text-secondary">Configure provider and key for optimized results</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-text-secondary hover:text-text-primary p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-4">
          {/* Provider Selector */}
          <div>
            <label className="block text-xs font-semibold text-text-primary mb-1.5">
              AI API Provider
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setConfig({ ...config, provider: "gemini" })}
                className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg border text-xs font-semibold transition-all ${
                  config.provider === "gemini"
                    ? "border-accent bg-accent/10 text-accent"
                    : "border-border text-text-secondary hover:border-text-secondary"
                }`}
              >
                <span>Google Gemini</span>
              </button>

              <button
                type="button"
                onClick={() => setConfig({ ...config, provider: "openai" })}
                className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg border text-xs font-semibold transition-all ${
                  config.provider === "openai"
                    ? "border-accent bg-accent/10 text-accent"
                    : "border-border text-text-secondary hover:border-text-secondary"
                }`}
              >
                <span>OpenAI</span>
              </button>
            </div>
          </div>

          {/* Custom API Key input */}
          <div>
            <label className="block text-xs font-semibold text-text-primary mb-1.5">
              Custom API Key <span className="font-normal text-text-secondary">(Optional)</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-text-secondary">
                <Key className="h-4 w-4" />
              </div>
              <input
                type="password"
                value={config.apiKey}
                onChange={(e) => setConfig({ ...config, apiKey: e.target.value })}
                placeholder={
                  config.provider === "gemini"
                    ? "AIzaSy... (Leave empty to use server key)"
                    : "sk-... (Leave empty to use server key)"
                }
                className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-accent text-text-primary placeholder:text-text-secondary/50"
              />
            </div>
            <p className="text-[11px] text-text-secondary mt-1.5 flex items-center gap-1">
              <ShieldCheck className="h-3.5 w-3.5 text-success" />
              Keys are encrypted in browser local storage and never logged.
            </p>
          </div>

          {/* Enable AI Toggle */}
          <div className="flex items-center justify-between py-2 border-t border-border">
            <div>
              <span className="text-xs font-semibold text-text-primary block">Enable AI Engine</span>
              <span className="text-[11px] text-text-secondary">
                When disabled, Forge uses fast rule-based heuristics.
              </span>
            </div>
            <input
              type="checkbox"
              checked={config.enabled}
              onChange={(e) => setConfig({ ...config, enabled: e.target.checked })}
              className="h-4 w-4 text-accent rounded border-border focus:ring-accent accent-accent"
            />
          </div>
        </div>

        {/* Footer actions */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-border">
          <SecondaryButton onClick={onClose}>Cancel</SecondaryButton>
          <PrimaryButton onClick={handleSave} disabled={savedSuccess}>
            {savedSuccess ? (
              <span className="flex items-center gap-1.5">
                <Check className="h-4 w-4" /> Saved!
              </span>
            ) : (
              "Save Settings"
            )}
          </PrimaryButton>
        </div>
      </div>
    </div>
  );
};
