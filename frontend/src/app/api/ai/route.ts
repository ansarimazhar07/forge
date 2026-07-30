import { NextRequest, NextResponse } from "next/server";
import { SYSTEM_PROMPT } from "src/lib/ai/prompts";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { prompt, action, provider = "gemini", customApiKey } = body;

    if (!prompt) {
      return NextResponse.json({ success: false, error: "Prompt is required" }, { status: 400 });
    }

    // Determine API Key
    const apiKey =
      customApiKey ||
      (provider === "openai"
        ? process.env.OPENAI_API_KEY
        : process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY);

    if (!apiKey) {
      return NextResponse.json(
        {
          success: false,
          error: `No API Key found for ${provider}. Please configure ${
            provider === "openai" ? "OPENAI_API_KEY" : "GEMINI_API_KEY"
          } in environment variables or enter your key in AI Settings.`,
        },
        { status: 400 }
      );
    }

    if (provider === "openai") {
      // OpenAI API call
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [
            { role: "system", content: SYSTEM_PROMPT },
            { role: "user", content: prompt },
          ],
          temperature: 0.7,
        }),
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        return NextResponse.json(
          { success: false, error: errorData?.error?.message || `OpenAI API returned status ${res.status}` },
          { status: res.status }
        );
      }

      const data = await res.json();
      const text = data?.choices?.[0]?.message?.content || "";

      return NextResponse.json({
        success: true,
        text,
        provider: "openai",
        action,
      });
    } else {
      // Default: Google Gemini API call
      const modelsToTry = ["gemini-2.5-flash", "gemini-1.5-flash", "gemini-pro"];
      let lastError = "";

      for (const model of modelsToTry) {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

        const res = await fetch(url, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            contents: [
              {
                role: "user",
                parts: [{ text: `${SYSTEM_PROMPT}\n\nTask:\n${prompt}` }],
              },
            ],
            generationConfig: {
              temperature: 0.7,
            },
          }),
        });

        if (res.ok) {
          const data = await res.json();
          const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
          return NextResponse.json({
            success: true,
            text,
            provider: "gemini",
            model,
            action,
          });
        } else {
          const errorData = await res.json().catch(() => ({}));
          lastError = errorData?.error?.message || `Gemini API model ${model} returned status ${res.status}`;
        }
      }

      return NextResponse.json(
        { success: false, error: lastError || "Failed to generate content with Gemini API" },
        { status: 500 }
      );
    }
  } catch (error: any) {
    console.error("AI API Endpoint Error:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Internal Server Error in AI API route" },
      { status: 500 }
    );
  }
}
