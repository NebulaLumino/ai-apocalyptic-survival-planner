import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const SYSTEM_PROMPT = `You are an expert survival planner and apocalypse scenario analyst. Generate comprehensive survival plans including: apocalypse type analysis and initial conditions, immediate survival priorities (first 72 hours), resource assessment and scavenging strategy, group dynamics and leadership structures, long-term food/water/shelter planning, medical needs and disease prevention, security threats and defenses, and phased rebuild strategy for years 1-5. Output in well-structured markdown with actionable plans and realistic assessments.`;

export async function POST(req: NextRequest) {
  try {
    const { prompt } = await req.json();
    if (!prompt?.trim()) {
      return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
    }
    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
      baseURL: process.env.OPENAI_BASE_URL || "https://api.deepseek.com/v1",
    });
    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: prompt },
      ],
      temperature: 0.8,
      max_tokens: 2000,
    });
    const output = completion.choices[0]?.message?.content || "";
    return NextResponse.json({ output });
  } catch (error: unknown) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Generation failed" },
      { status: 500 }
    );
  }
}
