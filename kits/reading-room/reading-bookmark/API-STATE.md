# Reading Bookmark — API and state

## Context and public behavior

Integrate as a temporary reader location for a fictional finite book. A saved marker and current page are distinct, so browsing elsewhere does not erase the saved page until explicit replacement/clear.

`pages` integer 1–100000 default240; `page` clamped to total; `bookmark` clamped page or null. `disabled` gates editing/save/return/clear. User emits composed `wla-bookmark-change` {action,previous,page,bookmark,pages}; setters silent; no persistence.

## Exact typed surface

The module registers `wla-reading-bookmark`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface BookmarkChange {action:"save"|"return"|"clear"|"page"; previous:{page:number;bookmark:number|null};page:number;bookmark:number|null;pages:number}
export class WlaReadingBookmark extends HTMLElement {page:number;pages:number;bookmark:number|null;disabled:boolean}
declare global {interface HTMLElementTagNameMap {"wla-reading-bookmark":WlaReadingBookmark} interface HTMLElementEventMap {"wla-bookmark-change":CustomEvent<BookmarkChange>}}
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture first pages100 page24 without marker, companion pages40 page12 bookmark9. Save first→24, set first page77 silently then Return→24 with previous.page77. Clear yields null. Set page900→100 silently; reconnect and edit page38 produces one user event.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/reading-room/reading-bookmark/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
