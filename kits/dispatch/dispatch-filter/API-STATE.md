# Dispatch Filter — API and state

## Context and public behavior

Review a caller-supplied fictional dispatch record list by one or more status categories while preserving original records.

records≤500 unique IDs,label,status ready/held/sent/draft. filters array of declared statuses, read-only matchedRecords = OR status selection, empty filter shows all. User toggle/clear emits wla-dispatch-filter-change previous,filters,matchedIds,changed. Input copied, not mutated.

## Native API compatibility

Corrected v0.2.0 replaces the historical v0.1.0 result getter `matches` with `matchedRecords`, restoring native DOM `Element.matches(selector)`. The component event payload and selection/filter semantics are unchanged. Historical v0.1.0 remains immutable; update public getter usage for the corrected version.

## Exact typed surface

The module registers `wla-dispatch-filter`. The typed declarations in the reviewed source describe the public data and events:

```ts
export type DispatchStatus = "ready"|"held"|"sent"|"draft"
export interface DispatchFilterRecord {id:string;label:string;status:DispatchStatus}
export declare class WlaDispatchFilter extends HTMLElement { records:DispatchFilterRecord[]; filters:DispatchStatus[]; readonly matchedRecords:DispatchFilterRecord[]; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-dispatch-filter": WlaDispatchFilter } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture: ready→p1,p4 and2 vs companion4; held adds one→3; remove ready→1; replace literal <img> held displays text silently; disabled clear ignored; reconnect clear empty filters.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/dispatch-filter/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
