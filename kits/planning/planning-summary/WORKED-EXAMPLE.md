# Planning Summary — worked local interaction fixture

## Scenario

Show a read-only overview of tasks and inspect a subset by status without changing planning records.

## Expected fixture behavior

Fixture: 4 total, 2 done; filter done shows file,leaf while companion shows4; todo shows draft; replace with literal <img> todo gives one; empty gives zero; disabled cannot select all; reconnect can.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Native filter buttons, textual counts and task list accompany proportional graphic. Empty data remains valid. Disabled freezes user filters but not programmatic assignment.
4. Exercise the documented boundary: Choosing Done does not complete tasks. Treat visible as a view, counts as complete-data totals; host owns persistence and task mutation. Replacement recomputes silently.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/planning/planning-summary/demo.html)
