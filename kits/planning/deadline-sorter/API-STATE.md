# Deadline Sorter — API and state

## Context and public behavior

Inspect earliest/latest fictional deadlines in a stable order, retaining tasks with malformed or missing dates for correction.

items ≤500 unique ID,label,nullable date; valid Gregorian YYYY-MM-DD 1900–2099; direction asc/desc; sorted includes valid flag. Invalid/missing always last in input order; equal valid ties stable. User sort emits wla-deadline-sort-change previous,direction,sorted IDs.

## Exact typed surface

The module registers `wla-deadline-sorter`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface DeadlineItem {id:string;label:string;date:string|null}
export declare class WlaDeadlineSorter extends HTMLElement { items:DeadlineItem[]; direction:"asc"|"desc"; readonly sorted:(DeadlineItem & {valid:boolean})[]; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-deadline-sorter": WlaDeadlineSorter } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture: asc draft,file,fold,leaf,seal with 2 invalid; desc fold,draft,file,leaf,seal; leap 2028-02-29 valid, literal <script> invalid but visible, disabled blocks order; reconnect asc succeeds.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/planning/deadline-sorter/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
