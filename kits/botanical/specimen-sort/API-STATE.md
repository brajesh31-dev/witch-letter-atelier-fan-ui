# Specimen Sort — API and state

## Context and public behavior

Show supplied fictional catalog rows sorted by textual name/category or numeric count while preserving deterministic order of equal keys. Use sorted output for display, not as mutation of source data.

`rows` unique string IDs, text name/category and nonnegative safe integer count; `sort` {field:name/category/count,direction:asc/desc}; readonly cloned `sortedRows`. Stable equal-key input order both directions. `disabled`; native `wla-sort-change` {previous,sort,ids}; assignments silent.

## Exact typed surface

The module registers `wla-specimen-sort`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface Specimen {id:string;name:string;category:string;count:number}
export interface Sort {field:"name"|"category"|"count";direction:"asc"|"desc"}
export declare class WlaSpecimenSort extends HTMLElement { rows:Specimen[]; sort:Sort; readonly sortedRows:Specimen[]; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-specimen-sort": WlaSpecimenSort } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture default order fern,mint,rose by name. Choose count asc→rose,mint,fern; companion name unchanged. Desc→fern,rose,mint with stable tie. Replace literal x row silently; disabled sort ignored; reconnect select category emits third event.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/specimen-sort/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
