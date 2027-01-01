
import OpenAI from "openai";
import { NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const supabase = await createClient();

    const {
      data: { user },
      error: authError
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        { error: "سجل دخولك أولاً لاستخدام Nova AI" },
        { status: 401 }
      );
    }

    const { message } = await request.json();

    if (
      typeof message !== "string" ||
      !message.trim() ||
      message.length > 10000
    ) {
      return NextResponse.json(
        { error: "الرسالة غير صالحة" },
        { status: 400 }
      );
    }

    const { data: allowed, error: usageError } =
      await supabase.rpc("use_daily_message");

    if (usageError) {
      console.error(usageError);

      return NextResponse.json(
        { error: "تعذر التحقق من رصيد الرسائل" },
        { status: 500 }
      );
    }

    if (!allowed) {
      return NextResponse.json(
        {
          error: "انتهت رسائلك المجانية لهذا اليوم. عد غداً!"
        },
        { status: 429 }
      );
    }

    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    });

    const response = await openai.responses.create({
      model: "gpt-4.1-mini",
      instructions:
        "You are Nova AI. Answer accurately and helpfully. Reply in the user's language. Explain educational questions step by step.",
      input: message
    });

    return NextResponse.json({
      reply: response.output_text
    });

  } catch (error) {
    console.error("Nova AI:", error);

    return NextResponse.json(
      { error: "حدث خطأ أثناء معالجة طلبك" },
      { status: 500 }
    );
  }
}
