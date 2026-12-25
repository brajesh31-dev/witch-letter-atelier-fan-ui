# Border Insets — API and state

## Context and public behavior

Adjust four independent print-mat edge margins in percentages and inspect the remaining visible area. This is a local composition tool, not print-production or image-cropping export.

`insets` partial top/right/bottom/left integer0–35 each; invalid edge rejects whole assignment. readonly `visibleArea`=(100−left−right)×(100−top−bottom)/100. `disabled`, user `wla-insets-change` {previous,insets,side,visibleArea}; reset action; setters silent.

## Exact typed surface

The module registers `wla-border-insets`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface Insets {top:number;right:number;bottom:number;left:number}
export declare class WlaBorderInsets extends HTMLElement { insets:Partial<Insets>; readonly visibleArea:number; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-border-insets": WlaBorderInsets } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture initially64 both. Left20→56%, companion64. Set top30,right15→39% silently. Left36 throws/remains20. Disabled edit ignored; Reset→64. Reconnect bottom25→52 and third event.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/border-insets/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
