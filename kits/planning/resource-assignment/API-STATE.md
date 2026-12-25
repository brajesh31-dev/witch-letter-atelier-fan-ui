# Resource Assignment — API and state

## Context and public behavior

Assign fictional local tasks to caller-defined resource trays under strict capacity and inspect loads. This demonstrates a constrained assignment, not staff scheduling or external task allocation.

`configuration` resources max30 unique capacity1–100, tasks max100 unique IDs; replacement clears assignments. `assignments` task→resource rows, max one resource per task, validated atomically; readonly resources/tasks/loads. Unassign frees capacity. `disabled`; `wla-resource-change` {taskId,resourceId,previous,assignments,loads}; setters silent.

## Exact typed surface

The module registers `wla-resource-assignment`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface Resource {id:string;label:string;capacity:number}
export interface ResourceTask {id:string;label:string}
export interface ResourceConfiguration {resources:Resource[];tasks:ResourceTask[]}
export interface ResourceAssignment {taskId:string;resourceId:string}
export declare class WlaResourceAssignment extends HTMLElement { configuration:ResourceConfiguration; readonly resources:Resource[]; readonly tasks:ResourceTask[]; assignments:ResourceAssignment[]; readonly loads:{id:string;assigned:number;capacity:number}[]; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-resource-assignment": WlaResourceAssignment } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture draft+fold→ink load2, companion0 and file option ink disabled. Attempt file→ink rejected; file→paper load1. Unassign draft→ink1 and option reenabled. Atomic overcapacity assignment rejects; replace literal config silently. Reconnect y→x emits once.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/planning/resource-assignment/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
