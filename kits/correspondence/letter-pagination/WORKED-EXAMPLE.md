# Letter Pagination — worked local interaction fixture

## Scenario

Display local supplied multi-page fictional text with independent navigation state, previous/next and direct jump. This is a finite content reader, not a page-generating or printing service.

## Expected fixture behavior

Fixture starts page1 with Previous disabled; Next→2 while companion1, event previous1. Submit jump3→last page with Next disabled. Replace pages with literal '<img>'→page1 without extra event; empty→0. Disabled no navigation; reconnect Next→2 single event.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Native Previous/Next boundary buttons, labeled page jump form, textual progress and literal article. Keyboard controls independent of decorative motion; title slot, panel/status parts. Empty pages disable input rather than presenting phantom page.
4. Exercise the documented boundary: When there are no pages, expect page0 and disabled jump; don't treat index0 as first content. Setting invalid page differs from replacing pages which clamps. Host handles persistence and book source externally.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/letter-pagination/demo.html)
