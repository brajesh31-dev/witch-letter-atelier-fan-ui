# Dispatch Filter — worked local interaction fixture

## Scenario

Review a caller-supplied fictional dispatch record list by one or more status categories while preserving original records.

## Expected fixture behavior

Fixture: ready→p1,p4 and2 vs companion4; held adds one→3; remove ready→1; replace literal <img> held displays text silently; disabled clear ignored; reconnect clear empty filters.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Labeled native checkbox controls provide independent selection; clear button resets filter; list text and counts convey visible results. Disabled blocks changes; per-instance filters independent.
4. Exercise the documented boundary: OR differs from multi-term AND: selecting ready and held broadens view. Empty filter is all, not empty; changing record data may produce no matches. No dispatch workflow mutation or remote status tracking.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/dispatch-filter/demo.html)
