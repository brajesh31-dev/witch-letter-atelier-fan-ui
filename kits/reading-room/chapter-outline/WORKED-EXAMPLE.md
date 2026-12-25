# Chapter Outline — worked local interaction fixture

## Scenario

Navigate a finite nested fictional chapter tree through expandable branches and explicit selection. It is local outline state rather than navigation that changes a browser URL or reads external documents.

## Expected fixture behavior

Fixture open first summary, desk expanded while companion closed; select paper, aria-current true and companion null. Replace x→y with literal x title clears selection silently. Disabled summary cannot open; reconnect expand and select y emits second event.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Native details/summary for disclosure, named selection buttons for parent or leaf, aria-current on selected item, literal titles. Keyboard expansion and selection independent of animation. Keep selection distinct from expansion.
4. Exercise the documented boundary: Opening a branch alone does not automatically select it. IDs must be unique across nested tree; avoid excessive nesting or cycles. After replacing tree, selection may clear; use new ID. No navigation/site tracking implied.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/reading-room/chapter-outline/demo.html)
