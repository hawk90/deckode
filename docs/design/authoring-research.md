# Authoring: technology research

Research snapshot: 2026-12-27. The examples in [authoring.md](authoring.md) are an earlier syntax sketch, not an adopted format.

| Option | Strength | Cost / investigation |
|---|---|---|
| Markdown + raw HTML | Familiar input and direct access to web markup. | Markdown/HTML parsing boundaries and custom script execution must be specified; arbitrary structure weakens automatic validation and source mapping. |
| [remark/unified](https://github.com/remarkjs/remark) AST with extensions | Plugin ecosystem and structured transformations can support source diagnostics. | Validate location preservation end to end, extension syntax and parser interactions; HTML and executable components need a separate policy. |
| [MDX](https://mdxjs.com/docs/getting-started/) | Markdown with component composition and JS expressions. | Compiles to JavaScript and requires a JSX runtime. More expressive input also introduces executable content and build complexity. |
| HTML-first | No impedance mismatch for custom markup and interactive web content. | Frequent structured authoring may be verbose; metadata, authoring ergonomics and AI feedback need design. |

**Prototype preference:** support structured Markdown plus a clear HTML escape hatch in one experiment; compare against HTML-first and MDX with the same deck before selecting syntax. Do not force arbitrary content through a schema intended for built-in masters. Define whether author inputs are trusted, and what happens when shared decks or themes execute code; a parser or browser iframe alone should not be assumed to provide isolation.

Probe a short CJK deck with metadata, slide separators in code fences, nested markup, custom CSS, a JS widget, source errors and a theme-specific master. Compare readability, line mapping after transformations, failure diagnostics and export. Record the trust assumptions and compare the authoring burden for people and LLMs.
