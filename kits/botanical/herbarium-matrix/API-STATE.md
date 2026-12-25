# Herbarium Matrix — API and state

## Context and public behavior

Choose one coordinate in a configurable two-axis catalog matrix, such as motif and print surface. Selection is a real pair of supplied row/column IDs, not just a visual highlight.

`rows/columns` each1–12 cloned unique ID/label records, `blocked` coordinate pairs, `selection` cloned pair/null silently validated. Axis or block updates clear invalid selection. `disabled`; user `wla-matrix-change` {previous,selection}. No external data.

## Exact typed surface

The module registers `wla-herbarium-matrix`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface MatrixAxisItem {id:string;label:string}
export interface MatrixCoordinate {row:string;column:string}
export interface MatrixChange {previous:MatrixCoordinate|null;selection:MatrixCoordinate|null}
export class WlaHerbariumMatrix extends HTMLElement {rows:MatrixAxisItem[];columns:MatrixAxisItem[];blocked:MatrixCoordinate[];selection:MatrixCoordinate|null;disabled:boolean}
declare global {interface HTMLElementTagNameMap {"wla-herbarium-matrix":WlaHerbariumMatrix} interface HTMLElementEventMap {"wla-matrix-change":CustomEvent<MatrixChange>}}
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture default6 buttons. Select f,c→first pair, second null. Block f,c clears silently and disables it; click ignored. Replace rows with literal x label→3 buttons. Disabled x,p ignored; reconnect x,s→selection column s with single event.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/herbarium-matrix/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
