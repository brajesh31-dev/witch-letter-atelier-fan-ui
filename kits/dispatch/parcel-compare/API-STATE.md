# Parcel Compare — API and state

## Context and public behavior

Compare two fictional packages in the same dimensions/weight units and inspect which is larger without a shipping lookup.

parcels is atomic {a,b}; each label, length,width,height positive ≤1000 cm, grams 0–1,000,000. comparison exposes volumes, volume/weight/length/width/height deltas B minus A. Swap exchanges records and emits wla-parcel-compare-change previous,parcels,comparison.

## Exact typed surface

The module registers `wla-parcel-compare`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface ComparedParcel {label:string;length:number;width:number;height:number;grams:number}
export interface ParcelComparison {aVolume:number;bVolume:number;volumeDelta:number;weightDelta:number;lengthDelta:number;widthDelta:number;heightDelta:number}
export declare class WlaParcelCompare extends HTMLElement { parcels:{a:ComparedParcel;b:ComparedParcel}; readonly comparison:ParcelComparison; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-parcel-compare": WlaParcelCompare } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture: 1000 vs4500 cm³ yields +3500; swap gives −3500 and −330 g, companion unchanged; replace 24 vs8→−16 silently with literal label; zero dimension rejected; reconnect swap→+16.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/parcel-compare/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
