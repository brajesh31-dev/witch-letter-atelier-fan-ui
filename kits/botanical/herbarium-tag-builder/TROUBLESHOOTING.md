# Herbarium Tag Builder — troubleshooting and scope boundaries

## Distinguish expected state from a defect

If an apparently different tag is rejected, compare normalized case/Unicode form and whitespace. Programmatic arrays over20 are normalized rather than creating extra visible tags. No external persistence or lookup.

## Reproduce with the public contract

`tags` returns fresh normalized string array; whitespace trimmed, empty/duplicates under NFKC and case folding removed, max20 tags and label capped40 code units. User add rejects duplicate/overflow; remove exact tag. `disabled`; `wla-tag-change` {action,tag,previous,tags}; setter silent.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-herbarium-tag-builder` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/herbarium-tag-builder/demo.html)
