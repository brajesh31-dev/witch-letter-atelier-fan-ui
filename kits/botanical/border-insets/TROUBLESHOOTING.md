# Border Insets — troubleshooting and scope boundaries

## Distinguish expected state from a defect

Do not calculate area by subtracting sum of all margins; horizontal and vertical residuals multiply. Invalid>35 rejects entire partial update. Defaults10 each give64%, not60%. No physical print compensation implied.

## Reproduce with the public contract

`insets` partial top/right/bottom/left integer0–35 each; invalid edge rejects whole assignment. readonly `visibleArea`=(100−left−right)×(100−top−bottom)/100. `disabled`, user `wla-insets-change` {previous,insets,side,visibleArea}; reset action; setters silent.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-border-insets` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/border-insets/demo.html)
