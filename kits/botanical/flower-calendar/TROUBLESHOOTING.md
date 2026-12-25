# Flower Calendar — troubleshooting and scope boundaries

## Distinguish expected state from a defect

Partial year record assignment rejects; provide all12. Decorative month labels do not imply growing conditions, weather data, date scheduling or live forecasts. Assign updated calendar array silently and inspect entry.

## Reproduce with the public contract

entries exactly one unique record per month1–12 with label/note and six-digit hex color; month1–12; entry read-only. Previous/next wrap at year boundaries; direct month choice updates state. User emits wla-flower-month-change previous,month,entry.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-flower-calendar` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/flower-calendar/demo.html)
