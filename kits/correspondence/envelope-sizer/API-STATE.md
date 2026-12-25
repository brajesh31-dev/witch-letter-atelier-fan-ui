# Envelope Sizer — API and state

## Context and public behavior

Compare a flat rectangular document with nominal envelope sizes, useful as a local geometry study. The output describes straight or rotated fit including a chosen per-edge gap, not a physical purchase or mailing guarantee.

`width/height` rounded integer mm1–500, `clearance` integer0–50 per edge; `size` c6/dl/c5/c4. Readonly `fit` {fits,orientation straight/rotated/none,envelopeWidth,envelopeHeight}. `disabled`; native `wla-envelope-fit-change` current config+fit+previous; assignment silent.

## Exact typed surface

The module registers `wla-envelope-sizer`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface EnvelopeFit {fits:boolean;orientation:"straight"|"rotated"|"none";envelopeWidth:number;envelopeHeight:number}
export interface EnvelopeConfig {width:number;height:number;clearance:number;size:"c6"|"dl"|"c5"|"c4"}
export interface EnvelopeChange extends EnvelopeFit,EnvelopeConfig {previous:EnvelopeConfig}
export class WlaEnvelopeSizer extends HTMLElement {width:number;height:number;clearance:number;size:EnvelopeConfig["size"];readonly fit:EnvelopeFit;disabled:boolean}
declare global {interface HTMLElementTagNameMap {"wla-envelope-sizer":WlaEnvelopeSizer} interface HTMLElementEventMap {"wla-envelope-fit-change":CustomEvent<EnvelopeChange>}}
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture default straight fits. Set width150,height100→rotated while companion width100; clearance8→no fit silently. Select c5→fits and event. Disabled native change ignored; width999 clamps500; reconnect and edit width100 returns fit.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/envelope-sizer/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
