# Palette Compare — API and state

## Context and public behavior

Use in a design-token experiment to evaluate opaque ink and paper colors before selecting them elsewhere. The live sample can deliberately be low contrast, while the numerical calculation remains independently readable.

`foreground` and `background` accept six-digit hex, invalid values normalized to defaults. `ratio` readonly relative luminance contrast 1–21 calculated from linearized sRGB. `disabled` gates native pickers/swap; user emits `wla-palette-change` with colors, ratio, previous pair; direct assignments silent.

## Exact typed surface

The module registers `wla-palette-compare`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface PaletteChange {foreground:string; background:string; ratio:number; previous:{foreground:string;background:string}}
export class WlaPaletteCompare extends HTMLElement {foreground:string; background:string; readonly ratio:number; disabled:boolean}
declare global {interface HTMLElementTagNameMap {"wla-palette-compare":WlaPaletteCompare} interface HTMLElementEventMap {"wla-palette-change":CustomEvent<PaletteChange>}}
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture black on white ratio21; swap keeps21 while companion foreground #332c27. Invalid foreground url(fake) normalizes #332c27; set both #888888 →1 without event. Disabled swap unchanged, reconnect then native picker input emits once.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/palette-compare/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
