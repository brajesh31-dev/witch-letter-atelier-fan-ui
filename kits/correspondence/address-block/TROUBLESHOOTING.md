# Address Block — troubleshooting and scope boundaries

## Distinguish expected state from a defect

An optional postal string does not make address valid without required fields; no jurisdiction validation. Partial assignments preserve other settings as actual state; read `missing` for clear next action. Never supply personal data.

## Reproduce with the public contract

`address` partial object recipient/street/city/postal/region; returns complete fresh object. Required recipient,street,city nonblank; readonly `missing` and `valid`; postal/region optional and not jurisdiction-validated, lines normalized/capped. `disabled`; user `wla-address-change` {previous,address,field,valid,missing}; setter silent.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-address-block` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/address-block/demo.html)
