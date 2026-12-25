# Reading Progress — troubleshooting and scope boundaries

## Distinguish expected state from a defect

Never infer exact ratio from rounded display; read percent property. Changing total can reduce completed, so host should keep any historical record externally. No actual e-reader state, analytics or persistent reading log. Nonfinite assignments reject.

## Reproduce with the public contract

total positive integer clamped1–10000, completed clamped0–total; finite numeric assignments silent. Lowering total clamps completed atomically. Read-only percent exact completed/total×100, visible one decimal. User changes emit wla-reading-progress-change previous,total,completed,percent.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-reading-progress` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Local standalone demo](demo.html)
