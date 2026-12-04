# Runbook

How to run, deploy and fix the site. Keep this updated when the setup changes.

## How deploys work

1. Push to a branch and open a pull request. `Deploy` runs CI, then publishes a private preview and comments the link on the PR.
2. Merge to `main`. `Deploy` runs CI again, deploys to production on Vercel, then runs a smoke test against the live URL.
3. Vercel's own Git auto-deploy is turned off (`vercel.json`). Only GitHub Actions deploys.

Workflows live in `.github/workflows/`:

| File           | Purpose                                                                |
| -------------- | ---------------------------------------------------------------------- |
| `deploy.yml`   | Entry point. Runs CI, then preview (PR) or production (main).          |
| `ci.yml`       | Lint, typecheck, format, unit tests, build, e2e. Reusable.             |
| `security.yml` | Secret scan, dependency audit, CodeQL (public repos only). Weekly too. |

## Secrets and settings

GitHub repo, Settings, Secrets and variables, Actions:

| Secret              | Where to find it                              |
| ------------------- | --------------------------------------------- |
| `VERCEL_TOKEN`      | vercel.com/account/tokens (scope: the team)   |
| `VERCEL_ORG_ID`     | Vercel Team Settings, General, Team ID        |
| `VERCEL_PROJECT_ID` | Vercel project, Settings, General, Project ID |

Contact-flow secrets (Resend, Turnstile) are added in Step 5. Names are listed in `.env.example`.

### Rotate the Vercel token

1. Create a new token at vercel.com/account/tokens.
2. Update `VERCEL_TOKEN` in GitHub secrets.
3. Re-run the latest `Deploy` run to confirm it works.
4. Delete the old token in Vercel.

## Production URL

Currently `https://praveensahni-vcfo.vercel.app`. When a custom domain is connected, update:

- `PRODUCTION_URL` and `environment.url` in `.github/workflows/deploy.yml`
- `NEXT_PUBLIC_SITE_URL` (Vercel production environment variables)

## Before launch checklist

- Search engines are blocked on purpose (`ALLOW_INDEXING` defaults to false). At launch, set `ALLOW_INDEXING=true` in the Vercel Production environment variables and redeploy.
- Fill in the real email, WhatsApp number and booking link in `content/site.ts`.
- Replace all draft copy in `content/` with text reviewed by Praveen.
- Check the ICAI rules for what a Chartered Accountant's website may say. Get this confirmed before going live.
- Decide on the hosting plan (Vercel Hobby is non-commercial) and connect the custom domain.

## Roll back a bad release

Fastest, from the Vercel dashboard:

1. Project, Deployments.
2. Find the last good production deployment.
3. Open its menu and choose Instant Rollback (or Promote to Production). Plan limits may apply on the free plan.

Permanent fix, from git:

1. `git revert <bad-commit>` (or revert the merged PR on GitHub).
2. Push to `main`. The normal pipeline redeploys.

## When a run fails

- **ci job fails:** open the failed step. Reproduce locally with `pnpm check && pnpm test`, and `pnpm e2e` for browser tests.
- **Pull Vercel settings fails:** check the three secrets exist, names match exactly, and the token is scoped to the right team.
- **Smoke test fails:** the deploy finished but the page is wrong or down. Open the production URL, then roll back (above).
- **Audit fails:** a high-severity advisory in a production dependency. Update it (`pnpm update <package>`), or check if a Dependabot PR already exists.
- **Secret scan fails:** treat the secret as leaked. Revoke and replace it first, then remove it from the code.

## Dependabot

Opens weekly pull requests for npm, uv and GitHub Actions. Minor and patch npm updates arrive grouped in one PR. Merge when CI is green. ESLint major upgrades are ignored until Next.js lint plugins support them. Dependabot PRs get no preview deploy, because it has no access to repo secrets.

## Branch protection (GitHub, Settings, Branches)

Recommended rule for `main`:

- Require a pull request before merging.
- Require status checks to pass: pick the `ci / ...` checks (lint/typecheck/unit and build/e2e).
- Block force pushes and deletion.

On private repos, branch protection requires a paid GitHub plan.
