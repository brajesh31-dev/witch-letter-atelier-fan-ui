# Delivery Milestones — API and state

## Context and public behavior

Inspect notes attached to fictional delivery milestones independently of caller-supplied progress, allowing readers to expand multiple entries.

items ≤100 unique IDs,label,state complete/current/pending,note. expanded IDs array independent from states; counts read-only by state. User toggle emits wla-milestone-toggle previous,expanded,id. Replacement drops stale expanded IDs; explicit expanded assignments silent.

## Exact typed surface

The module registers `wla-delivery-milestones`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface DeliveryMilestone {id:string;label:string;state:"complete"|"current"|"pending";note:string}
export declare class WlaDeliveryMilestones extends HTMLElement { items:DeliveryMilestone[]; expanded:string[]; readonly counts:{complete:number;current:number;pending:number}; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-delivery-milestones": WlaDeliveryMilestones } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture: open pack/transit→two expansions, companion none, counts complete1/current1; collapse pack keeps counts; replace literal x pending prunes expansion; assign expanded x silently displays <script> literally; disabled ignored; reconnect collapses.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/delivery-milestones/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
