"use client";

import { FormEvent, useEffect, useState } from "react";

const progressMessages = [
  "Analyzing company positioning...",
  "Reviewing competitive messaging...",
  "Identifying narrative shifts...",
  "Finding whitespace opportunities...",
  "Preparing strategic recommendations..."
];

const featureSteps = [
  [
    "Research",
    "Analyze news, executive messaging, competitors and industry conversations."
  ],
  [
    "Interpret",
    "Identify narrative shifts, competitive positioning and whitespace."
  ],
  [
    "Recommend",
    "Generate strategic communications recommendations and story opportunities."
  ]
];

const kpis = [
  ["Articles analyzed", "147"],
  ["Competitors tracked", "8"],
  ["Narrative confidence", ""],
  ["Time period", ""]
];

const competitors = ["Asana", "Atlassian", "Smartsheet"];

type AnalysisState = "empty" | "loading" | "ready" | "error";

type AnalyzeResponse = {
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

const timeframeLabels: Record<string, string> = {
  "last-30-days": "Last 30 Days",
  "last-90-days": "Last 90 Days",
  "last-year": "Last Year"
};

function delay(milliseconds: number) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, milliseconds);
  });
}

function EmptyState() {
  return (
    <div className="flex min-h-[420px] flex-col items-center justify-center rounded-[28px] border border-line bg-white px-6 py-16 text-center shadow-soft">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-accent-100 bg-accent-50 text-accent-600">
        <svg
          aria-hidden="true"
          className="h-8 w-8"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 5.75h6M9 9.75h6m-6 4h3.5M7.75 3.5h8.5A2.25 2.25 0 0 1 18.5 5.75v12.5a2.25 2.25 0 0 1-2.25 2.25h-8.5a2.25 2.25 0 0 1-2.25-2.25V5.75A2.25 2.25 0 0 1 7.75 3.5Z"
          />
        </svg>
      </div>
      <h2 className="mt-6 text-3xl font-semibold tracking-normal text-charcoal">
        Ready to analyze
      </h2>
      <p className="mt-3 max-w-md text-base leading-7 text-muted">
        Enter a company name to generate communications intelligence.
      </p>
    </div>
  );
}

function LoadingState({ activeMessage }: { activeMessage: string }) {
  return (
    <div className="flex min-h-[420px] flex-col items-center justify-center rounded-[28px] border border-line bg-white px-6 py-16 text-center shadow-card">
      <div className="relative flex h-20 w-20 items-center justify-center rounded-[24px] bg-charcoal text-white">
        <div className="absolute inset-0 rounded-[24px] border border-accent-100 shadow-[0_0_0_10px_rgba(40,120,240,0.06)]" />
        <svg
          aria-hidden="true"
          className="h-9 w-9"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4.75 14.25c2.2-5 5.15-7.5 8.85-7.5 2.2 0 4.08.72 5.65 2.16m0 0V5.75m0 3.16h-3.16M19.25 9.75c-2.2 5-5.15 7.5-8.85 7.5-2.2 0-4.08-.72-5.65-2.16m0 0v3.16m0-3.16h3.16"
          />
        </svg>
      </div>
      <p className="mt-7 text-sm font-semibold uppercase tracking-[0.14em] text-accent-600">
        Building intelligence brief
      </p>
      <h2 className="mt-3 min-h-10 text-2xl font-semibold tracking-normal text-charcoal">
        {activeMessage}
      </h2>
      <div className="mt-8 flex w-full max-w-md flex-col gap-3">
        {progressMessages.map((message) => (
          <div
            key={message}
            className={`rounded-2xl border px-4 py-3 text-left text-sm transition duration-500 ${
              message === activeMessage
                ? "border-accent-100 bg-accent-50 text-accent-700"
                : "border-line bg-white text-muted"
            }`}
          >
            {message}
          </div>
        ))}
      </div>
    </div>
  );
}

function ListSection({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-sm leading-7 text-muted">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-500" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Report({
  report,
  company,
  timeframeLabel
}: {
  report: AnalyzeResponse;
  company: string;
  timeframeLabel: string;
}) {
  const populatedKpis = kpis.map(([label, value]) => {
    if (label === "Narrative confidence") {
      return [label, report.confidence.overall];
    }

    if (label === "Time period") {
      return [label, timeframeLabel];
    }

    return [label, value];
  });

  const sections: Array<
    | { title: string; content: string }
    | { title: string; items: string[] }
  > = [
    {
      title: "Executive Summary",
      content: report.executiveSummary
    },
    {
      title: "Current Market Narrative",
      content: report.marketNarrative
    },
    {
      title: "Competitive Themes",
      items: report.competitiveThemes
    },
    {
      title: "Narrative Risks",
      items: report.risks
    },
    {
      title: "White-Space Opportunities",
      items: report.opportunities
    },
    {
      title: "Recommended Communications Actions",
      items: report.recommendedActions
    },
    {
      title: "Potential Story Angles",
      items: report.storyIdeas
    },
    {
      title: "Confidence & Limitations",
      content: `${report.confidence.overall} confidence: ${report.confidence.reason}. Social sentiment and emerging narratives should be validated with additional sources.`
    }
  ];

  return (
    <>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {populatedKpis.map(([label, value]) => (
          <article
            key={label}
            className="rounded-[24px] border border-line bg-white p-5 shadow-soft"
          >
            <p className="text-sm text-muted">{label}</p>
            <p className="mt-3 text-3xl font-semibold tracking-normal text-charcoal">
              {value}
            </p>
          </article>
        ))}
      </div>

      <div className="mt-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-accent-600">
            Communications intelligence
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-normal text-charcoal sm:text-4xl">
            {company} narrative brief
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
            Mocked API response rendered from the local analysis endpoint for PR
            and communications teams.
          </p>
        </div>
        <div className="grid grid-cols-3 gap-2 rounded-[24px] border border-line bg-white p-2 shadow-soft">
          {competitors.map((name) => (
            <div key={name} className="rounded-2xl bg-slate-50 px-4 py-3 text-center">
              <p className="text-xs text-muted">Compared with</p>
              <p className="mt-1 text-sm font-semibold text-charcoal">{name}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-5 lg:grid-cols-12">
        <article className="rounded-[26px] border border-line bg-charcoal p-7 text-white shadow-card lg:col-span-7">
          <p className="text-sm font-medium text-blue-200">Narrative position</p>
          <h3 className="mt-4 text-2xl font-semibold tracking-normal">
            {report.marketNarrative}
          </h3>
          <p className="mt-5 leading-7 text-slate-300">
            The UI is now driven by the mocked backend response, proving the
            User to API to UI flow before any OpenAI integration is introduced.
          </p>
        </article>

        <article className="rounded-[26px] border border-line bg-white p-7 shadow-card lg:col-span-5">
          <p className="text-sm font-semibold text-charcoal">Risk watchlist</p>
          <div className="mt-5 space-y-3">
            {report.risks.map((risk) => (
              <div
                key={risk}
                className="flex items-center justify-between gap-4 rounded-2xl border border-line px-4 py-3"
              >
                <span className="text-sm font-medium text-ink">{risk}</span>
                <span className="h-2.5 w-2.5 rounded-full bg-accent-500" />
              </div>
            ))}
          </div>
        </article>
      </div>

      <div className="mt-5 grid gap-5 md:grid-cols-2">
        {sections.map((section) => (
          <article
            key={section.title}
            className="rounded-[26px] border border-line bg-white p-6 shadow-soft transition hover:-translate-y-0.5 hover:shadow-card"
          >
            <h3 className="text-lg font-semibold text-charcoal">{section.title}</h3>
            {"items" in section ? (
              <ListSection items={section.items} />
            ) : (
              <p className="mt-4 text-sm leading-7 text-muted">{section.content}</p>
            )}
          </article>
        ))}
      </div>
    </>
  );
}

export default function Home() {
  const [analysisState, setAnalysisState] = useState<AnalysisState>("empty");
  const [messageIndex, setMessageIndex] = useState(0);
  const [report, setReport] = useState<AnalyzeResponse | null>(null);
  const [company, setCompany] = useState("monday.com");
  const [timeframeLabel, setTimeframeLabel] = useState("Last 90 Days");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (analysisState !== "loading") {
      return;
    }

    const messageTimer = window.setInterval(() => {
      setMessageIndex((current) =>
        current < progressMessages.length - 1 ? current + 1 : current
      );
    }, 1300);

    return () => {
      window.clearInterval(messageTimer);
    };
  }, [analysisState]);

  async function handleAnalyze(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const nextCompany = String(formData.get("company") || "").trim();
    const industry = String(formData.get("industry") || "").trim();
    const timeframe = String(formData.get("timeframe") || "last-90-days");

    if (!nextCompany) {
      return;
    }

    setMessageIndex(0);
    setReport(null);
    setErrorMessage("");
    setCompany(nextCompany);
    setTimeframeLabel(timeframeLabels[timeframe] || "Last 90 Days");
    setAnalysisState("loading");

    try {
      const [response] = await Promise.all([
        fetch("/api/analyze", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            company: nextCompany,
            industry,
            timeframe
          })
        }),
        delay(progressMessages.length * 1300 + 500)
      ]);

      if (!response.ok) {
        throw new Error("Unable to analyze the company right now.");
      }

      const data = (await response.json()) as AnalyzeResponse;
      setReport(data);
      setAnalysisState("ready");
    } catch {
      setErrorMessage("The mocked analysis API could not return a response.");
      setAnalysisState("error");
    }
  }

  return (
    <main className="min-h-screen">
      <header className="mx-auto flex w-full max-w-7xl flex-col gap-5 px-6 py-6 sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <div>
          <a href="#" className="text-xl font-semibold tracking-normal text-charcoal">
            NarrativeIQ
          </a>
          <p className="mt-1 text-sm text-muted">
            Understand the story the market is telling.
          </p>
        </div>
        <nav aria-label="Primary navigation" className="flex items-center gap-6 text-sm">
          <a className="font-medium text-charcoal transition hover:text-accent-600" href="#">
            Home
          </a>
          <a className="font-medium text-ink transition hover:text-accent-600" href="#about">
            About
          </a>
          <span
            aria-disabled="true"
            className="cursor-not-allowed font-medium text-slate-400"
          >
            Documentation
          </span>
        </nav>
      </header>

      <section className="mx-auto grid w-full max-w-7xl gap-12 px-6 pb-14 pt-12 lg:grid-cols-[1.02fr_0.98fr] lg:items-start lg:px-8 lg:pb-20 lg:pt-20">
        <div className="max-w-3xl">
          <div className="inline-flex rounded-full border border-accent-100 bg-white px-3 py-1 text-sm font-medium text-accent-700 shadow-soft">
            Version 0.1 frontend preview
          </div>
          <h1 className="mt-7 max-w-4xl text-5xl font-semibold tracking-normal text-charcoal sm:text-6xl lg:text-7xl">
            Understand the story the market is telling.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-muted sm:text-xl">
            NarrativeIQ analyzes public information to uncover competitive narratives,
            media positioning, and communications opportunities.
          </p>
          <div id="about" className="mt-10 grid max-w-2xl gap-4 sm:grid-cols-3">
            {featureSteps.map(([label, text]) => (
              <div key={label} className="border-l border-line pl-4">
                <p className="text-sm font-semibold text-charcoal">{label}</p>
                <p className="mt-2 text-sm leading-6 text-muted">{text}</p>
              </div>
            ))}
          </div>
        </div>

        <section
          aria-label="Analyze company"
          className="rounded-[28px] border border-line bg-white p-5 shadow-card sm:p-7"
        >
          <div className="flex items-start justify-between gap-5">
            <div>
              <h2 className="text-xl font-semibold text-charcoal">Analyze Company</h2>
              <p className="mt-2 text-sm leading-6 text-muted">
                Configure a company snapshot for communications planning.
              </p>
            </div>
            <div className="rounded-full bg-accent-50 px-3 py-1 text-xs font-semibold text-accent-700">
              Draft
            </div>
          </div>

          <form className="mt-7 space-y-5" onSubmit={handleAnalyze}>
            <label className="block">
              <span className="text-sm font-medium text-ink">Company Name</span>
              <input
                name="company"
                required
                type="text"
                defaultValue="monday.com"
                className="mt-2 w-full rounded-2xl border border-line bg-white px-4 py-3 text-charcoal outline-none transition placeholder:text-slate-400 focus:border-accent-500 focus:ring-4 focus:ring-accent-100"
              />
            </label>

            <label className="block">
              <span className="text-sm font-medium text-ink">Industry</span>
              <input
                name="industry"
                type="text"
                defaultValue="Work management software"
                className="mt-2 w-full rounded-2xl border border-line bg-white px-4 py-3 text-charcoal outline-none transition placeholder:text-slate-400 focus:border-accent-500 focus:ring-4 focus:ring-accent-100"
              />
            </label>

            <label className="block">
              <span className="text-sm font-medium text-ink">Competitors</span>
              <input
                type="text"
                defaultValue="Asana, Atlassian, Smartsheet"
                className="mt-2 w-full rounded-2xl border border-line bg-white px-4 py-3 text-charcoal outline-none transition placeholder:text-slate-400 focus:border-accent-500 focus:ring-4 focus:ring-accent-100"
              />
            </label>

            <label className="block">
              <span className="text-sm font-medium text-ink">Timeframe</span>
              <select
                name="timeframe"
                defaultValue="last-90-days"
                className="mt-2 w-full rounded-2xl border border-line bg-white px-4 py-3 text-charcoal outline-none transition focus:border-accent-500 focus:ring-4 focus:ring-accent-100"
              >
                <option value="last-30-days">Last 30 days</option>
                <option value="last-90-days">Last 90 days</option>
                <option value="last-year">Last year</option>
              </select>
            </label>

            <button
              type="submit"
              disabled={analysisState === "loading"}
              className="w-full rounded-2xl bg-accent-600 px-5 py-4 text-base font-semibold text-white shadow-[0_16px_35px_rgba(40,120,240,0.25)] transition hover:bg-accent-700 focus:outline-none focus:ring-4 focus:ring-accent-100 disabled:cursor-not-allowed disabled:bg-accent-500 disabled:opacity-80"
            >
              Analyze Company
            </button>

            <p className="text-center text-xs leading-5 text-muted">
              This report uses AI to analyze public information. Always verify
              important conclusions.
            </p>
          </form>
        </section>
      </section>

      <section className="border-y border-line bg-white/78">
        <div className="mx-auto w-full max-w-7xl px-6 py-12 lg:px-8 lg:py-16">
          {analysisState === "empty" && <EmptyState />}
          {analysisState === "loading" && (
            <LoadingState activeMessage={progressMessages[messageIndex]} />
          )}
          {analysisState === "error" && (
            <div className="rounded-[28px] border border-line bg-white px-6 py-12 text-center shadow-soft">
              <h2 className="text-3xl font-semibold tracking-normal text-charcoal">
                Analysis unavailable
              </h2>
              <p className="mt-3 text-base leading-7 text-muted">{errorMessage}</p>
            </div>
          )}
          {analysisState === "ready" && report && (
            <Report
              company={company}
              report={report}
              timeframeLabel={timeframeLabel}
            />
          )}
        </div>
      </section>
    </main>
  );
}
