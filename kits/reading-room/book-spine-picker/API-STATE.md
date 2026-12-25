# Book Spine Picker — API and state

## Context and public behavior

Select an available fictional book from an illustrated spine collection and inspect the selected record's details.

books ≤100 unique IDs/title/detail/six-digit hex cover/available. selected available ID or null; book read-only. Replacement clears stale or unavailable selection; black/white contrast ink computed from sRGB luminance. User choose/clear emits wla-book-spine-change previous,selected,book; assignments silent.

## Exact typed surface

The module registers `wla-book-spine-picker`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface FictionalBook {id:string;title:string;detail:string;cover:string;available:boolean}
export declare class WlaBookSpinePicker extends HTMLElement { books:FictionalBook[]; selected:string|null; readonly book:FictionalBook|null; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-book-spine-picker": WlaBookSpinePicker } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture: index unavailable; choose archive→Archive notes, companion null; select letters unpresses archive; replace x with literal <img>/<script> and white cover; set selected x silently gives black ink; disabled clear ignored; reconnect clears null.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/reading-room/book-spine-picker/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
