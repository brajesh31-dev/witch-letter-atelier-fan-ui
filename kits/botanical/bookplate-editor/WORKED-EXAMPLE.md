# Bookplate Editor — worked local interaction fixture

## Scenario

Compose a fictional bookplate using caller-supplied local title/subtitle and a selectable original decorative border. Useful for a reading or stationery preview; avoid real identity or personal ownership claims.

## Expected fixture behavior

Fixture title '<img>', border stamped→literal preview and independent companion Garden archive. Assign subtitle Local subtitle silently. Invalid border unknown plus title bad rejects atomically. Disabled title edit ignored; Reset restores Garden archive; reconnect edit New title emits fourth event.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Labeled native text fields/select and Reset, visible heading/subtitle and border label. Keep text accessible independent of ornamental border and color. Preserve title and status parts, visible focus.
4. Exercise the documented boundary: Invalid border rejects entire partial patch, not only border field. Treat limits as safe preview bounds; avoid real name/book ownership. Programmatically update subtitle silently and read returned normalized value.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/bookplate-editor/demo.html)
