# Sortable Dispatch Table — API and state

## Context and public behavior

Inspect fictional dispatch records in an actual semantic table with stable sorting by destination, calendar date or numeric parcel count.

rows≤200 unique IDs, literal destination, valid ISO calendar date, integer parcels0–9999; sort {key:destination/date/parcels,direction:ascending/descending}; orderedRows read-only copies stable ties. User header action emits wla-dispatch-sort previous,current sort descriptors,orderedIds; assignments silent.

## Exact typed surface

The module registers `wla-sortable-dispatch-table`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface DispatchRow { id:string;destination:string;date:string;parcels:number; }
export interface DispatchSort { key:'destination'|'date'|'parcels';direction:'ascending'|'descending'; }
export declare class WlaSortableDispatchTable extends HTMLElement { rows:DispatchRow[];sort:DispatchSort;readonly orderedRows:DispatchRow[];disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-sortable-dispatch-table": WlaSortableDispatchTable } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture: select parcels→b,a,c ascending with aria-sort and companion date; click again→a,c,b descending stable; literal <img> row silent; Feb30 rejected retaining x; disabled date ignored; reconnect date selects.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/sortable-dispatch-table/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
