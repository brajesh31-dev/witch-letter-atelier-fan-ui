# Weight Bands — API and state

## Context and public behavior

Classify a supplied integer weight in fictional parcel bands, showing inclusive thresholds and an explicit overflow rather than guessing a shipping cost. Use in local data classification demonstrations.

`bands`1–50 unique IDs, labels, strictly ascending nonnegative integer max; `weight` integer grams0–1000000; readonly `band` first max≥weight or null. `disabled`; user `wla-weight-change` {previous,weight,band}; invalid field input preserves commit, setters silent.

## Exact typed surface

The module registers `wla-weight-bands`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface WeightBand {id:string;label:string;max:number}
export declare class WlaWeightBands extends HTMLElement { bands:WeightBand[]; weight:number; readonly band:WeightBand|null; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-weight-bands": WlaWeightBands } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture default250 leaf, edit251→letter while companion leaf; 5001→null overflow. Edit−1 preserves5001 and aria-invalid=true. Replace bands with literal x max10000→x silently. Disabled100 blocked; reconnect100 produces third event.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/weight-bands/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
