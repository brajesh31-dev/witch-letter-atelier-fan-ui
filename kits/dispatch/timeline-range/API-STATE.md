# Timeline Range — API and state

## Context and public behavior

Use as a bounded numeric interval picker for fictional dispatch lengths or coordinate segments. Both endpoints are editable, but the component always maintains a coherent noncrossing interval.

`min/max` whole bounds within ±100000 with max≥min; `start/end` properties clamp against opposite endpoint; attributes normalize sorted bounded endpoints; `span` readonly end−start. `disabled`; user input emits `wla-timeline-change` {start,end,span,endpoint,previous}; assignments silent.

## Exact typed surface

The module registers `wla-timeline-range`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface TimelineChange {start:number;end:number;span:number;endpoint:"start"|"end";previous:{start:number;end:number}}
export class WlaTimelineRange extends HTMLElement {min:number;max:number;start:number;end:number;readonly span:number;disabled:boolean}
declare global {interface HTMLElementTagNameMap {"wla-timeline-range":WlaTimelineRange} interface HTMLElementEventMap {"wla-timeline-change":CustomEvent<TimelineChange>}}
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture initial spans60 and30. First start40→span40, companion start30; end10 clamps to40→span0. Program start99 clamped silently; max25→both25. Disabled no event; reconnect then end65 gives one native event.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/timeline-range/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
