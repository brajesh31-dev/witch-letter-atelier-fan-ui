# Overlap Checker — troubleshooting and scope boundaries

## Distinguish expected state from a defect

Invalid reversed endpoints do not overwrite committed interval; correct draft before Apply. No overnight wrap or timezone policy; convert to same-day minute bounds in host. Touching endpoints are not positive overlap.

## Reproduce with the public contract

`intervals` {aStart,aEnd,bStart,bEnd} integer minute boundaries0–1440, start<end. Readonly `overlap` {start,end,minutes,gap,touching}; half-open intervals mean adjacent endpoints touch without overlap. Disabled; user `wla-overlap-change` {previous,intervals,overlap}; assignment silent.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-overlap-checker` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/planning/overlap-checker/demo.html)
