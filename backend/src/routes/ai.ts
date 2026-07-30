import { Router, Request, Response } from "express";
import { callAiApi } from "../services/aiService";

export const aiRouter = Router();

aiRouter.post("/", async (req: Request, res: Response) => {
  try {
    const { prompt, action, provider = "gemini", customApiKey } = req.body;

    if (!prompt) {
      return res.status(400).json({ success: false, error: "Prompt is required" });
    }

    const text = await callAiApi(prompt, provider, customApiKey);

    return res.json({
      success: true,
      text,
      provider,
      action,
    });
  } catch (error: any) {
    console.error("Backend AI Route Error:", error);
    return res.status(500).json({
      success: false,
      error: error.message || "Internal server error in AI route",
    });
  }
});
