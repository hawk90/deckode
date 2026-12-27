# deckode check (D-006)

| Stage | Finds | Needs a browser |
|---|---|---|
| Source | Unknown layout, bad fields, unknown slot, parser traps in [authoring.md](authoring.md) | No |
| Rendered | Content past the canvas or its slot, after fonts and images load | Yes |

Draft of one problem in JSON output:

```json
{ "rule": "overflow", "severity": "error", "slide": 3, "file": "slides.md", "line": 42, "message": "Slot left is 84px too tall" }
```

Without Playwright, the rendered stage is reported as skipped, never as passed.

## Open

- Exit code when the rendered stage is skipped.
