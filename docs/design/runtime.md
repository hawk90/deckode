# Presentation runtime: technology research

Research snapshot: 2026-12-27. Own runtime is accepted (D-010); the choices below are recommendations for prototypes, not adopted dependencies or measured results.

## Responsibilities and boundaries

The browser runtime owns slide and step state, navigation, URL restoration, lifecycle, transition coordination and presentation mode. It exposes a small interface for themes and custom content; parsing, build and browser-based diagnostics need not ship to viewers. Define focus behavior, print state, motion preferences and cleanup alongside navigation.

## Rendering and state

| Candidate | Benefits | Costs and tests |
|---|---|---|
| DOM + TypeScript, no UI framework | Direct access to standard web APIs and HTML/CSS; potentially small runtime. | Lifecycle, cleanup and state consistency become our responsibility. Bundle size and maintainability must be measured, not assumed. |
| Web components / Lit | Native custom elements provide composition; [Lit](https://lit.dev/docs/components/overview/) adds reactive components. | Component and Shadow DOM boundaries affect global themes, source mapping and print. Measure both framework cost and authoring convenience. |
| React / Vue / other UI framework | Established component and state ecosystems; complex interactive widgets can reuse existing skills. | Dependency, integration and output costs; a framework requirement can narrow theme authorship. Framework-based content may still be possible with a separate core. |

**Prototype preference:** DOM + TypeScript for a minimal core, with an explicit integration boundary for custom JS or components. Do not claim zero framework or optimal size until comparing representative decks. Decide whether all slides remain in the DOM, are mounted on demand, or use a hybrid after measuring initialization, memory, slide navigation, focus and print behavior.

## Animation and transitions

| Technique | Best fit | Limitation |
|---|---|---|
| CSS transitions / keyframes | Declarative transitions and theme-authored styling. | Cancellation, orchestration and inspecting intermediate states require a lifecycle contract. |
| [Web Animations API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Animations_API) | Programmatic playback, cancellation, stepping and synchronized effects. | Requires coordinating custom CSS animations and user-defined scripts separately. |
| [View Transitions API](https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API) | Transitions between DOM states, including shared visual elements. | Snapshot semantics, browser support for specific features, focus and interruption require testing; use feature detection and a fallback. |
| [requestAnimationFrame](https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame) | Custom per-frame work or canvas-based interactive content. | Timing must use timestamps; callbacks may pause in background tabs. Avoid making every ordinary transition a JS frame loop. |

**Prototype preference:** CSS for basic transitions, Web Animations API when explicit control is necessary; evaluate View Transitions as an optional enhancement. Measure rendering, not API names: layout and paint can dominate, while `transform` and `opacity` are often cheaper but not a guarantee ([web.dev](https://web.dev/articles/animations-overview)). Honor reduced motion and define reverse, interruption, background tab, step and export behavior.

## Probe

Build a disposable deck with 30 mixed slides, steps, one JS interaction, one canvas animation and a media-heavy slide. Compare all-mounted and lazy/hybrid strategies at fixed viewport on named browser versions and hardware. Record startup, navigation latency, main-thread trace, memory where available, runtime bytes, focus behavior, print output and failure cases. Repeat runs; preserve the fixture and methodology. Do not use this fixture alone to set a universal budget.
