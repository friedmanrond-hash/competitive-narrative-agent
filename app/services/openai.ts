import OpenAI from "openai";

import {
  buildNarrativeAnalysisPrompt,
  narrativeReportSchema,
  type AnalyzeInput
} from "../lib/prompts";

export type AnalyzeReport = {
  executiveSummary: string;
  marketNarrative: string;
  competitiveThemes: string[];
  risks: string[];
  opportunities: string[];
  recommendedActions: string[];
  storyIdeas: string[];
  confidence: {
    overall: string;
    reason: string;
  };
};

type OpenAITextOutput = {
  type?: string;
  text?: string;
};

type OpenAIOutputItem = {
  type?: string;
  content?: OpenAITextOutput[];
};

type OpenAIResponsesApiResponse = {
  output_text?: string;
  output?: OpenAIOutputItem[];
};

export class OpenAIAnalysisError extends Error {
  constructor(message = "Unable to generate analysis.") {
    super(message);
    this.name = "OpenAIAnalysisError";
  }
}

function getResponseText(data: OpenAIResponsesApiResponse) {
  if (data.output_text) {
    return data.output_text;
  }

  return data.output
    ?.flatMap((item) => item.content || [])
    .find((content) => content.type === "output_text" && content.text)?.text;
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === "string");
}

function isAnalyzeReport(value: unknown): value is AnalyzeReport {
  if (!value || typeof value !== "object") {
    return false;
  }

  const report = value as Partial<AnalyzeReport>;

  return (
    typeof report.executiveSummary === "string" &&
    typeof report.marketNarrative === "string" &&
    isStringArray(report.competitiveThemes) &&
    isStringArray(report.risks) &&
    isStringArray(report.opportunities) &&
    isStringArray(report.recommendedActions) &&
    isStringArray(report.storyIdeas) &&
    typeof report.confidence?.overall === "string" &&
    typeof report.confidence.reason === "string"
  );
}

function parseAnalyzeReport(responseText: string) {
  try {
    const parsed = JSON.parse(responseText) as unknown;

    if (isAnalyzeReport(parsed)) {
      return parsed;
    }
  } catch {
    throw new OpenAIAnalysisError("OpenAI returned invalid JSON.");
  }

  throw new OpenAIAnalysisError("OpenAI returned an unexpected analysis shape.");
}

export async function generateNarrativeAnalysis(input: AnalyzeInput) {
  const apiKey = process.env.OPENAI_API_KEY;
  const model = process.env.OPENAI_MODEL || "gpt-5";

  if (!apiKey) {
    throw new OpenAIAnalysisError("OPENAI_API_KEY is not configured.");
  }

  const client = new OpenAI({ apiKey });

  try {
    const response = await client.responses.create({
      model,
      input: buildNarrativeAnalysisPrompt(input),
      store: false,
      text: {
        format: {
          type: "json_schema",
          name: "narrative_iq_report",
          strict: true,
          schema: narrativeReportSchema
        }
      }
    });

    const responseText = getResponseText(response);

    if (!responseText) {
      throw new OpenAIAnalysisError("OpenAI returned an empty analysis.");
    }

    return parseAnalyzeReport(responseText);
  } catch (error) {
    if (error instanceof OpenAIAnalysisError) {
      throw error;
    }

    if (error instanceof Error) {
      throw new OpenAIAnalysisError(error.message);
    }

    throw new OpenAIAnalysisError();
  }
}
