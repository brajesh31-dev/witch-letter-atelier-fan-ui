# Label Format — troubleshooting and scope boundaries

## Distinguish expected state from a defect

Changing width/height adjusts aspect, not physical printer output. If selected template vanishes, new set may select first applicable format; empty yields null. Use validated unique IDs, don't infer an actual label size from CSS pixels.

## Reproduce with the public contract

`formats` max100 unique {id,label,width,height}, dimensions5–500 mm; `selected` id|null, readonly `format` template+aspectRatio|null. Empty disables picker/hides preview; uniform scale preserves shape. `disabled`; `wla-label-format-change` {previous,selected,format}; setter silent.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-label-format` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/label-format/demo.html)
