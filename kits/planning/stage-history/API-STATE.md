# Stage History — API and state

## Context and public behavior

Use to teach reversible local state-machine history in a fictional workroom process. Applying a new stage after undo deliberately branches from the cursor by discarding the future path.

`stages` array1–20 unique nonempty names, replacement resets to first/index0 and silent. readonly fresh `history`, zero-based `index`, `current`; max100 entries, bounded undo/redo. User `wla-stage-history-change` {action,previous,current,index,history}; disabled gates.

## Exact typed surface

The module registers `wla-stage-history`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface StageHistoryChange {action:"apply"|"undo"|"redo";previous:string;current:string;index:number;history:string[]}
export class WlaStageHistory extends HTMLElement {stages:string[];readonly history:string[];readonly index:number;readonly current:string;disabled:boolean}
declare global {interface HTMLElementTagNameMap {"wla-stage-history":WlaStageHistory} interface HTMLElementEventMap {"wla-stage-history-change":CustomEvent<StageHistoryChange>}}
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture Draft→Review→Filed, companion Draft; index2. Undo Review, redo Filed. Undo then apply Draft→Draft,Review,Draft and redo disabled. Replace stages with literal markup plus Next resets history; reconnect Apply Next emits one event.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/planning/stage-history/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
