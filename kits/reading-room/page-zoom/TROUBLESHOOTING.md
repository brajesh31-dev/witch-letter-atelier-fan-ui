# Page Zoom — troubleshooting and scope boundaries

## Distinguish expected state from a defect

A value140 rejects because not on valid25-step grid; use125/150. At200 plus button disabled. This is internal preview zoom not browser zoom/accessibility substitute. Literal content never HTML.

## Reproduce with the public contract

`zoom`50–200% in25-point increments, `text` capped10000 literal chars; native slider and ±25 buttons change preview, Reset100. `disabled`; `wla-zoom-change` {previous,zoom}; setters silent, invalid step rejects.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-page-zoom` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/reading-room/page-zoom/demo.html)
