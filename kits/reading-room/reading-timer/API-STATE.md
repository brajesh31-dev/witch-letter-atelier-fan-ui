# Reading Timer — API and state

## Context and public behavior

A local monotonic timer for a reading or editor preview, with explicit pause/resume/reset. Treat elapsed time as temporary component state, not a wall-clock appointment or persisted record.

Readonly `running` and `elapsed` ms; `start()`, `pause()`, `reset()` explicit transition methods emit `wla-reading-timer-change` {action,running,elapsed}. performance.now-based; disconnect or disabled freezes and clears interval silently, reconnect does not auto-start. Reset stops and zeroes.

## Exact typed surface

The module registers `wla-reading-timer`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface TimerChange {action:"start"|"pause"|"reset";running:boolean;elapsed:number}
export class WlaReadingTimer extends HTMLElement {readonly elapsed:number;readonly running:boolean;disabled:boolean;start():void;pause():void;reset():void}
declare global {interface HTMLElementTagNameMap {"wla-reading-timer":WlaReadingTimer} interface HTMLElementEventMap {"wla-reading-timer-change":CustomEvent<TimerChange>}}
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture start first, wait150ms →running elapsed>0, companion0. Pause and wait80ms→unchanged; resume increases. Detach then wait→frozen. Reconnect and toggle gives one handler event; disabling pauses silently; reset→elapsed0 and running false.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/reading-room/reading-timer/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
