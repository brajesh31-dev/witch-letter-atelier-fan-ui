# Message Status — API and state

## Context and public behavior

Render a caller-owned fictional dispatch lifecycle with a current stage and earlier completed/later pending stages.

stages≤100 unique IDs with label/note; current ID/null. progress read-only complete/current/total; null means zero completed. Unknown ID rejected, replacement can clear old current. Render-only, no user mutation, no component custom events.

## Exact typed surface

The module registers `wla-message-status`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface MessageStage {id:string;label:string;note:string}
export declare class WlaMessageStatus extends HTMLElement { stages:MessageStage[]; current:string|null; readonly progress:{complete:number;current:string|null;total:number}; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-message-status": WlaMessageStatus } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture: initial Sealed with1 complete; set archive→Filed/2, companion1; replace literal stage/note clears current and total2; select x→literal <script> note/0; bad ID rejects; no internal controls; reconnect y→1.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/message-status/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
