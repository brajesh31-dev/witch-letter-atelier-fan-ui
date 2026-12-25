# Stationery Grid — troubleshooting and scope boundaries

## Distinguish expected state from a defect

If selected IDs disappear after new data, check whether those items were removed or disabled. Invalid tone becomes neutral #f5e5c8; label is literal. Select all intentionally excludes disabled values, not necessarily all cards shown.

## Reproduce with the public contract

`items` unique nonempty ids, text labels, six-digit hex tones, optional disabled; replacement validates before state, normalizes colors and filters unavailable selected IDs. `selected` returns fresh ordered array. `disabled` gates user changes. `wla-stationery-change` {previous,selected,action toggle/all/none}; setters silent.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-stationery-grid` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/stationery-grid/demo.html)
