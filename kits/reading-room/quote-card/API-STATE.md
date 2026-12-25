# Quote Card — API and state

## Context and public behavior

Choose a caller-supplied short fictional or authorized excerpt for a reading card, with explicit source caption.

quotes≤100 unique IDs/title≤100/text≤4000/source≤200; selected ID/null and quote read-only. Replacement retains existing selection when valid, otherwise available fallback; empty disables select. User emits wla-quote-change previous,selected,quote.

## Exact typed surface

The module registers `wla-quote-card`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface QuoteExcerpt {id:string;title:string;text:string;source:string}
export declare class WlaQuoteCard extends HTMLElement { quotes:QuoteExcerpt[]; selected:string|null; readonly quote:QuoteExcerpt|null; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-quote-card": WlaQuoteCard } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture: choose garden shows Original fictional garden note while companion paper; replace literal <img>/<script> selects x silently; empty→quote null/disabled select; replacement x/y, disabled y ignored; reconnect y succeeds.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/reading-room/quote-card/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
