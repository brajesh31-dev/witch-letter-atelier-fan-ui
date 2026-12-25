# Reading Ruler — troubleshooting and scope boundaries

## Distinguish expected state from a defect

Position indexing starts at1, not zero. If a replacement list is shorter, current position can clamp; don't assume unchanged location across content changes. The control marks a line, not measuring real reading speed.

## Reproduce with the public contract

`lines` cloned1–100 strings each capped500 code units; `position` one-based rounded/clamped. Replacing lines clamps position. `disabled`; native `wla-reading-position-change` {previous,position,action slider/previous/next,line}; setters silent.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-reading-ruler` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/reading-room/reading-ruler/demo.html)
