# Reading Mode — troubleshooting and scope boundaries

## Distinguish expected state from a defect

Requested system mode differs from resolved light/night and may change with environment. Explicit mode assignment is silent, while actual system preference change is a distinct action. No remote styling or global theme mutation; literal text safe-rendered.

## Reproduce with the public contract

mode light/sepia/night/system; invalid attributes fallback light, invalid properties throw; read-only resolvedMode and contrast. System uses matchMedia prefers-color-scheme and updates sample on preference change. text≤1500 literal. User/system emits wla-reading-mode-change action,previous,previousResolved,mode,resolvedMode,actual contrast; explicit property assignment silent.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-reading-mode` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Local standalone demo](demo.html)
