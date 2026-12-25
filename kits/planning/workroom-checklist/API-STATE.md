# Workroom Checklist — API and state

## Context and public behavior

Model a local fictional workflow checklist whose actual task dependency graph determines which work may be completed, with cascading reopen behavior.

tasks≤100 unique IDs,label, requires unique known IDs; cyclic or unknown dependencies reject atomically. completed must satisfy full dependency closure; blocked lists IDs missing prerequisites. Checking allowed after required IDs completed; reopening prerequisite cascades dependents while preserving unrelated work. User changes emit wla-workroom-checklist-change with all actual changedIds; assignments silent.

## Exact typed surface

The module registers `wla-workroom-checklist`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface WorkroomTask {id:string;label:string;requires:string[]}
export declare class WlaWorkroomChecklist extends HTMLElement { tasks:WorkroomTask[];completed:string[];readonly blocked:string[];disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-workroom-checklist": WlaWorkroomChecklist } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture: fold/file initially blocked; complete draft→fold→file→index gives4 and companion0; reopen draft leaves index, blocked fold/file and changedIds draft,fold,file; cyclic tasks and completed file alone reject preserving old state; disabled reset ignored; reconnect reset clears sixth event.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Local standalone demo](demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
