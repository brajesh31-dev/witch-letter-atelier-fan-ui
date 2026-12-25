# Reading Bookmark — worked local interaction fixture

## Scenario

Integrate as a temporary reader location for a fictional finite book. A saved marker and current page are distinct, so browsing elsewhere does not erase the saved page until explicit replacement/clear.

## Expected fixture behavior

Fixture first pages100 page24 without marker, companion pages40 page12 bookmark9. Save first→24, set first page77 silently then Return→24 with previous.page77. Clear yields null. Set page900→100 silently; reconnect and edit page38 produces one user event.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Native labeled number field, Save/Return/Clear buttons; return/clear disabled when bookmark absent. Polite status communicates page/total/bookmark independently of decorative ribbon. Use title and panel/book/ribbon/page-input/status parts; reduced motion suppresses ribbon transition.
4. Exercise the documented boundary: An absent bookmark makes return unavailable by design. If page assignment exceeds total, expect clamping; set total first. Applications requiring durable reading records must own persistence externally and restore validated state.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/reading-room/reading-bookmark/demo.html)
