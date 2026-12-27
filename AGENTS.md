# Working notes for coding agents

Deckode aims to combine web-slide freedom with easier theme creation and quality checks. Themes act like slide masters: shared design, layouts and reusable elements. Markdown is a convenient entry point, not a restriction on HTML, CSS or interactive content. See [README.md](README.md) for the product direction.

The project is in design: there is no slide engine yet. Do not describe planned behavior as implemented.

## Where to look

| Need | Source |
|---|---|
| Feature drafts and status | [spec/features.yaml](spec/features.yaml) |
| Decisions and open choices | [spec/decisions.yaml](spec/decisions.yaml) |
| Technology candidates | [spec/stack.yaml](spec/stack.yaml) |
| Spec format and update rules | [spec/README.md](spec/README.md) |
| Design categories and architecture | [docs/design/README.md](docs/design/README.md), [docs/architecture.md](docs/architecture.md) |
| Technology research | [docs/technology-research.md](docs/technology-research.md) |
| Research and pitfalls | [docs/competitors.md](docs/competitors.md), [docs/anti-patterns.md](docs/anti-patterns.md) |

- Work within the relevant design category; record cross-category interfaces without blocking on unrelated open questions.
- `proposed` decisions and design sketches are experiments, not commitments. Discuss hard-to-reverse choices before implementing them.
- Keep feature status in `spec/features.yaml`; update acceptance and evidence when the scope or implementation changes. Add a feature before implementing it.
- Verify claims against implementation or primary evidence. Keep constraints and documents proportionate to what exists; do not create empty scaffolding.
- README is Korean; other project documents are English. After changes to Markdown or `spec/`, run `npm run check:spec`.

- Use Conventional Commits in English: `<type>(<scope>): <description>`, imperative lowercase subject, no final period, at most 72 characters. Group one logical change per commit and run `npm run check:spec` before committing.
