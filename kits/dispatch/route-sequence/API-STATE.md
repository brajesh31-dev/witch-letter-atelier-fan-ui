# Route Sequence — API and state

## Context and public behavior

Use an ordered stop list for a fictional envelope itinerary or any local sequence where changing rank should be explicit and reversible by another arrow move. No geographic routing or dispatch service is implied.

`stops` cloned array of unique nonempty string ids and display labels; invalid/duplicate IDs throw atomically. `disabled` prevents user moves. Native up/down move emits composed `wla-route-change` containing movedId, previous order, new order and zero-based from/to indices; assigning array silent.

## Exact typed surface

The module registers `wla-route-sequence`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface RouteStop {id:string; label:string}
export interface RouteChange {movedId:string; previous:string[]; order:string[]; from:number;to:number}
export class WlaRouteSequence extends HTMLElement {stops:RouteStop[]; disabled:boolean}
declare global {interface HTMLElementTagNameMap {"wla-route-sequence":WlaRouteSequence} interface HTMLElementEventMap {"wla-route-change":CustomEvent<RouteChange>}}
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture begins desk,gate,post. Desk up disabled; desk down produces gate,desk,post while companion remains desk first. Event from0 to1, focus remains a desk control. Disabled user move produces no event. Replace with x/y and literal markup label; reconnect then x down yields one additional event.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/route-sequence/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
