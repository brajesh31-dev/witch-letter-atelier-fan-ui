# Dispatch Window — API and state

## Context and public behavior

Offer a choice between caller-defined fictional postal departures for a calendar or planning model. An unavailable departure should remain visible for context, rather than appearing as an eligible delivery.

Assign `slots` [{id,label,time,available}] before `value`; unique nonempty IDs, omitted availability defaults true. `value` is a valid available ID or empty; replacement data clears missing selection. `disabled` prevents user activation. User emits `wla-dispatch-change` {value,previous,slot}; setters silent.

## Exact typed surface

The module registers `wla-dispatch-window`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface DispatchSlot { id:string; label:string; time:string; available:boolean }
export interface DispatchChangeDetail { value:string; previous:string; slot:DispatchSlot|null }
export class WlaDispatchWindow extends HTMLElement {
  slots:DispatchSlot[];
  value:string;
  disabled:boolean;
}
declare global {
  interface HTMLElementTagNameMap {'wla-dispatch-window':WlaDispatchWindow}
  interface HTMLElementEventMap {'wla-dispatch-change':CustomEvent<DispatchChangeDetail>}
}
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Default first instance empty, second evening. Select morning: first becomes morning, companion unchanged; event slot.time=09:00 and previous empty. Click unavailable noon: unchanged. Replace slots with a single s at 14:10, old selection clears; setting value=s checks radio silently.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/dispatch-window/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
