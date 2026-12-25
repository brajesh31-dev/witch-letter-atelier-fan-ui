# Reading Timer — troubleshooting and scope boundaries

## Distinguish expected state from a defect

A detached/disabled timer stops accumulating time; expect to explicitly resume after insertion. Don't derive exact clock time from elapsed. Avoid asserting an exact milliseconds value in asynchronous tests; compare before/after and stable paused time.

## Reproduce with the public contract

Readonly `running` and `elapsed` ms; `start()`, `pause()`, `reset()` explicit transition methods emit `wla-reading-timer-change` {action,running,elapsed}. performance.now-based; disconnect or disabled freezes and clears interval silently, reconnect does not auto-start. Reset stops and zeroes.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-reading-timer` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/reading-room/reading-timer/demo.html)
