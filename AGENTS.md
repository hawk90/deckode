# AGENTS.md: working notes for coding agents

deckode turns Markdown into slides. The author (human or LLM) writes Markdown only, layouts are validated by
schema, and a theme is swapped by changing CSS only. **Stage: design. No engine code exists yet.**

## Where facts live

One fact, one home. `spec/` holds state, `docs/` holds explanation. If this file disagrees with `spec/`, `spec/` wins:
fix this file.

| Need | Read |
|---|---|
| What to build, and its status | [spec/features.yaml](spec/features.yaml) |
| Why it is built this way, what is still open | [spec/decisions.yaml](spec/decisions.yaml) |
| Tech stack | [spec/stack.yaml](spec/stack.yaml) |
| Schemas and update rules for the three files above | [spec/README.md](spec/README.md) |
| Pipeline, languages and file types, planned folders, CI | [docs/architecture.md](docs/architecture.md) |
| Design of one subsystem, and its open questions | [docs/design/](docs/design/README.md) |
| Mistakes to avoid, by ID | [docs/anti-patterns.md](docs/anti-patterns.md) |
| Competitors and positioning | [docs/competitors.md](docs/competitors.md) |

## Commands

```bash
npm install          # once
npm run check:spec   # after any change to spec/ or a Markdown file
```

No other command exists yet. The `deckode` CLI is planned (`CLI-*`): do not document it as working.

## Rules

- Before a feature: find its item in `spec/features.yaml` and meet its `acceptance`. No item: add one first.
- Status changes go in `spec/features.yaml` only, with `evidence`. No checklists or status marks in Markdown.
- `proposed` decisions are not settled. Ask the user before building something hard to reverse on one.
- Fix the rule, not the reproducer: find every place the rule applies, and add a check that fails without the fix.
- A rule that can be checked by a script gets a check. Do not add rules here that nothing enforces if a check is possible.
- Verify a claim against the code, not against another document.
- `README.md` is Korean and for people. Every other document is English, dense, and tables over prose.
- Keep this file under 100 lines (checked).

## Commits

[Conventional Commits](https://www.conventionalcommits.org/): `<type>(<scope>): <description>`, in English.

- Types: `feat` `fix` `docs` `refactor` `perf` `test` `build` `ci` `chore` `revert`. Breaking change: `!` before the colon.
- Scope is optional: a folder or subsystem, such as `spec`, `design`, `parse`, `check`.
- Description: imperative, starts lowercase, no final period, whole subject up to 72 characters.
- One logical change per commit. A feature and its `spec/features.yaml` update go together.
- Run `npm run check:spec` before committing.
