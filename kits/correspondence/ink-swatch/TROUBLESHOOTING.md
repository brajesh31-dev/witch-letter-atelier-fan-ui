# Ink Swatch — troubleshooting and scope boundaries

## Distinguish expected state from a defect

Reject unsupported CSS expressions or malformed hex. Contrast calculation is for the supplied colors, not a comprehensive WCAG audit of a page, image or font. Do not assume all swatches pass; inspect result.

## Reproduce with the public contract

swatches ≤100 unique IDs with six-digit hex; paper six-digit hex; selected ID/null, text preview; result exposes ink/paper, sRGB WCAG ratio and normalTextPass (≥4.5). User selection emits wla-ink-change previous,selected,result; paper assignment silent.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-ink-swatch` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/ink-swatch/demo.html)
