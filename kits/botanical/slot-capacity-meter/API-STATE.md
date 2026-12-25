# Slot Capacity Meter — API and state

## Context and public behavior

Allocate fictional botanical storage units to individually capacity-limited slots while keeping local totals consistent with each slot's actual occupancy.

slots≤40 unique ID,label, integer capacity0–1000, occupied0–capacity; invalid replacement rejects atomically. totals copied capacity,occupied,remaining; Allocate/Remove genuine bounded actions emit wla-slot-capacity-change id,previous,occupied,capacity,remaining,totals; programmatic assignments silent.

## Exact typed surface

The module registers `wla-slot-capacity-meter`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface StorageSlot {id:string;label:string;capacity:number;occupied:number}
export interface SlotTotals {capacity:number;occupied:number;remaining:number}
export declare class WlaSlotCapacityMeter extends HTMLElement { slots:StorageSlot[];readonly totals:SlotTotals;disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-slot-capacity-meter": WlaSlotCapacityMeter } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture: occupancy5/remain5 and sealed full disables Allocate; allocate leaves→occupied6/slot3, companion5; remove sealed→occupied5/slot1; occupied2/capacity1 rejects preserving3 slots; disabled remove ignored; reconnect remove leaves→occupied4 third event.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Local standalone demo](demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
