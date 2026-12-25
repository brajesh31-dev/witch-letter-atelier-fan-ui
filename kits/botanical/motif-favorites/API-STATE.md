# Motif Favorites — API and state

## Context and public behavior

Create a local collection of favorite decorative motif samples and inspect just the bookmarked set without modifying the original catalog.

catalog≤60 unique IDs, literal labels/symbols; favorites known IDs in source order; favoritesOnly boolean; read-only visibleMotifs copied records. User toggle/view/clear emits wla-motif-favorites-change action,id,favorites,favoritesOnly; assignments silent.

## Exact typed surface

The module registers `wla-motif-favorites`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface Motif {id:string;label:string;symbol:string}
export declare class WlaMotifFavorites extends HTMLElement { catalog:Motif[];favorites:string[];favoritesOnly:boolean;readonly visibleMotifs:Motif[];disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-motif-favorites": WlaMotifFavorites } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture: bookmark leaf and star, companion none; favorites-only shows2; remove leaf→star and focus filter; clear empty; replace literal <img>/<svg> motif and set x silently; disabled clear ignored; reconnect clear sixth event.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Local standalone demo](demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
