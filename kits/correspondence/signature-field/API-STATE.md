# Signature Field — API and state

## Context and public behavior

Draw entirely fictional ornamental flourishes or add supplied decorative motifs, not a real person's signature or authentication credential. Host owns any further use of local stroke geometry.

`strokes` up to40 arrays, each2–1000 points within normalized200×100 viewport; invalid coordinate rejected. Native pointer drawing and wave/leaf presets, Undo last/Clear all; `disabled`; user `wla-flourish-change` {action,previous,strokes}; assignments silent.

## Exact typed surface

The module registers `wla-signature-field`. The typed declarations in the reviewed source describe the public data and events:

```ts
export type Point = [number,number]
export declare class WlaSignatureField extends HTMLElement { strokes:Point[][]; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-signature-field": WlaSignatureField } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture add Wave and Leaf→2 strokes, companion0; undo→1. Simulated pointer down/move/up on SVG produces bounded second stroke with action draw. NaN coordinate assignment rejected. Disabled clear ignored; reconnect clear→0 and one event.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/signature-field/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
