import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { message } = await req.json();
    if (!message || !message.trim()) {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      );
    }

    const apiKey = (
      process.env.GEMINI_API_KEY ||
      process.env.NEXT_PUBLIC_GEMINI_API_KEY ||
      ""
    ).trim();

    if (!apiKey) {
      return NextResponse.json(
        { error: "Gemini API key is not configured on the server." },
        { status: 500 }
      );
    }

    const isVertexExpressKey = apiKey.startsWith("AQ.");
    const modelsToTry = ["gemini-2.5-flash", "gemini-2.0-flash"];

    const payload = {
      contents: [
        {
          role: "user",
          parts: [
            {
              text: `You are VitaCare Hub's helpful AI Health Assistant. Provide clear, empathetic, well-structured general health guidance and remind users to consult a verified doctor for medical diagnosis or emergencies.\n\nUser question: ${message}`,
            },
          ],
        },
      ],
    };

    let lastError = "Failed to get response from Gemini AI.";
    let lastStatus = 500;

    for (const model of modelsToTry) {
      const endpoint = isVertexExpressKey
        ? `https://aiplatform.googleapis.com/v1/publishers/google/models/${model}:generateContent?key=${encodeURIComponent(
            apiKey
          )}`
        : `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(
            apiKey
          )}`;

      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.ok) {
        const reply =
          data?.candidates?.[0]?.content?.parts?.[0]?.text ||
          "I could not generate a response right now. Please try again.";
        return NextResponse.json({ text: reply });
      }

      lastStatus = response.status;
      lastError = data?.error?.message || lastError;
      if (response.status !== 404) {
        break;
      }
    }

    return NextResponse.json({ error: lastError }, { status: lastStatus });
  } catch (err) {
    console.error("POST /api/ask-med error:", err);
    return NextResponse.json(
      { error: "Something went wrong while contacting the AI assistant." },
      { status: 500 }
    );
  }
}
