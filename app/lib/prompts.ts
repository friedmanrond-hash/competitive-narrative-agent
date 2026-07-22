export type AnalyzeInput = {
  company: string;
  industry: string;
  timeframeLabel: string;
};

export const narrativeReportSchema = {
  type: "object",
  additionalProperties: false,
  properties: {
    executiveSummary: { type: "string" },
    marketNarrative: { type: "string" },
    competitiveThemes: {
      type: "array",
      items: { type: "string" }
    },
    risks: {
      type: "array",
      items: { type: "string" }
    },
    opportunities: {
      type: "array",
      items: { type: "string" }
    },
    recommendedActions: {
      type: "array",
      items: { type: "string" }
    },
    storyIdeas: {
      type: "array",
      items: { type: "string" }
    },
    confidence: {
      type: "object",
      additionalProperties: false,
      properties: {
        overall: { type: "string" },
        reason: { type: "string" }
      },
      required: ["overall", "reason"]
    }
  },
  required: [
    "executiveSummary",
    "marketNarrative",
    "competitiveThemes",
    "risks",
    "opportunities",
    "recommendedActions",
    "storyIdeas",
    "confidence"
  ]
} as const;

export function buildNarrativeAnalysisPrompt({
  company,
  industry,
  timeframeLabel
}: AnalyzeInput) {
  return `You are NarrativeIQ, an expert communications intelligence analyst for PR and communications teams.

Create a concise competitive narrative report for:
Company: ${company}
Industry: ${industry}
Timeframe: ${timeframeLabel}

Base the report on broadly known market context and clearly mark uncertainty in the confidence reason. Avoid inventing precise metrics, article counts, quotes, or source names. Make every recommendation actionable for a communications team.

Return only the JSON object that matches the required schema. Use 3 items for each array.`;
}
