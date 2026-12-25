# Ribbon Toggle — troubleshooting and scope boundaries

## Distinguish expected state from a defect

Boolean attributes are presence-based: remove bound rather than set bound='false' to turn off. The visual bundle is not an external document action. Use property/attribute and event contract, not animation class as host state. No remote services.

## Reproduce with the public contract

bound and disabled boolean attributes reflect properties; label ≤100 literal characters. Native switch toggles bound, updates aria-checked and ribbon geometry, emits wla-ribbon-change with previous,bound. Programmatic attribute/property assignment silent.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-ribbon-toggle` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/ribbon-toggle/demo.html)
