# Catalog Breadcrumbs — troubleshooting and scope boundaries

## Distinguish expected state from a defect

Invalid path such as skipping intermediate ancestors rejects; construct full root-to-folder sequence. Replacing tree intentionally resets to new root. No URL routing, network folder access or real archive storage.

## Reproduce with the public contract

`tree` max300 unique-ID nodes/depth12. `path` starts root and traverses real child links; replacement resets to root. readonly cloned `current`. Child/ancestor user actions emit `wla-catalog-path-change` {previous,path,current}; disabled prevents navigation, assignments silent.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-catalog-breadcrumbs` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/catalog-breadcrumbs/demo.html)
