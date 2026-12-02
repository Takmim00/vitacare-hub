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

    const apiKey =
      process.env.GEMINI_API_KEY || process.env.NEXT_PUBLIC_GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "Gemini API key is not configured on the server." },
        { status: 500 }
      );
    }

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(
        apiKey
      )}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: `You are VitaCare Hub's helpful AI Health Assistant. Provide clear, empathetic, well-structured general health guidance and remind users to consult a verified doctor for medical diagnosis or emergencies.\n\nUser question: ${message}`,
                },
              ],
            },
          ],
        }),
      }
    );

    const data = await response.json();
    if (!response.ok) {
      return NextResponse.json(
        {
          error:
            data?.error?.message || "Failed to get response from Gemini AI.",
        },
        { status: response.status }
      );
    }

    const reply =
      data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      "I could not generate a response right now. Please try again.";

    return NextResponse.json({ text: reply });
  } catch (err) {
    console.error("POST /api/ask-med error:", err);
    return NextResponse.json(
      { error: "Something went wrong while contacting the AI assistant." },
      { status: 500 }
    );
  }
}
