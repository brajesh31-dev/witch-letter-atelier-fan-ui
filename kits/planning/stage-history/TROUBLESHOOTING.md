# Stage History — troubleshooting and scope boundaries

## Distinguish expected state from a defect

If redo becomes unavailable after Apply, the future branch was intentionally dropped. Replacing stage definitions resets history rather than translating old strings. No remote state transitions or external workboard actions.

## Reproduce with the public contract

`stages` array1–20 unique nonempty names, replacement resets to first/index0 and silent. readonly fresh `history`, zero-based `index`, `current`; max100 entries, bounded undo/redo. User `wla-stage-history-change` {action,previous,current,index,history}; disabled gates.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-stage-history` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/planning/stage-history/demo.html)
