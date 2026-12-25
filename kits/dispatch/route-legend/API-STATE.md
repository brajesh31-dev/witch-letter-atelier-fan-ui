# Route Legend — API and state

## Context and public behavior

Overlay independent fictional delivery paths on a bounded diagram and toggle each line without changing route geometry.

layers ≤30 unique IDs, label, six-digit hex color, 2–100 bounded coordinate points in 200×100 viewport. visible is list of IDs; replacement layers resets all visible, explicit visible assignment silent. User checkbox emits wla-route-layer-change previous,visible,id.

## Exact typed surface

The module registers `wla-route-legend`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface RouteLayer {id:string;label:string;color:string;points:[number,number][] }
export declare class WlaRouteLegend extends HTMLElement { layers:RouteLayer[]; visible:string[]; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-route-legend": WlaRouteLegend } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture: hide paper then leaves→archive, companion3; set visible paper silently, invalid color red rejected with existing3 layers; replace literal <img> layer→visible x; disabled ignored; reconnect toggle becomes empty.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/route-legend/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
