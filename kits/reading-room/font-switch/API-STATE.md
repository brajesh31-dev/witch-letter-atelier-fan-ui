# Font Switch — API and state

## Context and public behavior

Preview supplied local text with one of four system font stacks to compare visual reading style without loading external fonts.

styleChoice serif/sans/mono/slab; invalid property rejects, unknown attribute falls back serif; text≤1500 literal chars. Native radios mutually exclusive per shadow root; actual style affects sample only. User emits wla-font-switch-change previous,styleChoice; assignments silent.

## Exact typed surface

The module registers `wla-font-switch`. The typed declarations in the reviewed source describe the public data and events:

```ts
export type FontChoice='serif'|'sans'|'mono'|'slab';
export declare class WlaFontSwitch extends HTMLElement { styleChoice:FontChoice;text:string;disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-font-switch": WlaFontSwitch } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture: choose mono→computed monospace, companion serif; assign sans silently selects radio; text <img> literal; unknown style-choice attribute falls back serif; disabled mono ignored; reconnect slab second event.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Local standalone demo](demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
