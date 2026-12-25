# Leaf Count Stepper — API and state

## Context and public behavior

Adjust a local decorative leaf motif count with an exact visual correspondence between numeric state and original vector leaf paths.

maximum finite rounded/clamped1–24; count rounded/clamped0–maximum. Changing maximum clamps count silently; SVG draws precisely count leaf paths, spacing adjusted to fit viewbox. User increment/decrement emits wla-leaf-count-change previous,count,maximum; programmatic changes silent.

## Exact typed surface

The module registers `wla-leaf-count-stepper`. The typed declarations in the reviewed source describe the public data and events:

```ts
export declare class WlaLeafCountStepper extends HTMLElement { count:number;maximum:number;disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-leaf-count-stepper": WlaLeafCountStepper } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture: increment6→7 and exactly7 paths, companion6; set max24/count24 silently and increase disabled; lower max3 clamps count/path count3; disabled decrement ignored; reconnect decrement→2 second event.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Local standalone demo](demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
