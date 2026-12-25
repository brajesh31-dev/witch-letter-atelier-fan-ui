# Compartment Selector — API and state

## Context and public behavior

Select a fictional parcel locker for a caller-specified unit requirement; only available adequate compartments may be chosen.

items up to 100 unique Compartment records (id,label,capacity,available); required and capacity integer 1–1000; selected ID or null. Changed items/required clear ineligible selection silently. User select/clear emits wla-compartment-change previous,selected,required,compartment.

## Exact typed surface

The module registers `wla-compartment-selector`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface Compartment {id:string;label:string;capacity:number;available:boolean}
export declare class WlaCompartmentSelector extends HTMLElement { items:Compartment[]; required:number; selected:string|null; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-compartment-selector": WlaCompartmentSelector } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture: a1/a2 unavailable/inadequate; b1 capacity3 selected while companion null; required=4 clears silently, b2 selectable; replace data with literal <img> label; disable blocks x, reconnect enables it, clear null.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/compartment-selector/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
