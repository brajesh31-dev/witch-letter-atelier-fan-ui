# Date Range — API and state

## Context and public behavior

Use for an inclusive fictional date interval and explicit missing/reversed state, not appointments or reservations. It demonstrates calendar arithmetic rather than elapsed local clock hours.

`start`/`end` normalized ISO YYYY-MM-DD or empty; impossible date resolves empty. `days` readonly inclusive UTC-based calendar count, null if incomplete/reversed. `disabled` gates controls. User emits `wla-date-range-change` with start,end,days,valid,previous pair; setters silent.

## Exact typed surface

The module registers `wla-date-range`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface DateRangeChange {start:string;end:string;days:number|null;valid:boolean;previous:{start:string;end:string}}
export class WlaDateRange extends HTMLElement {start:string;end:string;readonly days:number|null;disabled:boolean}
declare global {interface HTMLElementTagNameMap {"wla-date-range":WlaDateRange} interface HTMLElementEventMap {"wla-date-range-change":CustomEvent<DateRangeChange>}}
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture 2028-02-28..2028-03-01→3 inclusive, companion same-day→1. Set start2027-02-29: empty/null; start2028-03-02 reverses range and marks invalid. End March5 via input→4 and valid event. Disabled clear no-op; enabled clear empties/null.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/planning/date-range/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
