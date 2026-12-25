# Catalog Breadcrumbs — worked local interaction fixture

## Scenario

Navigate a caller-supplied fictional folder hierarchy and backtrack to ancestors without changing browser location. The component exposes actual path through validated parent-child edges rather than a textual breadcrumb guess.

## Expected fixture behavior

Fixture descend fern from Leaves→archive,botanical,leaves,fern while companion Leaves. Backtrack ancestor1→botanical length2 and heading focus. Invalid archive,fern path throws. Replace literal x root/y child silently; disabled ignored; reconnect choose y third event.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Named native breadcrumb and child buttons, current folder heading receives focus when backtracking/descending; readable path/child count. Literal labels and explicit hierarchy, no color-only navigation.
4. Exercise the documented boundary: Invalid path such as skipping intermediate ancestors rejects; construct full root-to-folder sequence. Replacing tree intentionally resets to new root. No URL routing, network folder access or real archive storage.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/catalog-breadcrumbs/demo.html)
