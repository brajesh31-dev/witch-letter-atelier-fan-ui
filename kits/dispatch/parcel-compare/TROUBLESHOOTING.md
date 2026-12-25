# Parcel Compare — troubleshooting and scope boundaries

## Distinguish expected state from a defect

Negative delta means B smaller than A, not invalid input. Zero dimension rejects full update; convert units before assignment. Actual shipping charges, volumetric billing and carrier limits are outside scope.

## Reproduce with the public contract

parcels is atomic {a,b}; each label, length,width,height positive ≤1000 cm, grams 0–1,000,000. comparison exposes volumes, volume/weight/length/width/height deltas B minus A. Swap exchanges records and emits wla-parcel-compare-change previous,parcels,comparison.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-parcel-compare` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/parcel-compare/demo.html)
