# Pickup Queue — API and state

## Context and public behavior

Represent a local FIFO waiting queue and reversible most-recent dispatch. It can model fictional parcel paperwork, but advancing the queue does not contact a delivery service.

`items` cloned max100 unique IDs, labels; replacing resets both waiting and dispatch history. `waiting/completed` readonly cloned arrays. Advance shifts first waiting to completed; undo pops latest completed to front of waiting. `disabled`; composed `wla-pickup-change` {action,item,waiting,completed}; setters silent.

## Exact typed surface

The module registers `wla-pickup-queue`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface PickupItem {id:string;label:string}
export interface PickupChange {action:"advance"|"undo";item:PickupItem;waiting:PickupItem[];completed:PickupItem[]}
export class WlaPickupQueue extends HTMLElement {items:PickupItem[];readonly waiting:PickupItem[];readonly completed:PickupItem[];disabled:boolean}
declare global {interface HTMLElementTagNameMap {"wla-pickup-queue":WlaPickupQueue} interface HTMLElementEventMap {"wla-pickup-change":CustomEvent<PickupChange>}}
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture initial3 waiting, Undo disabled. Advance twice→waiting c, completed a,b while companion3; undo→waiting b,c, completed a. Replace with x literal label resets history silently. Disabled advance blocked; reconnect advance x→waiting0 and disabled Advance.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/pickup-queue/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
