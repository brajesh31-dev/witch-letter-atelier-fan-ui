# Contact Picker — troubleshooting and scope boundaries

## Distinguish expected state from a defect

A missing selected item in filtered matches does not necessarily mean deselection; inspect selected/contact explicitly. No address book, remote lookup, message sending, or identity verification. Rendered strings are literal.

## Reproduce with the public contract

contacts ≤500 unique IDs/name/role; query NFKC case-insensitive literal name or role match; selected ID/null; contact and matchedContacts read-only. Selection persists when hidden by filter; clear resets selection/focus. User choose/clear emits wla-contact-change previous,selected,contact.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-contact-picker` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/contact-picker/demo.html)
