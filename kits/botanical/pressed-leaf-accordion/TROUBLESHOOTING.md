# Pressed Leaf Accordion — troubleshooting and scope boundaries

## Distinguish expected state from a defect

Unknown open ID invalid; caller must use declared IDs. Focused header and open content may differ because navigation does not select; read open for actual state. Literal text only, no remote botanical records.

## Reproduce with the public contract

entries ≤100 unique IDs,label,detail; open known ID/null. Header toggles single expanded region, choosing new closes previous. User emits wla-leaf-accordion-change previous,open; replacement can clear stale ID silently.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-pressed-leaf-accordion` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/pressed-leaf-accordion/demo.html)
