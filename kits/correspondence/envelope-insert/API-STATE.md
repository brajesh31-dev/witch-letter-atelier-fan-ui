# Envelope Insert — API and state

## Context and public behavior

Select a subset of fictional envelope inserts against a fixed total capacity. A note, leaf or seal uses abstract thickness units; this is a local constrained selection model, not a packing quality or shipping guarantee.

`items` up to100 unique ID/label/integer units1–1000; `capacity`1–1000 cannot reduce below used. `selected` array atomic validated against capacity; replacement clears selection. readonly `used/remaining`; disabled. User `wla-insert-change` {previous,selected,used,remaining,id,action}; setters silent.

## Exact typed surface

The module registers `wla-envelope-insert`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface EnvelopeItem {id:string;label:string;units:number}
export declare class WlaEnvelopeInsert extends HTMLElement { items:EnvelopeItem[]; selected:string[]; capacity:number; readonly used:number; readonly remaining:number; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-envelope-insert": WlaEnvelopeInsert } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture note+leaf→used5, remaining0, seal disabled, companion0. Remove note→used3, seal available, focus note. Programmatically select all three rejects atomically. Replace with literal x units1 clears used silently; disabled x ignored; reconnect x→used1 and one event.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/envelope-insert/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
