# Letter Stack — worked local interaction fixture

## Scenario

Reorder fictional correspondence drafts in a local stack with an accessible button alternative to drag/drop.

## Expected fixture behavior

Fixture: move garden down→archive,garden,paper and focus garden button, companion unchanged; internal paper drop on archive→paper,archive,garden; duplicate order rejects; literal replacement x,y; disabled ignored; reconnect x down→y,x.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Native move buttons allow keyboard/touch without dragging and restore sensible focus to moved item control. Boundary moves constrained. Disabled blocks reorder; each instance maintains independent order.
4. Exercise the documented boundary: Do not assign duplicate, missing or unknown IDs; incomplete permutations reject. Replacement items resets order from supplied records silently. No file upload or cross-instance drag import; caller persists order if needed.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/letter-stack/demo.html)
