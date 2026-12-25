# Specimen Drawer — worked local interaction fixture

## Scenario

Retrieve one fictional herbarium specimen into a study tray and return it to its exact original drawer position before another can be chosen.

## Expected fixture behavior

Fixture: retrieve fern→Fern imprint, companion null, focus Return and rose disabled; return restores fern focus; replace x literal <img>/<script> glyph and assign selected silently; disabled return ignored; reconnect return clears.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Native specimen and Return buttons; retrieval focuses Return and return restores exact specimen button focus. Disabled prevents transfer. Literal tray text preserves information independent of glyph; title slot and --wla-ink/--wla-paper style host.
4. Exercise the documented boundary: Do not try simultaneous retrieval: tray holds one specimen, return first. State is fictional local selection not physical loan or catalogue synchronization. Reassign whole collection to update records, inspect selected after replacement. No remote or image requests.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/specimen-drawer/demo.html)
