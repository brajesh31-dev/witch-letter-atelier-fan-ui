# Stamp Composer — troubleshooting and scope boundaries

## Distinguish expected state from a defect

A punctuation-only or oversized monogram will be filtered/truncated; don't use for legal signatures. Read value after normalization, handle row validation upstream. No service or image upload; literal text only.

## Reproduce with the public contract

value accepts partial StampValue: monogram uppercases/filters ASCII letters and digits to six; shape is round/diamond/oval. Invalid shape rejects the patch atomically. User input, selection and reset emit wla-stamp-change with previous, value, field; assignments silent.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-stamp-composer` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/stamp-composer/demo.html)
