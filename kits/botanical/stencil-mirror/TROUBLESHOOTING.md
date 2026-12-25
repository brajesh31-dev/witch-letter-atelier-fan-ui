# Stencil Mirror — troubleshooting and scope boundaries

## Distinguish expected state from a defect

Normalize caller coordinates into declared viewport; out-of-bounds rejected. Mirroring is not arbitrary rotation or bitmap editing. Replacing lines respects active axes silently; inspect transformed rather than altering source points.

## Reproduce with the public contract

lines ≤50 arrays each2–200 finite coordinate pairs within 200×100 viewport; axes x/y booleans; transformed read-only maps x→200−x, y→100−y independently. Original points unmodified. User toggle/reset emits wla-stencil-mirror-change previous,axes,transformed.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-stencil-mirror` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/stencil-mirror/demo.html)
