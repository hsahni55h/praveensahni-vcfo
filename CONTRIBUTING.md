# Contributing

## Workflow

- `main` is always deployable. Do not commit to it directly once branch protection is on.
- Work on a short-lived branch (`feat/...`, `fix/...`, `docs/...`), open a pull request, merge when CI is green.
- Keep pull requests small and focused on one change.

## Commit messages

[Conventional Commits](https://www.conventionalcommits.org/), enforced by a git hook:

```
type: short description in the imperative
```

Types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`.

## Before you push

```bash
pnpm check && pnpm test
```

The pre-commit hooks (installed with `uv run pre-commit install --install-hooks`) also scan for secrets.
Never commit `.env*` files other than `.env.example`.

## Conventions

- Site text and contact details live in `content/`, not inside components.
- Validate all external input (forms, environment) with Zod.
- New tests go in `tests/` (unit/component) or `e2e/` (browser journeys).
- Record significant technical decisions as a short ADR in `docs/adr/`.
