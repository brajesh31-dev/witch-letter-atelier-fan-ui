# Task Priority — API and state

## Context and public behavior

Select a fictional task urgency on a caller-defined ordinal scale; preserve readable label and note rather than relying on number/color alone.

levels2–10 label/note records; level1-based and priority read-only includes level; replacement clamps existing level. Native slider or step controls change level, reset to ceil midpoint. User emits wla-priority-change previous,level,priority.

## Exact typed surface

The module registers `wla-task-priority`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface PriorityLevel {label:string;note:string}
export declare class WlaTaskPriority extends HTMLElement { levels:PriorityLevel[]; level:number; readonly priority:PriorityLevel & {level:number}; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-task-priority": WlaTaskPriority } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture: increase3→4 High, companion3 and4 marks; slider5 disables increase; replace2 levels clamps2 with literal note; level3 rejected; disabled decrease ignored; reconnect reset→1.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/planning/task-priority/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
