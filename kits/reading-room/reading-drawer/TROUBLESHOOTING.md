# Reading Drawer — troubleshooting and scope boundaries

## Distinguish expected state from a defect

Detached or disabled show returns false; mount and enable first. `show`/`close` methods silent; if callers need user events they must integrate own state transition. Avoid displaying protected or real private notes.

## Reproduce with the public contract

`notes` max100 unique ID/title/text records, readonly selected id|null/open. `show(id)` only known connected enabled note, returns success; `close()` silent. User open/close/Escape emits `wla-drawer-change` {action,id,open}; `disabled` gates activation. Data literal.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-reading-drawer` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/reading-room/reading-drawer/demo.html)
