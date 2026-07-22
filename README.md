# NarrativeIQ

NarrativeIQ is an AI-powered communications intelligence platform that helps PR and communications teams understand the narrative surrounding any company.

This repository contains Version 0.1: a production-quality Next.js, TypeScript, and Tailwind CSS application with an AI-powered analysis endpoint backed by the OpenAI Responses API.

## Run locally

Install dependencies:

```bash
pnpm install
```

Start the development server:

```bash
pnpm dev
```

Preview the app in your browser:

```text
http://localhost:3000
```

## OpenAI setup

Create a local environment file:

```bash
cp .env.example .env.local
```

Add your OpenAI API key to `.env.local`:

```bash
OPENAI_API_KEY=your_openai_api_key_here
```

The `POST /api/analyze` endpoint reads this key server-side and calls the OpenAI Responses API to generate the JSON report rendered by the existing UI.
