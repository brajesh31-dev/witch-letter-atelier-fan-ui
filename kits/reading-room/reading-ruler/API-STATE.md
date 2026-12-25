# Reading Ruler — API and state

## Context and public behavior

Provide a local current line marker in a fictional text preview; previous/next and direct range movement show an exact one-based reading position without changing the text itself.

`lines` cloned1–100 strings each capped500 code units; `position` one-based rounded/clamped. Replacing lines clamps position. `disabled`; native `wla-reading-position-change` {previous,position,action slider/previous/next,line}; setters silent.

## Exact typed surface

The module registers `wla-reading-ruler`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface ReadingPositionChange {previous:number;position:number;action:"slider"|"previous"|"next";line:string}
export class WlaReadingRuler extends HTMLElement {lines:string[];position:number;disabled:boolean}
declare global {interface HTMLElementTagNameMap {"wla-reading-ruler":WlaReadingRuler} interface HTMLElementEventMap {"wla-reading-position-change":CustomEvent<ReadingPositionChange>}}
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture first position1 with Prev disabled, companion3. Next→2, aria-current second line, event action next. Range4→line4. Replace with One and literal '<img>'→position2 max, Next disabled. Disabled Prev no-op; reconnect Prev→1 one event.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/reading-room/reading-ruler/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
