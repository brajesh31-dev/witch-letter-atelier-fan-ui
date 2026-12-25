# Chapter Outline — troubleshooting and scope boundaries

## Distinguish expected state from a defect

Opening a branch alone does not automatically select it. IDs must be unique across nested tree; avoid excessive nesting or cycles. After replacing tree, selection may clear; use new ID. No navigation/site tracking implied.

## Reproduce with the public contract

`chapters` up to200 unique ID nodes, nesting max8; selected id|null, readonly expanded IDs. Unknown selected ID rejected; replacement clears invalid selection. `disabled`; user selection `wla-chapter-change` {previous,selected}; native expansion uses details and silent property updates.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-chapter-outline` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/reading-room/chapter-outline/demo.html)
