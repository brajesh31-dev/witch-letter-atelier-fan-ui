# Page Zoom — worked local interaction fixture

## Scenario

Provide a zoom study confined to one scrollable fictional reading page. The component adjusts the content's font/geometry without magnifying its surrounding interface controls or the entire browser.

## Expected fixture behavior

Fixture plus at100→125 and CSS --zoom1.25, companion100; slider200→upper bound/plus disabled. Set '<img>' literal; assigning140 rejects. Disabled reset ignored; enabled Reset→100. Reconnect minus→75 and fourth event.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Labeled native range, zoom buttons/reset with bound disabling, textual percentage and independent scrollable preview. Maintain focus, allow scrolling after enlargement, use semantic text and reduced motion where applicable.
4. Exercise the documented boundary: A value140 rejects because not on valid25-step grid; use125/150. At200 plus button disabled. This is internal preview zoom not browser zoom/accessibility substitute. Literal content never HTML.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/reading-room/page-zoom/demo.html)
