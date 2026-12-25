# Reading Bookmark — troubleshooting and scope boundaries

## Distinguish expected state from a defect

An absent bookmark makes return unavailable by design. If page assignment exceeds total, expect clamping; set total first. Applications requiring durable reading records must own persistence externally and restore validated state.

## Reproduce with the public contract

`pages` integer 1–100000 default240; `page` clamped to total; `bookmark` clamped page or null. `disabled` gates editing/save/return/clear. User emits composed `wla-bookmark-change` {action,previous,page,bookmark,pages}; setters silent; no persistence.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-reading-bookmark` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/reading-room/reading-bookmark/demo.html)
