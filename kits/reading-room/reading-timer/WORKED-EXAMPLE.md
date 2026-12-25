# Reading Timer — worked local interaction fixture

## Scenario

A local monotonic timer for a reading or editor preview, with explicit pause/resume/reset. Treat elapsed time as temporary component state, not a wall-clock appointment or persisted record.

## Expected fixture behavior

Fixture start first, wait150ms →running elapsed>0, companion0. Pause and wait80ms→unchanged; resume increases. Detach then wait→frozen. Reconnect and toggle gives one handler event; disabling pauses silently; reset→elapsed0 and running false.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Native toggle and reset buttons support normal keyboard activation. Clock hand decorative; elapsed output does not announce every tick, separate status reports state. Title/panel/clock/elapsed parts and reduced movement preserve functionality.
4. Exercise the documented boundary: A detached/disabled timer stops accumulating time; expect to explicitly resume after insertion. Don't derive exact clock time from elapsed. Avoid asserting an exact milliseconds value in asynchronous tests; compare before/after and stable paused time.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/reading-room/reading-timer/demo.html)
