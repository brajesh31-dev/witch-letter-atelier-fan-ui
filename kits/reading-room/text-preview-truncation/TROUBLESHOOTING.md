# Text Preview Truncation — troubleshooting and scope boundaries

## Distinguish expected state from a defect

Unicode grapheme handling depends on environment fallback, so do not promise identical segmentation in all runtimes. Expanded means bounded text, not remote full document. HTML-like text is rendered literally.

## Reproduce with the public contract

text ≤10000 graphemes via Intl.Segmenter if supported, otherwise code points; limit integer1–10000; expanded boolean; count and visibleText read-only. Ellipsis only when truncated; short text disables toggle. User emits wla-preview-expand-change previous,expanded,count,limit.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-text-preview-truncation` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/reading-room/text-preview-truncation/demo.html)
