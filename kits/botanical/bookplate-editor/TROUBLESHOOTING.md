# Bookplate Editor — troubleshooting and scope boundaries

## Distinguish expected state from a defect

Invalid border rejects entire partial patch, not only border field. Treat limits as safe preview bounds; avoid real name/book ownership. Programmatically update subtitle silently and read returned normalized value.

## Reproduce with the public contract

`value` partial {title≤80,subtitle≤120,border botanical/stamped/plain}; atomic update rejects invalid border. `disabled`; native `wla-bookplate-change` {previous,value,field} for editing/reset; setters silent. Reset defaults; preview text literal.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-bookplate-editor` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/bookplate-editor/demo.html)
