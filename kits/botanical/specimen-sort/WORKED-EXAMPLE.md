# Specimen Sort — worked local interaction fixture

## Scenario

Show supplied fictional catalog rows sorted by textual name/category or numeric count while preserving deterministic order of equal keys. Use sorted output for display, not as mutation of source data.

## Expected fixture behavior

Fixture default order fern,mint,rose by name. Choose count asc→rose,mint,fern; companion name unchanged. Desc→fern,rose,mint with stable tie. Replace literal x row silently; disabled sort ignored; reconnect select category emits third event.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Labeled native sort/direction selects and semantic table, explicit current direction/summary; literal labels. Keyboard operating system controls remain available; title/panel/status parts maintain accessible structure.
4. Exercise the documented boundary: If equal counts do not reverse with descending, that's stable tie behavior. Read sortedRows rather than reorder source rows; numeric count sorts numerically, not as strings. Supply safe integers and unique IDs.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/specimen-sort/demo.html)
