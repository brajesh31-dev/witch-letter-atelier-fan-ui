# Ink Swatch — API and state

## Context and public behavior

Compare stationery ink against a specified paper background, and use computed contrast for an informed design choice.

swatches ≤100 unique IDs with six-digit hex; paper six-digit hex; selected ID/null, text preview; result exposes ink/paper, sRGB WCAG ratio and normalTextPass (≥4.5). User selection emits wla-ink-change previous,selected,result; paper assignment silent.

## Exact typed surface

The module registers `wla-ink-swatch`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface InkColor {id:string;label:string;hex:string}
export interface InkResult extends InkColor {paper:string;ratio:number;normalTextPass:boolean}
export declare class WlaInkSwatch extends HTMLElement { swatches:InkColor[]; paper:string; selected:string|null; text:string; readonly result:InkResult|null; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-ink-swatch": WlaInkSwatch } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture: initial ink passes; sage fails while companion remains ink; paper black raises ratio silently; white on black=21 and literal <img> preview; url(x) rejected; reconnect selecting black gives ratio1.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/ink-swatch/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
