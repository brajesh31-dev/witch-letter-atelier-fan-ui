# Route Map — API and state

## Context and public behavior

Inspect direct relationships among supplied fictional route nodes. Selecting a node highlights only edges immediately incident to that node; this is a graph explorer, not shortest-path navigation or travel directions.

`graph` up to20 unique nodes id,label,x,y at10–90% and190 unique undirected non-self edges; invalid edge atomic reject. `selected` valid node or null, readonly `neighbors` direct IDs. Replacement clears unavailable selection. Disabled; `wla-route-node-change` {previous,selected,neighbors}; setters silent.

## Exact typed surface

The module registers `wla-route-map`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface RouteGraph {nodes:{id:string;label:string;x:number;y:number}[];edges:[string,string][]}
export declare class WlaRouteMap extends HTMLElement { graph:RouteGraph; selected:string|null; readonly neighbors:string[]; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-route-map": WlaRouteMap } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture select arch in list→neighbors desk,gate and2 active lines, companion null. Click desk dot→arch only,1 active line. Invalid x–y edge with missing y throws preserving original graph; replace literal x singleton silently. Disabled ignored; reconnect select x gives one event.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/route-map/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
