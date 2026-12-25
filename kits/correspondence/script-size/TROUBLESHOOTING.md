# Script Size — troubleshooting and scope boundaries

## Distinguish expected state from a defect

This controls only component preview text, not document-wide zoom or typography system. Out-of-range size rejects rather than clamps; valid configuration required atomically. Markup-like text is literal.

## Reproduce with the public contract

configuration integer min/max/size/initial12–72 px, min≤size/initial≤max; size property, text≤10000 chars. Native range and +/- adjust size by one, reset initial; user emits wla-script-size-change previous,size,configuration. Assignment silent.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-script-size` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/script-size/demo.html)
