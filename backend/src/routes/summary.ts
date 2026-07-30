import { Router, Request, Response } from "express";
import { callAiApi } from "../services/aiService";
import { buildSummaryPrompt } from "../services/prompts";

export const summaryRouter = Router();

summaryRouter.post("/generate", async (req: Request, res: Response) => {
  try {
    const prompt = buildSummaryPrompt(req.body);
    const text = await callAiApi(prompt, req.body.provider, req.body.customApiKey);
    const cleaned = text.replace(/^```json\s*/i, "").replace(/^```\s*/, "").replace(/```$/, "").trim();
    const parsed = JSON.parse(cleaned);
    return res.json({ success: true, data: parsed });
  } catch (error: any) {
    return res.status(500).json({ success: false, error: error.message || "Failed to generate summary" });
  }
});
