# Letter Pagination — API and state

## Context and public behavior

Display local supplied multi-page fictional text with independent navigation state, previous/next and direct jump. This is a finite content reader, not a page-generating or printing service.

`pages` array up to500 strings of10,000 chars; `page` is 1-based except empty array→0, replacement clamps current; invalid assignment throws RangeError. `disabled`; user navigation `wla-page-change` {page,previous,count}; all property assignments silent.

## Exact typed surface

The module registers `wla-letter-pagination`. The typed declarations in the reviewed source describe the public data and events:

```ts
export declare class WlaLetterPagination extends HTMLElement { pages:string[]; page:number; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-letter-pagination": WlaLetterPagination } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture starts page1 with Previous disabled; Next→2 while companion1, event previous1. Submit jump3→last page with Next disabled. Replace pages with literal '<img>'→page1 without extra event; empty→0. Disabled no navigation; reconnect Next→2 single event.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/letter-pagination/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
