# Book Spine Picker — troubleshooting and scope boundaries

## Distinguish expected state from a defect

Do not infer selected book from cover color or spine order; stable ID is authoritative. Invalid cover format rejects; chosen black/white text is not full-site accessibility certification. No actual library checkout or remote catalogue.

## Reproduce with the public contract

books ≤100 unique IDs/title/detail/six-digit hex cover/available. selected available ID or null; book read-only. Replacement clears stale or unavailable selection; black/white contrast ink computed from sRGB luminance. User choose/clear emits wla-book-spine-change previous,selected,book; assignments silent.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-book-spine-picker` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/reading-room/book-spine-picker/demo.html)
