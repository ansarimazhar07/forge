import { Router, Request, Response } from "express";
import { callAiApi } from "../services/aiService";
import { buildSkillsPrompt } from "../services/prompts";

export const skillsRouter = Router();

skillsRouter.post("/generate", async (req: Request, res: Response) => {
  try {
    const prompt = buildSkillsPrompt(req.body);
    const text = await callAiApi(prompt, req.body.provider, req.body.customApiKey);
    const cleaned = text.replace(/^```json\s*/i, "").replace(/^```\s*/, "").replace(/```$/, "").trim();
    const parsed = JSON.parse(cleaned);
    return res.json({ success: true, data: parsed });
  } catch (error: any) {
    return res.status(500).json({ success: false, error: error.message || "Failed to generate skills" });
  }
});
