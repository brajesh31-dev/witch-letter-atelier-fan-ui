# Paper Gauge — API and state

## Context and public behavior

Choose an allowable fictional paper-weight band with paired endpoints on a single gram-per-square-meter scale.

range contains integer low/high 1–10000, low<high, minimum/maximum within bounds and noncrossing; span=maximum−minimum. Native ranges clamp toward each other; user adjusts emits wla-paper-gauge-change previous,range,span,endpoint.

## Exact typed surface

The module registers `wla-paper-gauge`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface PaperRange {low:number;high:number;minimum:number;maximum:number}
export declare class WlaPaperGauge extends HTMLElement { range:PaperRange; readonly span:number; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-paper-gauge": WlaPaperGauge } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture: span120→minimum100 span100; min250 clamps200/span0; max260 span60; invalid crossed assignment rejected; set20–80 limits/30–40 silently span10; disabled ignored; reconnect maximum70 span40.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/paper-gauge/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
