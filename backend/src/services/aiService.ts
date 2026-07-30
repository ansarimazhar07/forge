import { SYSTEM_PROMPT } from "./prompts";

export async function callAiApi(prompt: string, provider: string = "gemini", customApiKey?: string) {
  const apiKey =
    customApiKey ||
    (provider === "openai"
      ? process.env.OPENAI_API_KEY
      : process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY);

  if (!apiKey) {
    throw new Error(
      `No API Key found for ${provider}. Please configure ${
        provider === "openai" ? "OPENAI_API_KEY" : "GEMINI_API_KEY"
      } in environment variables or pass customApiKey.`
    );
  }

  if (provider === "openai") {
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
      throw new Error(errorData?.error?.message || `OpenAI API returned status ${res.status}`);
    }

    const data = await res.json();
    return data?.choices?.[0]?.message?.content || "";
  } else {
    // Default Google Gemini API call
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
        return data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
      } else {
        const errorData = await res.json().catch(() => ({}));
        lastError = errorData?.error?.message || `Gemini API model ${model} returned status ${res.status}`;
      }
    }

    throw new Error(lastError || "Failed to generate content with Gemini API");
  }
}
