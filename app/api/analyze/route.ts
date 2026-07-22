import { NextRequest, NextResponse } from "next/server";

import { generateNarrativeAnalysis, OpenAIAnalysisError } from "../../services/openai";

type AnalyzeRequest = {
  company?: string;
  industry?: string;
  timeframe?: string;
};

const timeframeLabels: Record<string, string> = {
  "last-30-days": "Last 30 Days",
  "last-90-days": "Last 90 Days",
  "last-year": "Last Year"
};

export async function POST(request: NextRequest) {
  let body: AnalyzeRequest;

  try {
    body = (await request.json()) as AnalyzeRequest;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const company = body.company?.trim();
  const industry = body.industry?.trim() || "the company category";
  const timeframe = body.timeframe || "last-90-days";
  const timeframeLabel = timeframeLabels[timeframe] || "Last 90 Days";

  if (!company) {
    return NextResponse.json(
      { error: "Company name is required." },
      { status: 400 }
    );
  }

  try {
    const report = await generateNarrativeAnalysis({
      company,
      industry,
      timeframeLabel
    });

    return NextResponse.json(report);
  } catch (error) {
    console.error("Failed to generate narrative analysis", error);

    const message =
      error instanceof OpenAIAnalysisError
        ? error.message
        : "Unable to analyze the company right now.";

    return NextResponse.json({ error: message }, { status: 502 });
  }
}
