import { Router, Request, Response } from "express";
import { callAiApi } from "../services/aiService";
import { buildGrammarPrompt } from "../services/prompts";

export const grammarRouter = Router();

grammarRouter.post("/check", async (req: Request, res: Response) => {
  try {
    const prompt = buildGrammarPrompt(req.body);
    const text = await callAiApi(prompt, req.body.provider, req.body.customApiKey);
    const cleaned = text.replace(/^```json\s*/i, "").replace(/^```\s*/, "").replace(/```$/, "").trim();
    const parsed = JSON.parse(cleaned);
    return res.json({ success: true, data: parsed });
  } catch (error: any) {
    return res.status(500).json({ success: false, error: error.message || "Failed to check grammar" });
  }
});
