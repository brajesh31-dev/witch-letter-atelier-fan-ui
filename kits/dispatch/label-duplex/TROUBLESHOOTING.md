# Label Duplex — troubleshooting and scope boundaries

## Distinguish expected state from a defect

A missing text field on either face rejects whole assignment, preserving earlier data. HTML-like strings are literal. No actual printer or shipping integration; caller handles physical layout/export separately.

## Reproduce with the public contract

faces requires front and reverse each title≤100/text≤2000; atomic validation. side front/reverse. User side change emits wla-label-side-change previous,side,face; programmatic face update silent.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-label-duplex` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/label-duplex/demo.html)
