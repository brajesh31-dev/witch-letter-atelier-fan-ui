# Pattern Tile Picker — API and state

## Context and public behavior

Choose an original geometric stationery pattern with live preview from caller-configured choices.

tiles ≤40 unique IDs, label, grid/dots/diagonal/weave and optional disabled. selected ID/null and read-only tile. Invalid unavailable selection rejects; replacement falls back first enabled. User radio emits wla-tile-change previous,selected,tile.

## Exact typed surface

The module registers `wla-pattern-tile-picker`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface PatternTile {id:string;label:string;pattern:"grid"|"dots"|"diagonal"|"weave";disabled?:boolean}
export declare class WlaPatternTilePicker extends HTMLElement { tiles:PatternTile[]; selected:string|null; readonly tile:PatternTile|null; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-pattern-tile-picker": WlaPatternTilePicker } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture: choose dots, companion grid; replacement x weave/y disabled chooses x and literal label; selecting y rejects; disable blocks z; reconnect choosing z grid succeeds.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/pattern-tile-picker/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
