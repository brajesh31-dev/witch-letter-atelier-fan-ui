# Letter Pagination — troubleshooting and scope boundaries

## Distinguish expected state from a defect

When there are no pages, expect page0 and disabled jump; don't treat index0 as first content. Setting invalid page differs from replacing pages which clamps. Host handles persistence and book source externally.

## Reproduce with the public contract

`pages` array up to500 strings of10,000 chars; `page` is 1-based except empty array→0, replacement clamps current; invalid assignment throws RangeError. `disabled`; user navigation `wla-page-change` {page,previous,count}; all property assignments silent.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-letter-pagination` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/letter-pagination/demo.html)
