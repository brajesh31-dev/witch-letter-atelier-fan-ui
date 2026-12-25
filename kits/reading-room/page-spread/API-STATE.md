# Page Spread — API and state

## Context and public behavior

Show a short local document in single-page or double-page reading layout with actual sequential navigation.

pages ≤500 strings each≤10000 characters; page 1-based or0 empty; layout single/double, visiblePages read-only. Replacement clamps page; changing layout retains anchor; next/previous steps1 or2, odd final shows one. User emits wla-spread-change previous,page,layout,visiblePages.

## Exact typed surface

The module registers `wla-page-spread`. The typed declarations in the reviewed source describe the public data and events:

```ts
export declare class WlaPageSpread extends HTMLElement { pages:string[]; page:number; layout:"single"|"double"; readonly visiblePages:number[]; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-page-spread": WlaPageSpread } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture: double→1,2 while companion1; next3,4 then5 and next disabled; replace literal <img> clamps1; empty page0; disabled single switch ignored; reconnect single succeeds.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/reading-room/page-spread/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
