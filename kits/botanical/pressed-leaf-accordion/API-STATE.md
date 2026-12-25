# Pressed Leaf Accordion — API and state

## Context and public behavior

Display a local set of botanical archive entries where readers can inspect one folded specimen note at a time.

entries ≤100 unique IDs,label,detail; open known ID/null. Header toggles single expanded region, choosing new closes previous. User emits wla-leaf-accordion-change previous,open; replacement can clear stale ID silently.

## Exact typed surface

The module registers `wla-pressed-leaf-accordion`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface PressedLeafEntry {id:string;label:string;detail:string}
export declare class WlaPressedLeafAccordion extends HTMLElement { entries:PressedLeafEntry[]; open:string|null; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-pressed-leaf-accordion": WlaPressedLeafAccordion } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture: open fern while companion null; mint opens single region and fern aria-expanded false; ArrowDown focuses rose but mint stays open; replace literal <img>/<script> clears open silently; disabled blocks x; reconnect x opens.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/pressed-leaf-accordion/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
