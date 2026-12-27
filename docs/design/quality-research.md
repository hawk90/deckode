# Quality and performance: technology research

Research snapshot: 2026-12-27. Recommendations below require actual fixtures and measurement. [check.md](check.md) retains an earlier narrow sketch.

| Check | Candidate | What it can and cannot establish |
|---|---|---|
| Source / contract | AST and schema validation, for example [Zod](https://zod.dev/) or JSON Schema validators | Can report invalid structured input before rendering. Cannot determine visual fit from schema alone; arbitrary HTML needs separate handling. |
| Rendered overflow | [Playwright](https://playwright.dev/docs/browsers) or [Puppeteer](https://pptr.dev/), plus DOM geometry | Real browser layout is essential. Bounds, clipping, transformed elements, intentional bleed, nested scroll areas, canvas, cross-origin iframes and animations make a universal check hard. Report untested states and source mapping confidence. |
| Visual regression | [Playwright screenshots](https://playwright.dev/docs/test-snapshots) | Finds changes against a baseline, not whether a slide is aesthetically good. Fonts, OS and rendering environment affect results. |
| Accessibility | [axe with Playwright](https://playwright.dev/docs/accessibility-testing) plus keyboard/manual testing | Finds some detectable issues. Automated success does not imply accessible presentation or good focus behavior. |
| Performance | [Chrome DevTools performance traces](https://developer.chrome.com/docs/devtools/performance/overview), browser timing and [Lighthouse](https://developer.chrome.com/docs/lighthouse/overview/) | Test startup and navigation separately from transitions and interaction. Lighthouse's page audits alone do not prove smooth animation. Hardware, browser, fonts, media and sampling must be recorded. |

**Prototype preference:** Playwright for a browser-driven reference harness; evaluate Puppeteer if browser or operational needs make it simpler. Do not conflate the test runner with the user-facing checker, or require a bundled browser without measuring installation and distribution costs.

## Probe protocol

Use a known fixture with deliberately clipped text, a nested scroll region, intentional decorative bleed, a delayed font and image, a CSS transform, an iframe, canvas, and step/animation states. Define expected findings and explicit skipped/unknown results before implementation. Wait for relevant resources, record viewport and scale, and check each documented stable state. Test that a finding maps to a source location when possible and otherwise names the rendered element with limited confidence. Determine false positives and misses manually; no single DOM metric establishes visible overflow for all content.

For performance, capture startup and repeated transitions on a recorded browser, viewport and hardware with warm/cold conditions. Record total asset sizes, distributions of navigation timing and long tasks, and traces for representative interactions; repeat enough runs to inspect variance. Treat budgets as provisional until representative devices and decks exist. Preserve traces and fixtures so a later result is reproducible.
