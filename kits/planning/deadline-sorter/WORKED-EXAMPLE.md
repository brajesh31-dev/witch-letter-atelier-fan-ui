# Deadline Sorter — worked local interaction fixture

## Scenario

Inspect earliest/latest fictional deadlines in a stable order, retaining tasks with malformed or missing dates for correction.

## Expected fixture behavior

Fixture: asc draft,file,fold,leaf,seal with 2 invalid; desc fold,draft,file,leaf,seal; leap 2028-02-29 valid, literal <script> invalid but visible, disabled blocks order; reconnect asc succeeds.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Labeled native order control and table expose chronological values and invalid entries rather than hiding them. Disabled blocks changes, independent instances hold own direction.
4. Exercise the documented boundary: Do not parse arbitrary locale date/time strings or silently discard invalid records. Date-only comparison is lexical after strict validity; host decides timezone and reminders. Replacement updates silently.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/planning/deadline-sorter/demo.html)
