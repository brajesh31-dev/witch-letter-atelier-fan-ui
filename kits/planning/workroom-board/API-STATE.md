# Workroom Board — API and state

## Context and public behavior

Display a caller-owned task board of fictional local work, with explicit lane movement using each card's native status select. The board visualizes supplied tasks rather than authorizing server-side changes.

`tasks` cloned unique IDs, title, status waiting/active/done; invalid data throws before replacement. `disabled` blocks user moves. `wla-workroom-change` composed detail includes cloned task, previous, status; programmatic replacement silent. Host adapts statuses to its own domain.

## Exact typed surface

The module registers `wla-workroom-board`. The typed declarations in the reviewed source describe the public data and events:

```ts
export type WorkroomStatus="waiting"|"active"|"done";
export interface WorkroomTask {id:string;title:string;status:WorkroomStatus}
export interface WorkroomChange {task:WorkroomTask;previous:WorkroomStatus;status:WorkroomStatus}
export class WlaWorkroomBoard extends HTMLElement {tasks:WorkroomTask[];disabled:boolean}
declare global {interface HTMLElementTagNameMap {"wla-workroom-board":WlaWorkroomBoard} interface HTMLElementEventMap {"wla-workroom-change":CustomEvent<WorkroomChange>}}
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture task ink starts waiting in both. Change first select to active; companion stays waiting, event previous=waiting and task.id=ink; focus on new ink select. Disabled move blocked. Replace with x and literal label; invalid unknown status throws; reconnect and choose done emits once.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/planning/workroom-board/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
