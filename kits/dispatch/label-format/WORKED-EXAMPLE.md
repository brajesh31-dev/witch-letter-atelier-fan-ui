# Label Format — worked local interaction fixture

## Scenario

Choose an original local label template and inspect proportionally scaled width/height. This is a mock print label preview rather than printing, shipment creation or physical sizing guarantee.

## Expected fixture behavior

Fixture initial ratio1.5; select square→1 while companion1.5; tall→70/105 with height105. Assign literal x width80,height40→ratio2 silently. Empty→null, disabled picker. Reconnect choose y40×80→.5 and third event.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Native labeled select, text dimensions/aspect with visible proportional preview; empty mode hides illustration and disables selector. Literal template labels; title/panel/status parts; preserve text when styling.
4. Exercise the documented boundary: Changing width/height adjusts aspect, not physical printer output. If selected template vanishes, new set may select first applicable format; empty yields null. Use validated unique IDs, don't infer an actual label size from CSS pixels.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/label-format/demo.html)
