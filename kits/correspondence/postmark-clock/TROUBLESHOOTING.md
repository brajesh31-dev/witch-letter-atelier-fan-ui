# Postmark Clock — troubleshooting and scope boundaries

## Distinguish expected state from a defect

2027-02-29 invalid while2000/2028 leap dates valid. Do not add timezone conversion or persist stamps as actual postal activity. A no-change apply should not signal a transition.

## Reproduce with the public contract

`value` {date,time} valid Gregorian 1900–2099 with leap-year handling and exact local HH:MM24h. Atomic invalid config rejected. Apply emits `wla-postmark-change` {previous,value} only when changed; programmatic setter silent. Disabled blocks user submit.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-postmark-clock` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/postmark-clock/demo.html)
