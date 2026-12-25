# Stencil Mirror — API and state

## Context and public behavior

Experiment with horizontal and vertical mirroring of bounded original line motifs without changing the stored design.

lines ≤50 arrays each2–200 finite coordinate pairs within 200×100 viewport; axes x/y booleans; transformed read-only maps x→200−x, y→100−y independently. Original points unmodified. User toggle/reset emits wla-stencil-mirror-change previous,axes,transformed.

## Exact typed surface

The module registers `wla-stencil-mirror`. The typed declarations in the reviewed source describe the public data and events:

```ts
export declare class WlaStencilMirror extends HTMLElement { lines:[number,number][][]; axes:{x:boolean;y:boolean}; readonly transformed:[number,number][][]; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-stencil-mirror": WlaStencilMirror } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture: x changes x only, companion off; y additionally changes y while original unchanged; point201 rejects; replace [10,20]→[190,80] with both active; disabled reset ignored; reconnect reset both false.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/stencil-mirror/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
