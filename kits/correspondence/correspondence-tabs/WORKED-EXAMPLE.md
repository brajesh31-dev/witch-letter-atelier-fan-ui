# Correspondence Tabs — worked local interaction fixture

## Scenario

Use a true tablist for distinct local fictional letter sections, each with independently selected text panel. Helpful when switching between greeting, body and closing without navigating the host page.

## Expected fixture behavior

Fixture Greeting ArrowRight→Body, companion Greeting, focus and tabindex0 Body. End→Closing. Replace x literal, skip disabled, y; x selected safe text. ArrowRight→y skips disabled. Disabled Home ignored; reconnect Home→x fourth event.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Semantic tablist/tab/tabpanel, one roving tabindex0, aria-selected, keyboard navigation automatically selects and focuses enabled target. Disabled tabs skipped. Literal panel content independent of color/motion.
4. Exercise the documented boundary: If a disabled tab is skipped on arrow navigation that is intentional. If item list changes, selected may normalize to first enabled. Don't manually set private tab DOM; use public items/selected and event.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/correspondence-tabs/demo.html)
