# Parcel Counter — troubleshooting and scope boundaries

## Distinguish expected state from a defect

Do not infer quantity from drawn boxes; above24 use output and remainder. Off-grid count rejects rather than rounds; configuration must include valid min/max/count/step. No parcel shipping/inventory operation outside local state.

## Reproduce with the public contract

configuration integer min/max0–10000,step1–10000,count between bounds on min-relative step. count assigns atomically; native set/add/remove/reset(min) user actions emit wla-parcel-count-change previous,count,configuration,action. Box visual capped24; actual numeric count retained.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-parcel-counter` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/parcel-counter/demo.html)
