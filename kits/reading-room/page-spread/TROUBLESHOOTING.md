# Page Spread — troubleshooting and scope boundaries

## Distinguish expected state from a defect

Page strings are literal not HTML or document parsing. Double mode may show one final page, not missing data. Host supplies pagination; replacing pages does not fetch external documents.

## Reproduce with the public contract

pages ≤500 strings each≤10000 characters; page 1-based or0 empty; layout single/double, visiblePages read-only. Replacement clamps page; changing layout retains anchor; next/previous steps1 or2, odd final shows one. User emits wla-spread-change previous,page,layout,visiblePages.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-page-spread` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/reading-room/page-spread/demo.html)
