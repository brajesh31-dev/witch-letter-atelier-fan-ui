# Delivery Milestones — worked local interaction fixture

## Scenario

Inspect notes attached to fictional delivery milestones independently of caller-supplied progress, allowing readers to expand multiple entries.

## Expected fixture behavior

Fixture: open pack/transit→two expansions, companion none, counts complete1/current1; collapse pack keeps counts; replace literal x pending prunes expansion; assign expanded x silently displays <script> literally; disabled ignored; reconnect collapses.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Native milestone toggle buttons expose individual expanded states and note regions. Text states and counts communicate progress beyond illustration. Multiple notes may be open; disabled blocks toggles without concealing supplied records.
4. Exercise the documented boundary: Expansion is not completion, delivery or status update. Host supplies actual status if appropriate and manages its own persistence; no transport, tracking or message service. Unknown IDs should not be used; literal labels and notes are displayed as text.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/delivery-milestones/demo.html)
