# Archive Shelves — API and state

## Context and public behavior

Use a category-filtered local folio shelf for a fictional archive. It presents a true union of selected categories rather than requiring records to have every selected category.

`items` cloned max300 unique IDs, titles and nonempty categories. Readonly `categories` distinct labels; `filters` only existing labels, no filters means all; readonly `matchedItems` cloned OR union. `disabled`; composed `wla-shelves-change` {previous,filters,matchedIds}; setters silent.

## Native API compatibility

Corrected v0.2.0 replaces the historical v0.1.0 result getter `matches` with `matchedItems`, restoring native DOM `Element.matches(selector)`. The component event payload and selection/filter semantics are unchanged. Historical v0.1.0 remains immutable; update public getter usage for the corrected version.

## Exact typed surface

The module registers `wla-archive-shelves`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface ArchiveShelfItem {id:string;title:string;category:string}
export interface ShelvesChange {previous:string[];filters:string[];matchedIds:string[]}
export class WlaArchiveShelves extends HTMLElement {items:ArchiveShelfItem[];filters:string[];readonly categories:string[];readonly matchedItems:ArchiveShelfItem[];disabled:boolean}
declare global {interface HTMLElementTagNameMap {"wla-archive-shelves":WlaArchiveShelves} interface HTMLElementEventMap {"wla-shelves-change":CustomEvent<ShelvesChange>}}
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture Leaves→2 vs untouched4; also Flowers→3 and filters Leaves,Flowers. Clear restores4. Replace with literal-looking title/category; empty items shows no matching. Reconnect after one Paper record, check Paper→one event.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/archive-shelves/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
