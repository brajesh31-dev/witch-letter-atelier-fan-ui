# Signature Field — troubleshooting and scope boundaries

## Distinguish expected state from a defect

Reject NaN/out-of-range points and too many strokes; normalized coordinates are not CSS pixel values. Pointer interaction may rely on gesture, use motif buttons instead if needed. No handwriting recognition/identity verification.

## Reproduce with the public contract

`strokes` up to40 arrays, each2–1000 points within normalized200×100 viewport; invalid coordinate rejected. Native pointer drawing and wave/leaf presets, Undo last/Clear all; `disabled`; user `wla-flourish-change` {action,previous,strokes}; assignments silent.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-signature-field` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/signature-field/demo.html)
