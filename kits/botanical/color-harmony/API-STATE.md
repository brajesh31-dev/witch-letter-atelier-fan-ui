# Color Harmony — API and state

## Context and public behavior

Use a local palette study for complementary, analogous and triadic schemes with numeric hue relationships and contrast-aware ink for each generated swatch. Results are deterministic software color geometry, not a full accessibility certification.

`hue` integer0–359, mode complementary offsets0/180, analogous −30/0/30, triadic0/120/240, modular wrap. Readonly `colors` hue/hex/ink/contrast; HSL sat62%, light50%, rounded sRGB, ink selected by relative luminance. Disabled; `wla-harmony-change` {previous,hue,mode,colors}; setters silent.

## Exact typed surface

The module registers `wla-color-harmony`. The typed declarations in the reviewed source describe the public data and events:

```ts
export type HarmonyMode = "complementary"|"analogous"|"triadic"
export interface HarmonyColor {hue:number;hex:string;ink:string;contrast:number}
export declare class WlaColorHarmony extends HTMLElement { hue:number; mode:HarmonyMode; readonly colors:HarmonyColor[]; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-color-harmony": WlaColorHarmony } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture initial15→15,195 complementary. Native hue350 then triadic→350,110,230 while companion15; colors valid hex and contrast≥4.5. Assign analogous→320,350,20 silently; hue360 throws; disabled ignored and reconnect hue20 yields one event.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/color-harmony/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
