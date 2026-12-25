# Delivery Milestones — troubleshooting and scope boundaries

## Distinguish expected state from a defect

Expansion is not completion, delivery or status update. Host supplies actual status if appropriate and manages its own persistence; no transport, tracking or message service. Unknown IDs should not be used; literal labels and notes are displayed as text.

## Reproduce with the public contract

items ≤100 unique IDs,label,state complete/current/pending,note. expanded IDs array independent from states; counts read-only by state. User toggle emits wla-milestone-toggle previous,expanded,id. Replacement drops stale expanded IDs; explicit expanded assignments silent.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-delivery-milestones` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/delivery-milestones/demo.html)
