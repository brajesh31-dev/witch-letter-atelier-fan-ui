# Weekly Goal — API and state

## Context and public behavior

Track a local fictional weekly completion goal with illustrated cells and native progress using the same count.

goal integer1–52; completed integer0–goal; remaining read-only; label literal. Goal change clamps completed silently; native complete/undo/reset zero emit wla-weekly-goal-change previous,completed,goal,remaining,action. Progress and illustrated cells reflect actual count.

## Exact typed surface

The module registers `wla-weekly-goal`. The typed declarations in the reviewed source describe the public data and events:

```ts
export declare class WlaWeeklyGoal extends HTMLElement { goal:number; completed:number; label:string; readonly remaining:number; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-weekly-goal": WlaWeeklyGoal } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture: completed2→3, companion2, remaining4 and3 marked cells; set goal3 clamps/disables increment silently; undo2; literal <img> label; count4 rejects; disabled reset ignored; reconnect reset0.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/planning/weekly-goal/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
