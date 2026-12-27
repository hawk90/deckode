# Theme (D-001, D-002)

| Layer | Owns | Must not |
|---|---|---|
| `engine` | Canvas size, scaling, slide visibility, print | Set color, font or spacing |
| `preset` | Base look of every layout, default variables | Be required by a theme |
| `theme` | One CSS file, usually variables | Depend on undocumented classes |
| `user` | Per-deck changes | |

```css
@layer engine, preset, theme, user;

@layer theme {
  :root {
    --accent: #7c3aed;
    --surface: #ffffff;
    --ink: #1a1b26;
    --font-heading: "Pretendard";
    --radius: 12px;
  }
}
```

Probe in Chrome, 2026-12-27: an `h1` rule in `theme` beat `#a.b h1` in `engine`. `!important` in `engine` beat `theme`.
CSS outside any layer beat all of them.

## Open

- Variable names and the class list that form the public contract (`THM-002`).
- Whether deckode wraps a theme file in `@layer theme` itself. If not, a theme without a layer also beats `user`.
