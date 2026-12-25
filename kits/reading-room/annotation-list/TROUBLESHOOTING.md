# Annotation List — troubleshooting and scope boundaries

## Distinguish expected state from a defect

If an edit is unexpectedly added, inspect whether the editor is in edit mode and original ID exists. Caller data is finite and validated; don't rely on array mutation or imply remote storage. Invalid/empty notes require correction.

## Reproduce with the public contract

`notes` accepts cloned unique ids and nonempty trimmed text up to40 rows, each max500 code units. Add creates unused ID; edit retains existing ID; remove exact ID. `disabled`; `wla-annotation-change` {action,id,previous,notes} for user operations; assignments silent.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-annotation-list` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/reading-room/annotation-list/demo.html)
