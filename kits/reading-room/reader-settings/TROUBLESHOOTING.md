# Reader Settings — troubleshooting and scope boundaries

## Distinguish expected state from a defect

If a requested value is rounded/clamped, read normalized settings rather than original raw input. Invalid face falls back serif; partial changes should be checked against actual returned full config. No persistence or global style changes.

## Reproduce with the public contract

`settings` accepts partial config and returns normalized full object: fontSize integer12–28px, lineHeight120–200% step10, spacing0–3px step.25, face serif/sans/mono. Defaults fallback; reset, disabled. `wla-reader-settings-change` {field,previous,settings}; assignments silent.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-reader-settings` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/reading-room/reader-settings/demo.html)
