# Batch Selector — API and state

## Context and public behavior

Select a bounded fictional dispatch batch from eligible parcels and calculate exact selected weight without dispatching or charging anything.

parcels≤100 unique ID,label, grams integer0–1000000,available. limit rounded/clamped0–100; selected unique available IDs only within limit; Select eligible fills caller order; manual checkboxes select other eligible choices. Lower limit drops later source-order selections silently. totalGrams exact sum; user emits wla-batch-selector-change action,previous,selected,totalGrams,limit.

## Exact typed surface

The module registers `wla-batch-selector`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface BatchParcel {id:string;label:string;grams:number;available:boolean}
export declare class WlaBatchSelector extends HTMLElement { parcels:BatchParcel[];limit:number;selected:string[];readonly totalGrams:number;disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-batch-selector": WlaBatchSelector } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture: bulk selects garden,archive→120g while paper and hold disabled, companion empty; uncheck garden/check paper→archive,paper 230g; limit1 trims archive80g silently; selecting hold rejects; disabled clear ignored; reconnect clear0g fourth event.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Local standalone demo](demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
