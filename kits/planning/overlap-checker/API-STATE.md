# Overlap Checker — API and state

## Context and public behavior

Compare two local same-day intervals on a normalized time axis, explicitly distinguishing positive overlap, touching and gap. Intended for fictional scheduling visualizations, not appointment booking.

`intervals` {aStart,aEnd,bStart,bEnd} integer minute boundaries0–1440, start<end. Readonly `overlap` {start,end,minutes,gap,touching}; half-open intervals mean adjacent endpoints touch without overlap. Disabled; user `wla-overlap-change` {previous,intervals,overlap}; assignment silent.

## Exact typed surface

The module registers `wla-overlap-checker`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface OverlapIntervals {aStart:number;aEnd:number;bStart:number;bEnd:number}
export interface OverlapResult {start:number|null;end:number|null;minutes:number;gap:number;touching:boolean}
export declare class WlaOverlapChecker extends HTMLElement { intervals:OverlapIntervals; readonly overlap:OverlapResult; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-overlap-checker": WlaOverlapChecker } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture default overlap60 min starting600. Set bStart660 then Apply→touching0, companion60. Set690→gap30. bEnd650 invalid preserves720 and error. Assign A0–1440/B10–20→10 min silently; disabled ignored, reconnect BStart15→5 and third event.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/planning/overlap-checker/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
