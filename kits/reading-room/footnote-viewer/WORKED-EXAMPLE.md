# Footnote Viewer — worked local interaction fixture

## Scenario

Disclose one local note in a supplied fictional reading passage. A different reference replaces the open note, and explicit close returns the reader to its reference instead of opening a navigation page.

## Expected fixture behavior

Fixture click paper→open while companion null, aria-expanded true. Click leaf→replace and paper false; Close→null hidden and focus leaf. Assign literal passage/notes and selected x silently. Disabled close ignored; reconnect click x toggles closed as fourth event.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Named numbered reference buttons aria-expanded reflects active note, inline content hide/open, Close returns exact triggering reference focus. No need pointer hover or color-only indicator; use readable note text.
4. Exercise the documented boundary: If another note is selected, prior content intentionally closes; not a multi-open accordion. Unknown IDs must be validated; no remote source retrieval or protected passages. Programmatic selected updates silent.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/reading-room/footnote-viewer/demo.html)
