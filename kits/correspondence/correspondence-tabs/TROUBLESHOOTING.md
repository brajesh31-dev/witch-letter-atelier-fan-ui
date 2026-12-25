# Correspondence Tabs — troubleshooting and scope boundaries

## Distinguish expected state from a defect

If a disabled tab is skipped on arrow navigation that is intentional. If item list changes, selected may normalize to first enabled. Don't manually set private tab DOM; use public items/selected and event.

## Reproduce with the public contract

`items` up to50 unique ID/label≤100/text≤10000/per-tab disabled. `selected` available ID|null. ArrowLeft/Right wrap enabled choices, Home/End select edge. Disabled host blocks user; `wla-tab-change` {previous,selected}; setters silent, data replacement chooses valid effective tab.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-correspondence-tabs` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/correspondence-tabs/demo.html)
