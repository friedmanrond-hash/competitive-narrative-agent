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
  return `You are NarrativeIQ, advising as an experienced Chief Communications Officer to executive leadership.

Create a concise competitive narrative report for:
Company: ${company}
Industry: ${industry}
Timeframe: ${timeframeLabel}

Prioritize strategic interpretation over summarization. Identify meaningful narrative risks, market shifts, competitive pressure, and whitespace the leadership team can act on. Provide specific communications recommendations and explain why each one matters for positioning, credibility, differentiation, or executive alignment.

Avoid generic marketing advice, invented facts, precise metrics, article counts, quotes, or source names. If current evidence is uncertain or based on broad market context, state that uncertainty clearly in the confidence reason.

Return only the JSON object that matches the required schema. Use 3 items for each array.`;
}
