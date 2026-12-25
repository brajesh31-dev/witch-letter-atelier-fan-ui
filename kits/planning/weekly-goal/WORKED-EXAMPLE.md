# Weekly Goal — worked local interaction fixture

## Scenario

Track a local fictional weekly completion goal with illustrated cells and native progress using the same count.

## Expected fixture behavior

Fixture: completed2→3, companion2, remaining4 and3 marked cells; set goal3 clamps/disables increment silently; undo2; literal <img> label; count4 rejects; disabled reset ignored; reconnect reset0.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Native step/reset controls, progress and text provide nonvisual numeric information; completion marks supplementary. Boundaries disable impossible increment/decrement; entire disabled prevents user updates.
4. Exercise the documented boundary: This is not calendar or reminder automation; caller defines week and goal units. Lowering goal may clamp old completed; explicitly preserve history externally if required. Completed > goal rejects; no external task mutation.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/planning/weekly-goal/demo.html)
