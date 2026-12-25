# Leaf Count Stepper — troubleshooting and scope boundaries

## Distinguish expected state from a defect

Maximum is intentionally bounded to24, not an unlimited collection counter. Lowering maximum clamps count, so save old preference externally if needed. No inventory or botanical measurement; caller uses normalized count rather than inferring from artwork.

## Reproduce with the public contract

maximum finite rounded/clamped1–24; count rounded/clamped0–maximum. Changing maximum clamps count silently; SVG draws precisely count leaf paths, spacing adjusted to fit viewbox. User increment/decrement emits wla-leaf-count-change previous,count,maximum; programmatic changes silent.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-leaf-count-stepper` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Local standalone demo](demo.html)
