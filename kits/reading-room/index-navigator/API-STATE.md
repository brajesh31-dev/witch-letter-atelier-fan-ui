# Index Navigator — API and state

## Context and public behavior

Generate an alphabetized local reading index with actual jump-to-heading behavior rather than external links.

entries ≤500 unique {id,title}; groups read-only A–Z by initial after NFKD mark removal, otherwise #. selected letter/null. User jump emits wla-index-jump previous,selected,record IDs; only nonempty groups enabled.

## Exact typed surface

The module registers `wla-index-navigator`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface IndexEntry {id:string;title:string}
export interface IndexGroup {letter:string;entries:IndexEntry[]}
export declare class WlaIndexNavigator extends HTMLElement { entries:IndexEntry[]; readonly groups:IndexGroup[]; selected:string|null; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-index-navigator": WlaIndexNavigator } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture: Z disabled,F enabled; F focuses h3 and returns fern,fold while companion null; # returns other; Éclair and <img> group E,#; disable blocks E; reconnect E succeeds.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/reading-room/index-navigator/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
