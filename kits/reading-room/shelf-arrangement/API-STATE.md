# Shelf Arrangement — API and state

## Context and public behavior

Rearrange fictional book records within capacity-limited shelves, supporting local ordering and transfer without physical collection operations.

layout≤8 unique shelves capacity integer0–100, ≤100 unique books assigned to existing shelves. Invalid or over-capacity data rejects atomically; shelfCounts read-only. Up/down reorder within shelf; transfer to next spare-capacity shelf in caller order, wrapping and appending. User emits wla-shelf-arrangement-change action,id,previous,layout,shelfCounts copied; assignments silent.

## Exact typed surface

The module registers `wla-shelf-arrangement`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface Shelf {id:string;label:string;capacity:number}
export interface ShelfBook {id:string;title:string;shelf:string}
export interface ShelfLayout {shelves:Shelf[];books:ShelfBook[]}
export interface ShelfCount {id:string;used:number;capacity:number}
export declare class WlaShelfArrangement extends HTMLElement { layout:ShelfLayout;readonly shelfCounts:ShelfCount[];disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-shelf-arrangement": WlaShelfArrangement } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture: fern down→paper,fern on garden while companion fern first; transfer fern to archive fills spare capacity and disables paper transfer; focus remains fern; capacity0 with book rejects, old layout survives; disabled transfer ignored; reconnect transfers fern back garden.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Local standalone demo](demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
