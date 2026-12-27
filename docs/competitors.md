# Competitors

Snapshot: 2026-12-27, from repository source, docs and the GitHub API. No deck was built with any of them.
"Not found" means a search of source or docs found nothing, not proof of absence.

| Tool | Stars | Authoring | Making a theme | Overflow check |
|---|---:|---|---|---|
| [reveal.js](https://github.com/hakimel/reveal.js) 6.0.2 | 72.8k | HTML, Markdown | Copy a Sass file and build; exposes `--r-*` variables | Not found |
| [Slidev](https://github.com/slidevjs/slidev) 53.5.2 | 50.0k | Markdown + Vue | Package with CSS and Vue layouts | Skill tells the agent to look at the slides |
| [frontend-slides](https://github.com/zarazhangrui/frontend-slides) | 35.2k | LLM writes HTML | Style presets | Not examined |
| [open-slide](https://github.com/open-slide/open-slide) | 10.5k | React TSX | `<id>.md` guide + `<id>.demo.tsx`, copied into slides | Agent does the arithmetic, then a screenshot |
| [presenterm](https://github.com/mfontanini/presenterm) | 9.1k | Markdown, terminal | One YAML file | Built in (`validate_overflows`), off by default |
| [Marp CLI](https://github.com/marp-team/marp-cli) 4.5.1 | 4.0k | Markdown | **One CSS file** | Not found |
| [SlideBreeze](https://github.com/DavidTorro/SlideBreeze) 0.6.0 | 1 | TSX + YAML text | Tailwind based | **`validate` and `check`** |

Related: [SlideGauge](https://github.com/nibzard/slidegauge) (5 stars) lints Marp Markdown for LLMs by text length and
line count. Looked at only briefly: Quarto, Spectacle. Not covered: commercial services.

## Position

Deckode takes inspiration from reveal.js's web-slide flexibility, Slidev's developer-oriented authoring, and slide masters' reusable designs and layouts. It aims to reduce the effort of creating, testing and maintaining themes while supporting both structured authoring and custom web content. AI assistance is useful when it can follow a documented contract and act on useful diagnostics; a skill or a particular interface is not yet designed.

The table is an initial research snapshot, not a benchmark or proof that another tool lacks a feature. Theme quality, performance, authoring experience and compatibility need hands-on comparisons before making stronger claims.
