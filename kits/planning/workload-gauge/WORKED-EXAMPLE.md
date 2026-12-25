# Workload Gauge — worked local interaction fixture

## Scenario

Model a local workroom capacity and assigned work, including explicit overload instead of visually capped fake success.

## Expected fixture behavior

Fixture: capacity8 assigned5→62.5%,remaining3; Apply 10→125%,overflow2,companion0; capacity10→100%; zero capacity rejected; set 5/0 silently; disabled submit ignored; reconnect assign3→60%.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Labeled native numeric form and submit, textual load/remaining/overflow accompany visual meter. Disabled prevents submit; content can still be read, reduced motion respected.
4. Exercise the documented boundary: Reject capacity zero/nonintegers; overflow is separate from remaining, percent may exceed100. No task updates or capacity reservations; caller reconciles external workload if needed.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/planning/workload-gauge/demo.html)
