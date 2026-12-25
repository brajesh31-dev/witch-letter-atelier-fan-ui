# Inventory Editor — API and state

## Context and public behavior

Use a semantic local inventory table for bounded fictional stock quantities. It supports per-item capacity and exact totals without updating external inventory or accepting invalid caller data partially.

`items` cloned unique nonempty IDs, labels, integer min/max/quantity within0–1000000 and own bounds. Invalid assignment throws atomically. `total` readonly sum; native edits clamp integers, invalid/empty restore previous. `disabled` gates edits. `wla-inventory-change` {id,previous,quantity,total}, setter silent.

## Exact typed surface

The module registers `wla-inventory-editor`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface InventoryItem {id:string;label:string;quantity:number;min:number;max:number}
export interface InventoryChange {id:string;previous:number;quantity:number;total:number}
export class WlaInventoryEditor extends HTMLElement {items:InventoryItem[];readonly total:number;disabled:boolean}
declare global {interface HTMLElementTagNameMap {"wla-inventory-editor":WlaInventoryEditor} interface HTMLElementEventMap {"wla-inventory-change":CustomEvent<InventoryChange>}}
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture initial21 each. Paper40→total49 while companion21; wax100 clamps20→63; ribbon−3 clamps0→60. Invalid row quantity8 min2 max3 throws; replace with x=2 silently. Disabled edit no-op; reconnect then x=3→total3 and one event.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/planning/inventory-editor/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
