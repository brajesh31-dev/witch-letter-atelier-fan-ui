# Parcel Counter — API and state

## Context and public behavior

Maintain a fictional dispatch quantity on a caller-defined integer grid; show a bounded illustrated stack without hiding true count.

configuration integer min/max0–10000,step1–10000,count between bounds on min-relative step. count assigns atomically; native set/add/remove/reset(min) user actions emit wla-parcel-count-change previous,count,configuration,action. Box visual capped24; actual numeric count retained.

## Exact typed surface

The module registers `wla-parcel-counter`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface ParcelCountConfiguration {min:number;max:number;step:number;count:number}
export declare class WlaParcelCounter extends HTMLElement { configuration:ParcelCountConfiguration; count:number; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-parcel-counter": WlaParcelCounter } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture: add3→4, companion3; form30 renders24 boxes +6; configuration2–10/step2/count8 silent; add10 disables increment; count9 rejects; disabled reset ignored; reconnect reset→2.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/parcel-counter/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
