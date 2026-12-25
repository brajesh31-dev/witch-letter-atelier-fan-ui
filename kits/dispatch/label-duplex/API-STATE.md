# Label Duplex — API and state

## Context and public behavior

Preview front and reverse sides of a fictional shipping label or stationery insert without printing or dispatching anything.

faces requires front and reverse each title≤100/text≤2000; atomic validation. side front/reverse. User side change emits wla-label-side-change previous,side,face; programmatic face update silent.

## Exact typed surface

The module registers `wla-label-duplex`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface LabelFace {title:string;text:string}
export interface LabelFaces {front:LabelFace;reverse:LabelFace}
export declare class WlaLabelDuplex extends HTMLElement { faces:LabelFaces; side:"front"|"reverse"; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-label-duplex": WlaLabelDuplex } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture: reverse shows Return note, companion remains front; replace with literal <img>/<script> no markup; malformed reverse rejected preserving New front; disabled front switch ignored; reconnect front switch succeeds.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/label-duplex/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
