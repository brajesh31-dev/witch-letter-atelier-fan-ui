# Archive Shelves — troubleshooting and scope boundaries

## Distinguish expected state from a defect

If zero filters shows more results, that's the defined all-category state. Invalid/nonexistent filters aren't preserved after replacement. Supply actual categories and unique IDs; no external search is performed.

## Reproduce with the public contract

`items` cloned max300 unique IDs, titles and nonempty categories. Readonly `categories` distinct labels; `filters` only existing labels, no filters means all; readonly `matchedItems` cloned OR union. `disabled`; composed `wla-shelves-change` {previous,filters,matchedIds}; setters silent.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-archive-shelves` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/archive-shelves/demo.html)
