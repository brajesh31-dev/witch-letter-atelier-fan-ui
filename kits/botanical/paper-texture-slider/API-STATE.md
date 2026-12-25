# Paper Texture Slider — API and state

## Context and public behavior

Adjust an original cream-paper CSS cross-grain preview for a fictional stationery design, keeping decorative intensity explicit rather than simulating material properties.

intensity finite, clamped0–100 and rounded to step5; malformed attributes fall back30. Native range and reset update actual preview; reset emits only when state changes. wla-texture-change detail previous,intensity; assignments silent.

## Exact typed surface

The module registers `wla-paper-texture-slider`. The typed declarations in the reviewed source describe the public data and events:

```ts
export declare class WlaPaperTextureSlider extends HTMLElement { intensity:number;disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-paper-texture-slider": WlaPaperTextureSlider } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture: range75→grain0.75, companion30, previous30; set91→90 silently; disabled input20 ignored; reconnect reset→30 with second event.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/paper-texture-slider/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
