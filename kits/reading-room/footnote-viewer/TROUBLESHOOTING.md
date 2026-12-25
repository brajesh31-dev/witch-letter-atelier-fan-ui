# Footnote Viewer — troubleshooting and scope boundaries

## Distinguish expected state from a defect

If another note is selected, prior content intentionally closes; not a multi-open accordion. Unknown IDs must be validated; no remote source retrieval or protected passages. Programmatic selected updates silent.

## Reproduce with the public contract

`passage` max10000 chars, `notes` max100 unique ID records label≤100/text≤5000. `selected` known id|null; user reference opens/replaces/toggles, Close clears. Disabled; `wla-footnote-change` {previous,selected}; setters silent, literal content.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-footnote-viewer` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/reading-room/footnote-viewer/demo.html)
