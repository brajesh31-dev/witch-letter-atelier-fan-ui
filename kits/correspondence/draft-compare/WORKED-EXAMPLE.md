# Draft Compare — worked local interaction fixture

## Scenario

Use in a local revision review to show added, removed and unchanged fictional lines; consumers can inspect the line sequence, not merely a visual mismatch. Keep canonical drafts and approval decisions in the host application.

## Expected fixture behavior

Fixture before First|Old|Last versus after First|New|Last gives same,removed,added,same. Edit after to match →3 same, companion empty. Set afterText '<img>' literally and replace beforeText with220 lines→200 silently. Disabled input no mutation; reconnect and edit Yes gives one event.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Two labeled native textareas and literal sequence rows with explicit kind labels; a color-only diff is insufficient. The textual summary counts all three kinds. Preserve normal editing shortcuts, focus and readable contrast when customizing.
4. Exercise the documented boundary: This is line-level LCS, not character-level or merge-conflict resolution. Long documents can be truncated by caps; keep original outside component. A disabled edit is ignored; literal markup remains text.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/draft-compare/demo.html)
