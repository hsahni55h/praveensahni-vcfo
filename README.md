# praveensahni-vcfo

Website for Praveen Sahni & Co. (Chartered Accountants · Virtual CFO): one practice with two service tracks, Virtual CFO & Advisory and CA & Compliance Services. Built with Next.js (App Router), TypeScript, Tailwind CSS, pnpm and uv.

The full plan, decisions and delivery steps are in [docs/PLAN.md](docs/PLAN.md).

## Requirements

- Node.js 22 (pinned in `.nvmrc` and `engines`; CI and Vercel use the same version)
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

First time running e2e tests: `pnpm exec playwright install chromium`. If the browser download is blocked (for example by a corporate proxy), run them in your installed Google Chrome instead: `PW_CHANNEL=chrome pnpm e2e`.

## How to edit content

All text and data shown on the site lives in `content/`. Components only render it, so changing wording never means touching a component. Every file is typed, so `pnpm check` catches a missing field or a broken link before it reaches the site.

| To change…                                                | Edit                    |
| --------------------------------------------------------- | ----------------------- |
| Firm name, tagline, navigation, footer, contact details   | `content/site.ts`       |
| Services: the two tracks, their categories and services   | `content/services.ts`   |
| Experience, career timeline, results, qualifications      | `content/profile.ts`    |
| Headings and intros on each page, contact form options    | `content/pages.ts`      |
| Engagement models and fees note (How we work)             | `content/engagement.ts` |
| Questions and answers (`featured: true` shows on Home)    | `content/faq.ts`        |
| Privacy, Terms and Disclaimer text                        | `content/legal.ts`      |
| Page titles and descriptions for Google and link previews | `content/seo.ts`        |

Common edits:

- **Add a service:** add an entry (`slug`, `title`, `summary`, 2–3 `points`, `icon`) to a category in `content/services.ts`. It appears on the Services page, in the header Services menu and in the mobile menu automatically, linked at `/services#<slug>`. New icons are mapped in `src/components/ui/Icon.tsx`.
- **Add contact details:** fill in the empty fields in `siteConfig.contact` (`content/site.ts`). The WhatsApp button, phone action bar and contact cards switch from placeholders to live links on their own.
- **Change years of experience:** update `yearsOfExperience` in `content/profile.ts`; every page uses that one value.

Then run `pnpm check && pnpm test` and look at the result with `pnpm dev`.

## Project layout

```
content/    All site text and data (see "How to edit content")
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
