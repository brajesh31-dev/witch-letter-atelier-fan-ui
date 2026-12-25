# Route Legend — troubleshooting and scope boundaries

## Distinguish expected state from a defect

No navigation or route generation service. Invalid CSS colors or out-of-bounds points reject; provide normalized coordinates, not geospatial latitude/longitude. Reapply preferred visibility after replacement if desired.

## Reproduce with the public contract

layers ≤30 unique IDs, label, six-digit hex color, 2–100 bounded coordinate points in 200×100 viewport. visible is list of IDs; replacement layers resets all visible, explicit visible assignment silent. User checkbox emits wla-route-layer-change previous,visible,id.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-route-legend` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/route-legend/demo.html)
