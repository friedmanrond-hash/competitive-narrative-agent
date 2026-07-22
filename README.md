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

Optionally override the default OpenAI model (`gpt-5`):

```bash
OPENAI_MODEL=gpt-5
```

The `POST /api/analyze` endpoint reads these values server-side and calls the OpenAI Responses API to generate the JSON report rendered by the existing UI.
