# Stationery Grid — API and state

## Context and public behavior

Use a finite multi-selection of caller-supplied fictional stationery options, with explicit Select all and Clear all. Availability and selection are separate so disabled materials stay visible but excluded.

`items` unique nonempty ids, text labels, six-digit hex tones, optional disabled; replacement validates before state, normalizes colors and filters unavailable selected IDs. `selected` returns fresh ordered array. `disabled` gates user changes. `wla-stationery-change` {previous,selected,action toggle/all/none}; setters silent.

## Exact typed surface

The module registers `wla-stationery-grid`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface StationeryItem {id:string;label:string;tone:string;disabled?:boolean}
export interface StationeryChange {previous:string[];selected:string[];action:"toggle"|"all"|"none"}
export class WlaStationeryGrid extends HTMLElement {items:StationeryItem[];selected:string[];disabled:boolean}
declare global {interface HTMLElementTagNameMap {"wla-stationery-grid":WlaStationeryGrid} interface HTMLElementEventMap {"wla-stationery-change":CustomEvent<StationeryChange>}}
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture toggle linen and rose: first selection two, second empty. Replace with available a and disabled b, unsafe-looking label normalized as text. Select all→a only, Clear→empty. Disabled checkbox no-op; reconnect and select a once gives one composed event.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/stationery-grid/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
