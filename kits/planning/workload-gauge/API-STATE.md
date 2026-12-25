# Workload Gauge — API and state

## Context and public behavior

Model a local workroom capacity and assigned work, including explicit overload instead of visually capped fake success.

workload {capacity integer1–10000,assigned integer0–10000}; result includes remaining,overflow,actual percent. Gauge fill clips only visuals. Native Apply emits wla-workload-change previous,workload,result; assignment silent.

## Exact typed surface

The module registers `wla-workload-gauge`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface Workload {capacity:number;assigned:number}
export interface WorkloadResult extends Workload {remaining:number;overflow:number;percent:number}
export declare class WlaWorkloadGauge extends HTMLElement { workload:Workload; readonly result:WorkloadResult; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-workload-gauge": WlaWorkloadGauge } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture: capacity8 assigned5→62.5%,remaining3; Apply 10→125%,overflow2,companion0; capacity10→100%; zero capacity rejected; set 5/0 silently; disabled submit ignored; reconnect assign3→60%.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/planning/workload-gauge/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
