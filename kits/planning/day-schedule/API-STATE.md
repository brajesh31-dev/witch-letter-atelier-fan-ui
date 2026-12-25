# Day Schedule — API and state

## Context and public behavior

Create a local fictional day plan with same-day intervals and overlap diagnostics. Total duration intentionally sums all blocks separately, so it can exceed unique covered minutes when blocks overlap.

`blocks` accepts cloned max30 uniquely identified nonempty titles, HH:MM same-day start<end. Getter sorted by start. `totalMinutes` sums durations, `overlapPairs` counts half-open intersecting pairs (touching ends do not overlap). `disabled`; user `wla-schedule-change` {action,id,previous,blocks,totalMinutes,overlapPairs}; setter silent.

## Exact typed surface

The module registers `wla-day-schedule`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface ScheduleBlock {id:string;title:string;start:string;end:string}
export interface ScheduleChange {action:"add"|"remove";id:string;previous:ScheduleBlock[];blocks:ScheduleBlock[];totalMinutes:number;overlapPairs:number}
export class WlaDaySchedule extends HTMLElement {blocks:ScheduleBlock[];readonly totalMinutes:number;readonly overlapPairs:number;disabled:boolean}
declare global {interface HTMLElementTagNameMap {"wla-day-schedule":WlaDaySchedule} interface HTMLElementEventMap {"wla-schedule-change":CustomEvent<ScheduleChange>}}
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture add Letter work09:00–10:00→60 vs companion0; add09:30–10:30→120, one pair. Add12:00–11:00 rejected. Remove first→60, zero pairs. Assign literal title08:00–08:30 silently, reconnect then add11:00–12:00→90.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/planning/day-schedule/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
