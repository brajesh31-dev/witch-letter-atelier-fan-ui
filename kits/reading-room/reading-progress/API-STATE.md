# Reading Progress — API and state

## Context and public behavior

Model local reading completion as actual completed pages divided by total, with distinct visual and numeric representations driven by the same state.

total positive integer clamped1–10000, completed clamped0–total; finite numeric assignments silent. Lowering total clamps completed atomically. Read-only percent exact completed/total×100, visible one decimal. User changes emit wla-reading-progress-change previous,total,completed,percent.

## Exact typed surface

The module registers `wla-reading-progress`. The typed declarations in the reviewed source describe the public data and events:

```ts
export declare class WlaReadingProgress extends HTMLElement { total:number;completed:number;readonly percent:number;disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-reading-progress": WlaReadingProgress } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture: completed60/total120→50%, companion30, progress value60; total40 clamps completed40→100%, previous completed60; assign20→50% silent; disabled reset ignored; reconnect reset0/0%.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Local standalone demo](demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
