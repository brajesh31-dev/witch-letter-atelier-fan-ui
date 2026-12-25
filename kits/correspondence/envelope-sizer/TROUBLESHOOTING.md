# Envelope Sizer — troubleshooting and scope boundaries

## Distinguish expected state from a defect

If apparently fitting dimensions fail, clearance is counted on both sides of each axis. Orientation may rotate automatically to fit. Values outside1–500 clamp; there is no folding/thickness allowance or physical production advice.

## Reproduce with the public contract

`width/height` rounded integer mm1–500, `clearance` integer0–50 per edge; `size` c6/dl/c5/c4. Readonly `fit` {fits,orientation straight/rotated/none,envelopeWidth,envelopeHeight}. `disabled`; native `wla-envelope-fit-change` current config+fit+previous; assignment silent.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-envelope-sizer` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/envelope-sizer/demo.html)
