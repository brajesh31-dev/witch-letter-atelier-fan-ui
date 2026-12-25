# Text Preview Truncation — worked local interaction fixture

## Scenario

Offer a compact local text preview with an explicit expansion control and bounded Unicode-aware truncation.

## Expected fixture behavior

Fixture: expand initial then set limit1 text é👩‍🌾<img>→é…; limit2→é👩‍🌾… under fixture runtime; x disables toggle, no ellipsis; disable longer text blocks expansion; reconnect expands.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Native expand/collapse button, actual literal text remains readable, independent instance and disabled state. Caller can provide title slot context; do not hide essential instructions solely in collapsed text.
4. Exercise the documented boundary: Unicode grapheme handling depends on environment fallback, so do not promise identical segmentation in all runtimes. Expanded means bounded text, not remote full document. HTML-like text is rendered literally.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/reading-room/text-preview-truncation/demo.html)
