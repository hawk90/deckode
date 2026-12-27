# Architecture (draft)

Deckode will build its own presentation runtime (D-010); no engine exists yet. The sketches in [design/](design/README.md) explore implementation options, not a settled contract.

A possible pipeline parses author input, preserves source locations where possible, renders slides with a theme, and checks the result. Built-in or theme-provided masters could offer structure and validation, while custom HTML, CSS and interactive content provide an escape hatch. What can be checked, mapped back to source, or ported between themes depends on the chosen authoring and extension model.

Open questions:

- What belongs in the common theme contract, and what may a theme define itself?
- How are custom markup, styles and behavior authored and packaged safely and conveniently?
- What compatibility and fallback guarantees are realistic when switching themes?
- Which checks are reliable for custom content and how are skipped or uncertain checks reported?
- Which performance checks are actionable, and how should animation and interactive content be measured?

Create source folders when implementation needs them. [CI](../.github/workflows/ci.yml) currently runs `npm run check:spec`.
