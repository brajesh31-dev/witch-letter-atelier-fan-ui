# Planning Summary — API and state

## Context and public behavior

Show a read-only overview of tasks and inspect a subset by status without changing planning records.

tasks ≤500 unique IDs with label and todo/doing/done; filter all/todo/doing/done. counts always aggregate complete data; visible is filtered list. User filter emits wla-summary-filter-change previous,filter,counts,visible IDs.

## Exact typed surface

The module registers `wla-planning-summary`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface SummaryTask {id:string;label:string;status:"todo"|"doing"|"done"}
export interface SummaryCounts {all:number;todo:number;doing:number;done:number}
export declare class WlaPlanningSummary extends HTMLElement { tasks:SummaryTask[]; filter:"all"|"todo"|"doing"|"done"; readonly counts:SummaryCounts; readonly visible:SummaryTask[]; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-planning-summary": WlaPlanningSummary } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture: 4 total, 2 done; filter done shows file,leaf while companion shows4; todo shows draft; replace with literal <img> todo gives one; empty gives zero; disabled cannot select all; reconnect can.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/planning/planning-summary/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
