import { Router, Request, Response } from "express";
import { callAiApi } from "../services/aiService";
import { buildBulletOptimizerPrompt } from "../services/prompts";

export const bulletsRouter = Router();

bulletsRouter.post("/optimize", async (req: Request, res: Response) => {
  try {
    const { bullet, targetRole, provider, customApiKey } = req.body;
    if (!bullet) {
      return res.status(400).json({ success: false, error: "Bullet text is required" });
    }

    const prompt = buildBulletOptimizerPrompt({ bullet, targetRole });
    const text = await callAiApi(prompt, provider, customApiKey);

    const cleaned = text.replace(/^```json\s*/i, "").replace(/^```\s*/, "").replace(/```$/, "").trim();
    const parsed = JSON.parse(cleaned);

    return res.json({ success: true, data: parsed });
  } catch (error: any) {
    return res.status(500).json({ success: false, error: error.message || "Failed to optimize bullet" });
  }
});
