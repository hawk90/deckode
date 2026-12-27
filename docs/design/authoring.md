# Authoring (D-004, D-008)

```md
---
theme: ./theme.css
preset: lecture
---

::cover{author="Kim"}

# CUDA basics

---

::compare

# CPU and GPU

:::left
- Few fast cores
:::

:::right
- Many simple cores
:::
```

| Syntax | Meaning |
|---|---|
| YAML at the top of the file | Deck settings. The only YAML block |
| `---` with a blank line before it | Next slide |
| `::name{field="value"}` first in a slide | Layout and its schema fields. Omitted: `default` |
| `:::name` ... `:::` | Slot of the layout |

## Parser traps

Seen in a probe with remark-parse, remark-directive and remark-frontmatter on 2026-12-27.

| Input | Parsed as | Required behavior |
|---|---|---|
| `text` then `---` on the next line | An h2 heading, no slide break | `check` error |
| `10:30`, `16:9`, `a:b`, `비율:높음` | Inline directive `:30`, `:9`, `:b`, `:높음` | Restore as plain text: inline directives are not used |
| `:::left` never closed | Swallows every later slide | `check` error at the opening line |
| A second YAML block inside the deck | A slide break and an h2 heading | `check` error |
| `---` inside a code block | Code | Nothing to do |

## Open

- How a list or block is marked for step-by-step reveal.
- How speaker notes are written.
