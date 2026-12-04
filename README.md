# praveensahni-vcfo

Website for Praveen Sahni's virtual CFO practice. Built with Next.js (App Router), TypeScript, Tailwind CSS, pnpm and uv.

The full plan, decisions and delivery steps are in [docs/PLAN.md](docs/PLAN.md).

## Requirements

- Node.js 22 or newer (see `.nvmrc`)
- [pnpm](https://pnpm.io/installation)
- [uv](https://docs.astral.sh/uv/getting-started/installation/) (Python tooling for git hooks and scripts)
- [gitleaks](https://github.com/gitleaks/gitleaks#installing) (secret scanning in the pre-commit hook; `brew install gitleaks`)

## Getting started

```bash
pnpm install
cp .env.example .env.local   # optional for now, all values have safe defaults
uv sync
uv run pre-commit install --install-hooks
pnpm dev                     # http://localhost:3000
```

## Scripts

| Command                         | What it does                                 |
| ------------------------------- | -------------------------------------------- |
| `pnpm dev`                      | Start the dev server                         |
| `pnpm build` / `pnpm start`     | Production build and server                  |
| `pnpm check`                    | Lint, typecheck and format check (run in CI) |
| `pnpm lint` / `pnpm typecheck`  | Individual checks                            |
| `pnpm format`                   | Format everything with Prettier              |
| `pnpm test` / `pnpm test:watch` | Unit and component tests (Vitest)            |
| `pnpm test:coverage`            | Unit tests with coverage                     |
| `pnpm e2e`                      | End-to-end tests (Playwright)                |

First time running e2e tests: `pnpm exec playwright install chromium`.

## Project layout

```
content/    Site text and details (content/site.ts is the single source of truth)
docs/       Plan, architecture decision records (adr/), runbook
e2e/        Playwright tests
scripts/    Python helper scripts, run with `uv run`
src/app/    Routes (Next.js App Router)
src/components/   ui/ (primitives), sections/ (page blocks), layout/ (header, footer)
src/config/ Environment validation
src/lib/    Helpers
src/actions/ Server actions
src/schemas/ Zod schemas shared by client and server
tests/      Unit and component tests
```

## Environment variables

Documented in [.env.example](.env.example) and validated at startup in `src/config/env.ts`.
Real values are never committed: locally use `.env.local`, in production use Vercel and GitHub Secrets.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).
