# Letter Composer — troubleshooting and scope boundaries

## Distinguish expected state from a defect

If a combining grapheme behaves differently on an older engine, document fallback rather than treating code point count as identical to grapheme count. A reduced limit can truncate content; keep any original draft externally if required. Literal text is never rendered as HTML.

## Reproduce with the public contract

`value` string; `limit` integer 1–10000 default280; disabled prevents editing/clearing. Uses Intl.Segmenter for grapheme truncation with code-point fallback. User input or clear emits `wla-draft-change` {value,previous,reason,count}; direct property changes silent. No storage.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-letter-composer` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/letter-composer/demo.html)
