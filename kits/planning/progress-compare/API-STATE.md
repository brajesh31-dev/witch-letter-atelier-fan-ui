# Progress Compare — API and state

## Context and public behavior

Compare two fictional completion measures with different totals, distinguishing percentage-point difference from raw completed count.

values atomic pair label, completed integer0–total, total1–1000000; mode percentage/raw; result aPercent,bPercent,pointDelta=B%−A%,rawDelta=B completed−A completed. User mode/swap emits wla-progress-compare-change previous,values,mode,result,action.

## Exact typed surface

The module registers `wla-progress-compare`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface CompletionValue {label:string;completed:number;total:number}
export interface ProgressDifference {aPercent:number;bPercent:number;pointDelta:number;rawDelta:number}
export declare class WlaProgressCompare extends HTMLElement { values:{a:CompletionValue;b:CompletionValue}; mode:"percentage"|"raw"; readonly result:ProgressDifference; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-progress-compare": WlaProgressCompare } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture: 80% vs60%→−20 points but raw+4; raw mode companion percentage; swap−4/+20; replace A1/3 B0/4 literal label silently; invalid2/1 rejects; disabled mode ignored; reconnect percentage.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/planning/progress-compare/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
