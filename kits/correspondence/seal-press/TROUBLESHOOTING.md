# Seal Press — troubleshooting and scope boundaries

## Distinguish expected state from a defect

If a programmatic assignment does not notify your application, call your own state synchronization instead of expecting a user event. A disabled button cannot toggle. Supply literal recipient text, not markup; do not treat the seal as a security mechanism.

## Reproduce with the public contract

`sealed` and `disabled` are boolean properties/presence attributes, `recipient` is display text. User button emits composed bubbling `wla-seal-change` {sealed, previous, recipient}; direct assignments synchronize silently. A detached/reconnected element retains state without duplicate handlers.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-seal-press` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/seal-press/demo.html)
