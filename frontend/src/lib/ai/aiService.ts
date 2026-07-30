/**
 * Client-side AI Service for Forge
 * Interacts with /api/ai endpoint, persists AI provider config,
 * and handles fallbacks.
 */

import {
  buildBulletOptimizerPrompt,
  buildCoverLetterPrompt,
  buildSummaryPrompt,
  buildSkillsPrompt,
  buildGrammarPrompt,
  buildKeywordMatcherPrompt,
  buildLinkedinPrompt,
  BulletOptimizationPromptInput,
  CoverLetterPromptInput,
  SummaryPromptInput,
  SkillsPromptInput,
  GrammarPromptInput,
  KeywordMatcherPromptInput,
  LinkedinPromptInput,
} from "./prompts";

export type AiProvider = "gemini" | "openai";

export interface AiConfig {
  provider: AiProvider;
  apiKey: string; // Optional custom API key
  enabled: boolean;
}

const AI_CONFIG_KEY = "resumeforge:ai_config";

export const getStoredAiConfig = (): AiConfig => {
  if (typeof window === "undefined") {
    return { provider: "gemini", apiKey: "", enabled: true };
  }
  try {
    const raw = localStorage.getItem(AI_CONFIG_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (e) {
    console.error("Failed to read AI config from localStorage", e);
  }
  return { provider: "gemini", apiKey: "", enabled: true };
};

export const saveAiConfig = (config: AiConfig): void => {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(AI_CONFIG_KEY, JSON.stringify(config));
  } catch (e) {
    console.error("Failed to save AI config to localStorage", e);
  }
};

interface AiApiResponse<T = any> {
  success: boolean;
  data?: T;
  rawText?: string;
  error?: string;
  isAiGenerated: boolean;
}

async function sendAiRequest<T>(prompt: string, action: string): Promise<AiApiResponse<T>> {
  const config = getStoredAiConfig();
  if (!config.enabled) {
    return { success: false, error: "AI is disabled by user configuration", isAiGenerated: false };
  }

  try {
    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL
      ? `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/ai`
      : "/api/ai";

    const res = await fetch(backendUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        prompt,
        action,
        provider: config.provider,
        customApiKey: config.apiKey || undefined,
      }),
    });

    if (!res.ok) {
      const errJson = await res.json().catch(() => ({}));
      return {
        success: false,
        error: errJson.error || `Server responded with status ${res.status}`,
        isAiGenerated: false,
      };
    }

    const result = await res.json();
    if (!result.success) {
      return { success: false, error: result.error, isAiGenerated: false };
    }

    // Try parsing structured JSON if expected
    if (result.text) {
      try {
        // Clean potential JSON markdown blocks ```json ... ```
        const cleaned = result.text
          .replace(/^```json\s*/i, "")
          .replace(/^```\s*/, "")
          .replace(/```$/, "")
          .trim();
        const parsed = JSON.parse(cleaned) as T;
        return {
          success: true,
          data: parsed,
          rawText: result.text,
          isAiGenerated: true,
        };
      } catch (e) {
        // If parsing fails, return raw text
        return {
          success: true,
          rawText: result.text,
          isAiGenerated: true,
        };
      }
    }

    return { success: false, error: "No output received from AI API", isAiGenerated: false };
  } catch (err: any) {
    return {
      success: false,
      error: err.message || "Network request to AI API failed",
      isAiGenerated: false,
    };
  }
}

export const aiService = {
  async optimizeBullet(input: BulletOptimizationPromptInput) {
    const prompt = buildBulletOptimizerPrompt(input);
    return sendAiRequest<{
      variants: Array<{ label: string; desc: string; text: string }>;
    }>(prompt, "optimize-bullet");
  },

  async generateCoverLetter(input: CoverLetterPromptInput) {
    const prompt = buildCoverLetterPrompt(input);
    return sendAiRequest<string>(prompt, "generate-cover-letter");
  },

  async generateSummary(input: SummaryPromptInput) {
    const prompt = buildSummaryPrompt(input);
    return sendAiRequest<{
      drafts: Array<{ style: string; text: string }>;
    }>(prompt, "generate-summary");
  },

  async generateSkills(input: SkillsPromptInput) {
    const prompt = buildSkillsPrompt(input);
    return sendAiRequest<{
      categories: Array<{ category: string; items: string[] }>;
    }>(prompt, "generate-skills");
  },

  async checkGrammar(input: GrammarPromptInput) {
    const prompt = buildGrammarPrompt(input);
    return sendAiRequest<{
      suggestions: Array<{
        message: string;
        originalSnippet: string;
        suggestedFix: string;
        category: string;
      }>;
    }>(prompt, "check-grammar");
  },

  async matchKeywords(input: KeywordMatcherPromptInput) {
    const prompt = buildKeywordMatcherPrompt(input);
    return sendAiRequest<{
      atsScore: number;
      missingKeywords: string[];
      matchedKeywords: string[];
      suggestions: Array<{ type: string; title: string; detail: string }>;
    }>(prompt, "match-keywords");
  },

  async generateLinkedin(input: LinkedinPromptInput) {
    const prompt = buildLinkedinPrompt(input);
    return sendAiRequest<{
      headlines: string[];
      aboutSection: string;
      connectionNote: string;
    }>(prompt, "generate-linkedin");
  },
};
