# Pickup Queue — troubleshooting and scope boundaries

## Distinguish expected state from a defect

If Undo unavailable immediately after setting items, replacement intentionally resets history. This is FIFO with LIFO undo, not arbitrary reorder or deletion. Keep separate external queue ownership if persistence needed.

## Reproduce with the public contract

`items` cloned max100 unique IDs, labels; replacing resets both waiting and dispatch history. `waiting/completed` readonly cloned arrays. Advance shifts first waiting to completed; undo pops latest completed to front of waiting. `disabled`; composed `wla-pickup-change` {action,item,waiting,completed}; setters silent.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-pickup-queue` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/pickup-queue/demo.html)
