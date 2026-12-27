# Themes and masters: technology research

Research snapshot: 2026-12-27. A theme supplies reusable design, masters and elements; packaging and implementation remain open. No option has been prototyped here.

## Structures to compare

| Approach | What it provides | Trade-off |
|---|---|---|
| HTML templates / slots + CSS | Familiar markup and style; masters can define structure and content insertion points. | Need a format for inputs, slot validation, escaping, lifecycle and versioning. Arbitrary templates may not port across themes. |
| Custom elements without Shadow DOM | Reusable HTML tags and browser lifecycle, while global CSS can reach content. | CSS collisions and public DOM changes remain contract risks. |
| Custom elements with [Shadow DOM](https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_shadow_DOM) | Isolated internal DOM and styles. | Isolation also prevents ordinary outer selectors from styling internals; design explicit custom properties/parts and test print, slots and diagnostics. |
| Framework components (Lit, Vue, React) | Component composition and authoring tools. | May impose a framework or build on theme authors, and can complicate packaging or runtime interoperability. |

CSS Grid/Flexbox are candidates for master layout; [container queries](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Containment/Container_queries) can adapt reusable components to their container but introduce containment semantics that must be tested. CSS variables and [cascade layers](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Cascade_layers) can organize overrides: unlayered normal rules and `!important` alter precedence, so layers alone do not guarantee predictable custom CSS.

**Prototype preference:** start with light-DOM HTML templates and CSS variables plus a small documented slot contract. Compare one isolated web component for a complex widget. This is a test hypothesis, not a restriction on user content or final packaging.

## Compatibility and testing

Separate shared master names and slot meanings from theme-specific masters. A theme manifest could declare capabilities, assets and contract version; whether it is CSS plus HTML, a package or something else remains open. Decide behavior for a missing master or slot explicitly; a visual fallback may change meaning, so report it and test it rather than silently substituting.

Probe two visually different themes with cover, text, comparison, a custom timeline and interactive content. Change themes without editing common content; test long Korean and English text, fonts loaded and unavailable, image aspect ratios, unknown slots, custom styles, 16:9 and portrait, and print. Compare implementation size, authoring steps and failures. Define portability only for combinations demonstrated by the contract tests, not all possible HTML.
