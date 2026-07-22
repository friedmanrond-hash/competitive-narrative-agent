import { NextRequest, NextResponse } from "next/server";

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
  const body = (await request.json()) as AnalyzeRequest;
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

  return NextResponse.json({
    executiveSummary: `${company} is currently positioned as a visible player in ${industry}, with communications momentum shaped by product expansion, customer outcomes, and a broader market push toward operational efficiency over tool sprawl.`,
    marketNarrative: `Across the ${timeframeLabel.toLowerCase()}, the dominant narrative around ${company} centers on helping teams turn fragmented work into clearer execution. The strongest messaging opportunity is to connect platform flexibility with measurable business speed, not just productivity language.`,
    competitiveThemes: [
      "Competitors are emphasizing consolidation, automation, and enterprise readiness.",
      "Category messaging is shifting from project tracking toward operating rhythm and cross-functional visibility.",
      `${company} has room to sharpen its contrast against broader productivity suites by owning clearer communications around workflow accountability.`
    ],
    risks: [
      "The market may group the company with general collaboration tools if the category story is too broad.",
      "AI and automation claims can sound interchangeable without concrete workflow examples.",
      "Enterprise buyers may look for stronger proof points around governance, adoption, and measurable outcomes."
    ],
    opportunities: [
      "Own the narrative of operational clarity for business teams managing complex cross-functional work.",
      "Use customer evidence to connect platform usage with faster planning cycles and fewer status meetings.",
      "Frame AI-assisted workflows as practical decision support rather than generic automation."
    ],
    recommendedActions: [
      "Anchor launches and announcements in business outcomes, not feature volume.",
      "Build competitive messaging around visibility, accountability, and speed of execution.",
      "Pair executive commentary with customer examples from revenue, marketing, product, and operations teams."
    ],
    storyIdeas: [
      "How modern teams are replacing fragmented status rituals with shared operating systems.",
      "Why work management is becoming a strategic communications category, not only a productivity category.",
      "What enterprise teams need from AI before trusting it inside operational planning."
    ],
    confidence: {
      overall: "High",
      reason: "Mock data"
    }
  });
}
