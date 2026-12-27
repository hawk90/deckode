# Design

One file per subsystem. These are drafts: what is built is in [spec/features.yaml](../../spec/features.yaml), and why is in
[spec/decisions.yaml](../../spec/decisions.yaml).

| File | Covers | Features |
|---|---|---|
| [authoring.md](authoring.md) | `slides.md` syntax, layouts, slots | LAY-001, LAY-002 |
| [theme.md](theme.md) | CSS layers, variables, presets | THM-001, THM-002, PRE-001, PRE-002, CLI-004 |
| [highlight.md](highlight.md) | `defineLanguage` | HL-001 |
| [check.md](check.md) | `deckode check` rules and output | CLI-003 |

No file yet for the runtime (`ENG-*`), `dev` or `build`: write one when that work starts.
Before coding a subsystem, resolve its "Open" list with the user, then record hard-to-reverse answers in `decisions.yaml`.
