# Parcel Dimensions — API and state

## Context and public behavior

Use in a local fictional geometry exercise or parcel design sketch to edit three dimensions and inspect actual volume when switching units. No shipping quote or real parcel operations.

`dimensions` complete triple, valid0.01–1000 cm equivalent; internal cm representation preserves physical size; `unit` cm/in and readonly `volume` current unit³. Apply validates triple; `disabled`; native `wla-dimensions-change` {reason,unit,dimensions,volume}; setter silent.

## Exact typed surface

The module registers `wla-parcel-dimensions`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface Dimensions {length:number;width:number;height:number}
export declare class WlaParcelDimensions extends HTMLElement { unit:"cm"|"in"; dimensions:Dimensions; readonly volume:number; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-parcel-dimensions": WlaParcelDimensions } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture default1000 cm³; edit length30 and Apply→1500, companion1000. Change unit in→volume×2.54³≈1500, event reason unit. Negative triple throws; disabled selector ignored; reconnect change cm restores≈1500 and one event.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/parcel-dimensions/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
