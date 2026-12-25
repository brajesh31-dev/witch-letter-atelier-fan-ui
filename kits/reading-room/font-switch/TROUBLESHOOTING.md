# Font Switch — troubleshooting and scope boundaries

## Distinguish expected state from a defect

Installed font chosen from local stack depends on platform, so no custom font guarantee or font synchronization. Unknown markup attribute falls back but invalid property throws, distinct behaviors. Sample-only, not whole-site theme mutation; literal text safe-rendered.

## Reproduce with the public contract

styleChoice serif/sans/mono/slab; invalid property rejects, unknown attribute falls back serif; text≤1500 literal chars. Native radios mutually exclusive per shadow root; actual style affects sample only. User emits wla-font-switch-change previous,styleChoice; assignments silent.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-font-switch` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Local standalone demo](demo.html)
