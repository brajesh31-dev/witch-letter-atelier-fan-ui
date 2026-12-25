# Fold Layout — API and state

## Context and public behavior

Choose a decorative crease pattern and fold/unfold the original paper illustration. The component's boolean and pattern are user-selected visual state, not a physical-paper production simulator.

`pattern` half/tri/accordion yields 2/3/4 panels; invalid fallback half. `folded` boolean reflected, `panelCount` readonly. User pattern resets to flat; fold toggles. `disabled`; composed `wla-fold-change` {previous,action,pattern,folded,panelCount}; setters silent.

## Exact typed surface

The module registers `wla-fold-layout`. The typed declarations in the reviewed source describe the public data and events:

```ts
export type FoldPattern="half"|"tri"|"accordion";
export interface FoldChange {previous:{pattern:FoldPattern;folded:boolean};action:"pattern"|"fold";pattern:FoldPattern;folded:boolean;panelCount:number}
export class WlaFoldLayout extends HTMLElement {pattern:FoldPattern;folded:boolean;readonly panelCount:number;disabled:boolean}
declare global {interface HTMLElementTagNameMap {"wla-fold-layout":WlaFoldLayout} interface HTMLElementEventMap {"wla-fold-change":CustomEvent<FoldChange>}}
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture first half2 panels, second tri3. Click Fold→first folded CSS class and event; companion flat. Choose accordion→4 and flat, action=pattern. Program bad→half silently; disabled fold ignored; reconnect then fold yields one event.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/fold-layout/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
