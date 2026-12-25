# Font Switch — worked local interaction fixture

## Scenario

Preview supplied local text with one of four system font stacks to compare visual reading style without loading external fonts.

## Expected fixture behavior

Fixture: choose mono→computed monospace, companion serif; assign sans silently selects radio; text <img> literal; unknown style-choice attribute falls back serif; disabled mono ignored; reconnect slab second event.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Native radio group supports keyboard and touch with explicit labels. Visible sample text and selected radio identify state; disabled blocks changes; each instance independent. Host should preserve browser zoom and readable typography regardless of selected style.
4. Exercise the documented boundary: Installed font chosen from local stack depends on platform, so no custom font guarantee or font synchronization. Unknown markup attribute falls back but invalid property throws, distinct behaviors. Sample-only, not whole-site theme mutation; literal text safe-rendered.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Local standalone demo](demo.html)
