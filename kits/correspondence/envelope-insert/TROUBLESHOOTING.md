# Envelope Insert — troubleshooting and scope boundaries

## Distinguish expected state from a defect

If a free-looking item cannot be added, compare its units to remaining; selected list cannot overfill. Changing items resets selection intentionally, and lowering capacity below current use rejects. Keep actual physical fit assessment outside this model.

## Reproduce with the public contract

`items` up to100 unique ID/label/integer units1–1000; `capacity`1–1000 cannot reduce below used. `selected` array atomic validated against capacity; replacement clears selection. readonly `used/remaining`; disabled. User `wla-insert-change` {previous,selected,used,remaining,id,action}; setters silent.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-envelope-insert` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/envelope-insert/demo.html)
