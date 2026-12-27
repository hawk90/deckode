# Technology research: initial survey

Surveyed 2026-12-27. This is a source-based first pass, not a hands-on benchmark or a stack decision. Package versions, maintenance, license compatibility, install size and performance must be verified for the actual release candidates. See [design categories](design/README.md) for ownership and open questions; [stack.yaml](../spec/stack.yaml) tracks existing candidates, not a complete comparison.

## Runtime direction

Deckode will have its own presentation runtime (D-010). Research reveal.js and Slidev as references, not as runtime foundations. Their behavior and extension models are useful comparisons for deciding what the new runtime needs; a framework-free implementation, DOM shape and specific dependencies remain open.

**Next experiment:** use a small representative deck to examine navigation, step reveals, animations, interactive content and export behavior in the reference tools. Prototype those behaviors in a minimal deckode runtime, then compare theme integration, diagnostics, compatibility and measured output costs. Record versions, steps, measurements and limitations; a single measurement is not a benchmark.

Detailed comparisons and experiment protocols: [runtime](design/runtime.md), [themes](design/theme-research.md), [authoring](design/authoring-research.md), [quality](design/quality-research.md).

## Candidates by category

| Category | Candidates and evidence | Practical evaluation / unresolved issue |
|---|---|---|
| Presentation runtime | A deckode-owned runtime is decided. [reveal.js](https://revealjs.com/plugins/) and [Slidev](https://sli.dev/guide/theme-addon) are references for behavior and extensions. | Prototype navigation, slide lifecycle, animations, interactions, CSS isolation and accessibility; compare behavior and maintenance cost. Framework choice is open. |
| Authoring and source mapping | [remark/unified](https://github.com/remarkjs/remark) parses Markdown to an extensible syntax tree; [MDX](https://mdxjs.com/docs/getting-started/) compiles Markdown and JSX to JavaScript; reveal.js uses [marked](https://revealjs.com/markdown/). | Compare Markdown plus HTML and directives against MDX or native framework syntax. Check source locations through transformations, mixed HTML, slide boundaries, errors and AI authoring. MDX entails executable JavaScript and a JSX runtime; define the trust model. |
| Theme and masters | [Slidev themes](https://sli.dev/guide/write-theme) can supply layouts, components and configuration; reveal.js supports web styling and plugins. CSS, web components or framework components are possible building blocks. | Test two themes with shared and theme-specific masters, fallback behavior, customization and user overrides. A CSS-only package is an unproven option, not a requirement. |
| Dev and build | [Vite](https://vite.dev/guide/assets.html) offers dev and asset handling; a presentation framework is not required. | Test incremental updates, packaging, fonts and images, external resources, offline behavior and export. Single-file output is a separate requirement to validate, not automatic. |
| Rendered checks | [Playwright](https://playwright.dev/docs/browsers) drives Chromium, Firefox and WebKit; [Puppeteer](https://pptr.dev/) is another browser automation candidate. | Compare setup, browser installation, API, rendering fidelity and CI cost. Measure real overflow after fonts/images load; identify animation states and custom content where a check is incomplete. |
| Visual and accessibility checks | [Playwright visual comparisons](https://playwright.dev/docs/test-snapshots) and [axe integration](https://playwright.dev/docs/accessibility-testing) are candidates. | Screenshot results depend on environment and baselines; automated accessibility checks cover only part of accessibility. Define useful diagnostics and manual review. |
| Performance | Browser performance traces and [Lighthouse](https://developer.chrome.com/docs/lighthouse/overview/) are candidates for investigation. | Measure startup, assets, transitions and interactive slides on representative hardware. A page-load score alone does not establish presentation smoothness. Fix budgets and reproducibility only after measurement. |
| Code and math | [Shiki](https://shiki.style/) supports syntax highlighting and [transformers](https://shiki.style/packages/transformers); [KaTeX](https://katex.org/) renders math. | Evaluate theme integration, languages, output size and rendering cost. The proposed custom token model needs a prototype; neither library is mandatory yet. |

## How to continue independently

Each category can advance without completing the others. Record its problem, candidate comparison, evidence, open questions and a small experiment in its design document. Link to affected categories when an interface matters. Update [decisions](../spec/decisions.yaml) only when a consequential choice needs recording; adoption requires a confirmed decision and relevant evidence. Avoid treating a candidate, a prototype, or this survey as a commitment.
