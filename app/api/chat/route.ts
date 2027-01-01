
import OpenAI from "openai";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: Request) {
  try {
    const { message } = await request.json();

    if (!message || typeof message !== "string") {
      return NextResponse.json(
        { error: "اكتب سؤالك أولاً" },
        { status: 400 }
      );
    }

    if (message.length > 10000) {
      return NextResponse.json(
        { error: "الرسالة طويلة جداً" },
        { status: 400 }
      );
    }

    const response = await openai.responses.create({
      model: "gpt-4.1-mini",
      instructions:
        "You are Nova AI, a helpful intelligent assistant. Answer questions clearly and accurately. Reply in the same language as the user. Explain educational questions step by step.",
      input: message,
    });

    return NextResponse.json({
      reply: response.output_text,
    });

  } catch (error) {
    console.error("Nova AI error:", error);

    return NextResponse.json(
      { error: "حدث خطأ أثناء الاتصال بالذكاء الاصطناعي" },
      { status: 500 }
    );
  }
}
