# Task Notes — API and state

## Context and public behavior

Organize local task-specific notes and preserve unfinished composer drafts when switching contexts instead of accidentally moving text to another task.

tasks≤40 unique ID,label; notes≤200 unique IDs, known task, literal1–240 chars; selected ID/null controls visible notes and isolated drafts. User task/add/remove emits wla-task-notes-change action,selected,previous,note,cloned notes. Replacement tasks removes absent-ID notes; assignments silent.

## Exact typed surface

The module registers `wla-task-notes`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface TaskNoteTask {id:string;label:string}
export interface TaskNote {id:string;task:string;text:string}
export declare class WlaTaskNotes extends HTMLElement { tasks:TaskNoteTask[];notes:TaskNote[];selected:string|null;disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-task-notes": WlaTaskNotes } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture: type draft fold, choose file→empty composer; add literal <img> to file while companion empty; fold restores draft and no saved notes; file remove clears saved note; disabled add ignored; reconnect add after reconnect succeeds with sixth event.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Local standalone demo](demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
