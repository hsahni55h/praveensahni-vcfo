# 1. Tech stack

Date: 2026-12-04
Status: accepted

## Context

A small, credible website for a virtual CFO practice. It is managed from Sweden for clients in India,
so it must be fast, cheap to run and easy to change without touching code.

## Decision

- Next.js (App Router) with strict TypeScript and Tailwind CSS.
- pnpm for the JavaScript app; uv only for Python tooling (pre-commit, helper scripts). No Python backend.
- Content in the repo (Markdown/MDX and `content/site.ts`), no CMS.
- Hosting on Vercel; CI on GitHub Actions gates every deploy.
- Contact form via a Server Action, Resend and Turnstile.

## Consequences

- Content changes are reviewed in pull requests like code.
- No database or backend to maintain.
- Vercel's free plan is for non-commercial use, so a paid plan or another host is needed at launch.
- Moving to a CMS or Python service later is possible but would need a new ADR.
