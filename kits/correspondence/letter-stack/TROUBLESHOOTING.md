# Letter Stack — troubleshooting and scope boundaries

## Distinguish expected state from a defect

Do not assign duplicate, missing or unknown IDs; incomplete permutations reject. Replacement items resets order from supplied records silently. No file upload or cross-instance drag import; caller persists order if needed.

## Reproduce with the public contract

items≤100 unique IDs/title/note; order complete permutation. Internal drag onto another draft moves to target former index; step buttons move one position. User emits wla-letter-stack-change previous,order,id,from/to zero-based,source. External drop data ignored.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-letter-stack` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/letter-stack/demo.html)
