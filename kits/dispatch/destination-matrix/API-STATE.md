# Destination Matrix — API and state

## Context and public behavior

Choose an allowed fictional destination and route combination from a caller-supplied grid rather than independently selecting potentially incompatible options.

matrix up to20 destinations and5 routes each stable unique ID, up to100 unique allowed pairs. selected copied {destination,route} or null; disallowed pair rejects atomically. User choose/clear emits wla-destination-change with copied previous,selected; programmatic changes silent.

## Exact typed surface

The module registers `wla-destination-matrix`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface DestinationPair {destination:string;route:string}
export interface DestinationAxisItem {id:string;label:string}
export interface DestinationMatrix {destinations:DestinationAxisItem[];routes:DestinationAxisItem[];allowed:DestinationPair[]}
export declare class WlaDestinationMatrix extends HTMLElement { matrix:DestinationMatrix;selected:DestinationPair|null;disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-destination-matrix": WlaDestinationMatrix } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture: garden/paper disabled; choose archive/paper while companion null; invalid pair assignment rejects preserving paper; clear null; replace literal <img>/<script> axes and set x/r silently yields literal scene; disabled clear ignored; reconnect clear succeeds.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Local standalone demo](demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
