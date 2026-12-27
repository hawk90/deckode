# Architecture (draft)

Target, not current state. Subsystem designs: [design/](design/README.md).

```text
slides.md -> parse (remark) -> slide tree with source lines -> validate (layout schemas) -> HTML -> dev | build | check
theme.css ---------------------------------------------------------------------------------^
```

Every node keeps its source file and line from parse to check, so an error can point at the Markdown.

## Languages and files (D-008, D-009)

| What | Language | File |
|---|---|---|
| Deck | Markdown, YAML header | `slides.md` |
| Theme, preset | Plain CSS, no Sass | `theme.css`, `presets/<name>.css` |
| Engine, CLI, browser runtime | TypeScript, ESM only | `src/**/*.ts` |
| Layout schema | TypeScript with Zod | `src/layouts/<name>/schema.ts` |
| Code language | TypeScript | `src/highlight/languages/<name>.ts` |
| Check output for tools | JSON | stdout |
| Built deck | HTML | One `.html` file |
| Tests | TypeScript | `tests/<area>/<behavior>.test.ts` |
| Project state | YAML | `spec/*.yaml` |
| Repo scripts | JavaScript now, needs no build | `tools/*.mjs` |

## Planned source folders

Create a folder with its first real file, not before.

| Path | Owns | May import |
|---|---|---|
| `src/parse/` | Markdown to slide tree | |
| `src/layouts/<name>/` | One layout: schema, HTML, example slide | |
| `src/highlight/` | `defineLanguage` and languages | |
| `src/render/` | Slide tree to HTML | `layouts`, `highlight` |
| `src/runtime/` | Browser code: navigation, scaling, steps, URL | |
| `src/check/` | One file per rule | `parse`, `layouts`, `render` |
| `src/cli/` | One file per command | all of the above |

One concept per file, named for it. No `utils`, `helpers`, `common` or `misc`.

## CI

[ci.yml](../.github/workflows/ci.yml) runs `check:spec` only. Add a step when there is something for it to check:

| When | Add |
|---|---|
| First file in `src/` | Type check, lint and format, unit tests |
| CLI-003 measures overflow | A job with Playwright |
| Presets exist | `check` on every layout in every preset |
| First npm release | Release workflow, dependency updates, vulnerability scan |
