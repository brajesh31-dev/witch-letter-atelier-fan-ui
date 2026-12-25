# Reply Thread — troubleshooting and scope boundaries

## Distinguish expected state from a defect

Do not use real sending or mailbox synchronization; large trees must fit limits. A visible branch may not include descendants even if descendant expansion is retained, because ancestor visibility governs rendering.

## Reproduce with the public contract

messages ≤150 unique IDs, depth≤8, bounded sender/text; expanded branch IDs; visibleIds read-only. Child expansion persists when ancestor closes. User toggles emit wla-reply-toggle previous,expanded,id,visibleIds; replacement prunes old branch IDs silently.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-reply-thread` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/reply-thread/demo.html)
