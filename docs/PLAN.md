# Project plan: Praveen Sahni, Virtual CFO website

Status: agreed in principle, living document. Update it whenever a decision changes.

## 1. Goal

A fast, credible, easy-to-maintain website for Praveen Sahni's virtual CFO practice.
It should explain the services, build trust, and make it easy for a prospect to book a call.

- Audience: broad for now. Copy is placeholder and will be sharpened later.
- Content is kept separate from code, so changing positioning never means changing components.
- Managed from Sweden, operational for clients in India (IST availability, WhatsApp contact).

### Positioning and pages

Copy v2 (reviewed with Praveen): six service areas, each with its own page at `/services/<slug>`: Strategic Virtual CFO; Business Growth & Profitability; Manufacturing Excellence & Cost Optimisation; Internal Audit & Controls; Tax, Compliance, Funding & Forex (includes CA services and government subsidies & incentives); Digital Finance, Automation & AI-enabled MIS. Areas are typed data in `content/services.ts`, so adding one is a content-only change. Primary call to action is "Get in touch". One clean typeface (Inter) throughout; navy and gold on warm ivory.
Working brand name: **Praveen Sahni & Co.**, tagline "Chartered Accountants · Virtual CFO",
set once in `content/site.ts`.

| Route                               | Purpose                                                                                                                        |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `/`                                 | Hero, trust strip, partner intro, six service cards, gains, modern CFO band, sample dashboard, five-step approach, why us, CTA |
| `/about`                            | Story, philosophy quote, who we work with, results, qualifications, values                                                     |
| `/services`                         | Overview: six service-area cards with key points                                                                               |
| `/services/[slug]`                  | One page per area (static): tagline, intro, service groups, client benefit, next link                                          |
| `/how-we-work`                      | Five-step approach, engagement models, full FAQ (`#faq`). Replaces a pricing page                                              |
| `/contact`                          | Consultation form (layout only, not sending yet), contact channels                                                             |
| `/privacy`, `/terms`, `/disclaimer` | Draft legal text, to be reviewed                                                                                               |

Missing details (photos, contact details, career history, address) are shown as marked placeholders.

## 2. Decisions

| Area               | Decision                                                                |
| ------------------ | ----------------------------------------------------------------------- |
| Framework          | Next.js (latest stable, App Router), TypeScript strict                  |
| JS package manager | pnpm                                                                    |
| Python tooling     | uv (pre-commit, helper scripts). No Python backend for now.             |
| Styling            | Tailwind CSS + shadcn/ui                                                |
| Content            | MDX/Markdown in `content/`, validated with Zod                          |
| Contact form       | Server Action + Zod + Resend (email) + Cloudflare Turnstile (spam)      |
| Booking            | Cal.com or Calendly embed, IST availability, WhatsApp button            |
| Analytics          | Plausible or Vercel Analytics (privacy friendly, no cookie banner)      |
| Tests              | Vitest + Testing Library (unit/component), Playwright + axe (e2e, a11y) |
| Quality            | ESLint, Prettier, `tsc --noEmit`, Lighthouse CI                         |
| Git hygiene        | pre-commit (via uv), gitleaks, Conventional Commits                     |
| Source control     | GitHub, trunk-based, PRs into `main`, branch protection                 |
| Hosting            | Vercel, free `*.vercel.app` URL first, custom domain at launch          |

Open items:

- Domain: not purchased yet. Needed before Step 7.
- Vercel Hobby is for non-commercial use. Move to Pro or another host (e.g. Cloudflare Pages) at launch. Check current terms.
- Booking details: calendar provider, meeting medium (Meet/Zoom/phone), working hours, public email and WhatsApp number.

## 3. Repo structure

```
praveensahni-vcfo/
├── .github/
│   ├── workflows/ (ci.yml, deploy.yml, security.yml)
│   ├── dependabot.yml
│   ├── pull_request_template.md
│   └── CODEOWNERS
├── docs/ (PLAN.md, adr/, runbook.md)
├── content/ (services/, insights/, site.ts)
├── e2e/                  Playwright specs
├── public/
├── scripts/              Python helpers, run with `uv run`
├── src/
│   ├── app/ ((marketing)/, api/, layout.tsx, sitemap.ts, robots.ts, not-found.tsx)
│   ├── components/ (ui/, sections/, layout/)
│   ├── lib/              content loader, seo helpers, utils
│   ├── actions/          server actions
│   ├── schemas/          Zod schemas shared by client and server
│   ├── config/           env validation, constants
│   └── styles/
├── tests/                Vitest tests
├── .env.example
├── .pre-commit-config.yaml
├── .editorconfig, .nvmrc, .gitignore
├── pyproject.toml + uv.lock
├── package.json + pnpm-lock.yaml
├── next.config.ts, tsconfig.json, eslint.config.mjs, vitest.config.ts, playwright.config.ts
├── README.md, CONTRIBUTING.md, LICENSE
```

## 4. Engineering principles

- Separation of concerns: content, presentation, logic and config each have one home.
- Single source of truth: contact details, services and navigation live in `content/`.
- Type-safe boundaries: env vars and form input validated with Zod, app fails fast on bad config.
- Trunk-based workflow: `main` is always deployable; short-lived branches; PRs; CI must pass.
- Test pyramid: few unit tests, component tests for the form, Playwright for critical journeys.
- Quality gates: Lighthouse CI budgets (performance, accessibility, SEO), axe checks.
- Decisions recorded as short ADRs in `docs/adr/`.
- Security basics: security headers (CSP etc.), rate-limited form, secrets only in Vercel and GitHub, Dependabot, gitleaks, CodeQL.

## 5. CI/CD

**On every PR and every push to `main`** (`ci.yml`, called from `deploy.yml`): pinned Node 22 and cached pnpm;
lint, typecheck, Prettier check and unit tests; `next build`; Playwright against the built app
(every route, axe accessibility, console and hydration errors, no horizontal overflow from 320px to 1440px,
Services menu), with cached browsers. `security.yml` adds gitleaks, a production dependency audit and CodeQL.
All must pass to merge (branch protection on `main`, no force pushes). Lighthouse CI is still to do (Step 6).

**Dependencies:** Dependabot opens grouped weekly PRs (npm minor/patch, GitHub Actions, Python tooling).
Majors that the toolchain does not support yet are ignored with a reason in `.github/dependabot.yml`:
ESLint 10, TypeScript 7 and `@types/node` above the Node major in `.nvmrc`.

**Deploy (`deploy.yml`), driven from GitHub Actions so CI is a hard gate:**

- PR opened or updated: preview deployment, URL posted on the PR.
- Merge to `main`: production deploy, then a smoke test against the live URL.
- Rollback: redeploy the previous Vercel build, documented in `docs/runbook.md`.

**Environments:** Preview and Production, each with their own variables
(Resend key, Turnstile keys, analytics id) stored in Vercel and GitHub Secrets.
`.env.example` documents them with no real values.

## 6. Delivery steps

Each step ends with something verifiable, then a pause for review. Status: Steps 1 to 4 are done and live on the Vercel production URL. Step 6 is partly done (per-page metadata and canonical URLs, an Open Graph image, sitemap, robots, 404).

1. **Foundation.** Scaffold Next.js, strict TypeScript, Tailwind, lint/format/test configs, uv and pre-commit, README.
   Done when `pnpm dev` runs and all checks pass locally.
2. **CI/CD.** Workflows, branch protection, Vercel link, preview and production deploys of a placeholder page.
   Done when a test PR gets a preview URL and merging deploys.
3. **Design system and layout.** Colours, typography, header, footer, base components.
   Done when the look is approved on a style page.
4. **Pages, one at a time.** Home, Services, About, Contact, reviewed after each.
5. **Contact flow.** Form, validation, email delivery, spam protection, booking embed, thank-you state, e2e test.
6. **SEO, performance, accessibility.** Metadata, Open Graph images, sitemap, structured data, Lighthouse budgets.
7. **Launch.** Custom domain and DNS, analytics, final checklist, runbook.

## 7. Content note

Real content (bio, photo, results that may be cited) comes from Praveen.
No invented testimonials, client names or figures.
