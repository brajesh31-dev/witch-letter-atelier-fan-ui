# Ribbon Toggle — API and state

## Context and public behavior

Bind or unbind a fictional stationery bundle through a small binary ribbon control, synchronized to actual state rather than decorative animation.

bound and disabled boolean attributes reflect properties; label ≤100 literal characters. Native switch toggles bound, updates aria-checked and ribbon geometry, emits wla-ribbon-change with previous,bound. Programmatic attribute/property assignment silent.

## Exact typed surface

The module registers `wla-ribbon-toggle`. The typed declarations in the reviewed source describe the public data and events:

```ts
export declare class WlaRibbonToggle extends HTMLElement { bound:boolean; label:string; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-ribbon-toggle": WlaRibbonToggle } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture: activate first switch→bound true and aria-checked true while companion false; set bound false silently and remove bound geometry; label <img> renders literal; disabled click ignored; disconnect/reconnect then activation produces second event.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/ribbon-toggle/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
