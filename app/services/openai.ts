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
  error?: {
    message?: string;
  };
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

export async function generateNarrativeAnalysis(input: AnalyzeInput) {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    throw new OpenAIAnalysisError("OPENAI_API_KEY is not configured.");
  }

  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: "gpt-4.1-mini",
      input: buildNarrativeAnalysisPrompt(input),
      text: {
        format: {
          type: "json_schema",
          name: "narrative_iq_report",
          strict: true,
          schema: narrativeReportSchema
        }
      }
    })
  });

  const data = (await response.json()) as OpenAIResponsesApiResponse;

  if (!response.ok) {
    throw new OpenAIAnalysisError(data.error?.message);
  }

  const responseText = getResponseText(data);

  if (!responseText) {
    throw new OpenAIAnalysisError("OpenAI returned an empty analysis.");
  }

  const parsed = JSON.parse(responseText) as unknown;

  if (!isAnalyzeReport(parsed)) {
    throw new OpenAIAnalysisError("OpenAI returned an unexpected analysis shape.");
  }

  return parsed;
}
