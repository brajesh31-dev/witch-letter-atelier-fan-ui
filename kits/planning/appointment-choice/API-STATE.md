# Appointment Choice — API and state

## Context and public behavior

Choose one fictional time interval while showing overlaps with other available choices in a caller-owned calendar.

options≤100 unique IDs, label,start/end increasing integer minutes0–1440,available. selected ID/null; choice/conflicts read-only. Strict overlap max(start)<min(end), adjacency not overlap. User choose/clear emits wla-appointment-change previous,selected,choice,conflicts.

## Exact typed surface

The module registers `wla-appointment-choice`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface AppointmentOption {id:string;label:string;start:number;end:number;available:boolean}
export declare class WlaAppointmentChoice extends HTMLElement { options:AppointmentOption[]; selected:string|null; readonly choice:AppointmentOption|null; readonly conflicts:string[]; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-appointment-choice": WlaAppointmentChoice } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture: closed disabled; morning conflicts reading, companion null; archive selection removes overlap and unchecks morning; intervals0–60 and60–90 do not conflict; literal label safe, disabled ignores y; reconnect y then clear.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/planning/appointment-choice/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
