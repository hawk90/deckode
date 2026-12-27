# Design categories

Design each area independently, starting with its purpose and constraints; go deeper only when needed. Connect categories at their shared interfaces rather than requiring a complete sequential design. Existing documents are sketches, not settled contracts. Research and comparisons live in [technology research](../technology-research.md).

| Category | Scope and links | First question |
|---|---|---|
| Product and workflow | Authoring, preview, theme creation, AI assistance | What must a person and an agent be able to do end to end? |
| Authoring | [Research](authoring-research.md), [syntax sketch](authoring.md); custom web content | What source formats give useful freedom and diagnostics? |
| Theme and masters | [Research](theme-research.md), [theme sketch](theme.md); contracts and assets | What is shared across themes, and what is theme-specific? |
| Runtime and presentation | [Research](runtime.md); navigation, animation, interaction, notes | How should our runtime handle navigation, lifecycle and interactive content? |
| Quality and performance | [Research](quality-research.md), [check sketch](check.md); visual, accessibility and performance | What can be measured reliably and explained to the author? |
| Build and export | Dev server, assets, offline output, PDF | Which outputs and fidelity are required? |
| Code and content | [Highlight sketch](highlight.md); math, media and other content | Which capabilities belong in core versus extensions? |

The sketches predate the broader slide-master direction. Syntax, CSS-only themes, schemas and implementation details are not commitments. Start a new category document when there is a concrete question or evidence; there is no need to create empty files. Within a category capture purpose, options, evidence, open questions and next experiment as appropriate.

Track feature status in [features](../../spec/features.yaml) and consequential choices in [decisions](../../spec/decisions.yaml). Resolve decisions relevant to the current work; unrelated questions can wait.
