# Reading Mode — API and state

## Context and public behavior

Preview a caller-supplied reading excerpt in light, sepia, night or system-following mode without changing surrounding application theme.

mode light/sepia/night/system; invalid attributes fallback light, invalid properties throw; read-only resolvedMode and contrast. System uses matchMedia prefers-color-scheme and updates sample on preference change. text≤1500 literal. User/system emits wla-reading-mode-change action,previous,previousResolved,mode,resolvedMode,actual contrast; explicit property assignment silent.

## Exact typed surface

The module registers `wla-reading-mode`. The typed declarations in the reviewed source describe the public data and events:

```ts
export type ReadingMode='light'|'sepia'|'night'|'system';
export type ResolvedReadingMode='light'|'sepia'|'night';
export declare class WlaReadingMode extends HTMLElement { mode:ReadingMode;readonly resolvedMode:ResolvedReadingMode;readonly contrast:number;text:string;disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-reading-mode": WlaReadingMode } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture: choose night→resolved night and ratio>7, companion light; set sepia silently ratio>7; literal <img> sample; system matches actual matchMedia preference; disabled night ignored; reconnect light second event.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Local standalone demo](demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
