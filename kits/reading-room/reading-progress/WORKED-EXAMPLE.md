# Reading Progress — worked local interaction fixture

## Scenario

Model local reading completion as actual completed pages divided by total, with distinct visual and numeric representations driven by the same state.

## Expected fixture behavior

Fixture: completed60/total120→50%, companion30, progress value60; total40 clamps completed40→100%, previous completed60; assign20→50% silent; disabled reset ignored; reconnect reset0/0%.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Labeled native numeric input and progress element expose values, reset button keyboard/touch-operable. Visible percent is supplementary; actual native progress value/max correspond to completed/total. Disabled blocks user change; independent instance state.
4. Exercise the documented boundary: Never infer exact ratio from rounded display; read percent property. Changing total can reduce completed, so host should keep any historical record externally. No actual e-reader state, analytics or persistent reading log. Nonfinite assignments reject.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Local standalone demo](demo.html)
