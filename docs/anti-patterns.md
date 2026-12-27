# Anti-patterns

Cite the ID in reviews. `observed`: seen in the named project. `hypothesis`: expected here, not yet seen.
IDs are stable. These notes reflect earlier sketches; CSS layer restrictions in particular apply only if that proposed design is adopted.

| ID | Do not | Because | Basis |
|---|---|---|---|
| CSS-1 | Ship CSS outside `@layer` | Unlayered CSS beats every layer, so themes cannot override it | observed: probe in design/theme.md |
| CSS-2 | Use `!important` inside a layer | It reverses layer order: `engine` beats `theme` | observed: probe in design/theme.md |
| CSS-3 | Let the engine set color, font or spacing | Themes then have to undo it | hypothesis |
| MD-1 | Treat a parse without errors as correct | Remark turns `10:30` and a glued `---` into other nodes silently | observed: probe in design/authoring.md |
| THM-1 | Copy theme values into slides | Changing the theme later does not change the deck | observed: open-slide `create-theme` skill |
| THM-2 | Change a public class or variable without a contract test | Themes break silently | hypothesis |
| CHK-1 | Estimate overflow from character counts | Fonts and CJK text make the estimate wrong | hypothesis |
| CHK-2 | Hide overflow with `overflow: hidden` | Content is lost and the check sees nothing | hypothesis |
| CHK-3 | Measure before fonts and images load | The result differs from what the audience sees | hypothesis |
| CHK-4 | Report a problem without its source line | An LLM cannot fix it reliably | hypothesis |
| DOC-1 | Write a rule that nothing checks | It gets forgotten at the next call site | observed: ruse failure mode D1 |
| DOC-2 | Record status in more than one file | The copies drift | observed: bitvue "Known doc drift" |
| DOC-3 | Describe planned features as working | Readers and agents rely on them | observed: ruse failure mode P3 |
| DOC-4 | Add a spec file before something needs it | Upkeep grows with no reader | hypothesis |
