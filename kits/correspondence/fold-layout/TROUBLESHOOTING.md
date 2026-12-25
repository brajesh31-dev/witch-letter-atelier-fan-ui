# Fold Layout — troubleshooting and scope boundaries

## Distinguish expected state from a defect

If pattern change unfolds sheet, that's defined behavior preventing stale fold state. Do not use animation dimensions as precise folding instructions. Invalid pattern resets half; preserve caller configuration outside if needed.

## Reproduce with the public contract

`pattern` half/tri/accordion yields 2/3/4 panels; invalid fallback half. `folded` boolean reflected, `panelCount` readonly. User pattern resets to flat; fold toggles. `disabled`; composed `wla-fold-change` {previous,action,pattern,folded,panelCount}; setters silent.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-fold-layout` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/fold-layout/demo.html)
