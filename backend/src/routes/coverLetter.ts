import { Router, Request, Response } from "express";
import { callAiApi } from "../services/aiService";
import { buildCoverLetterPrompt } from "../services/prompts";

export const coverLetterRouter = Router();

coverLetterRouter.post("/generate", async (req: Request, res: Response) => {
  try {
    const prompt = buildCoverLetterPrompt(req.body);
    const text = await callAiApi(prompt, req.body.provider, req.body.customApiKey);
    return res.json({ success: true, text });
  } catch (error: any) {
    return res.status(500).json({ success: false, error: error.message || "Failed to generate cover letter" });
  }
});
