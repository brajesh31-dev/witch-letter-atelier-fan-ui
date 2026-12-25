# Deadline Sorter — troubleshooting and scope boundaries

## Distinguish expected state from a defect

Do not parse arbitrary locale date/time strings or silently discard invalid records. Date-only comparison is lexical after strict validity; host decides timezone and reminders. Replacement updates silently.

## Reproduce with the public contract

items ≤500 unique ID,label,nullable date; valid Gregorian YYYY-MM-DD 1900–2099; direction asc/desc; sorted includes valid flag. Invalid/missing always last in input order; equal valid ties stable. User sort emits wla-deadline-sort-change previous,direction,sorted IDs.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-deadline-sorter` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/planning/deadline-sorter/demo.html)
