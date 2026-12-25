# Chapter Outline — API and state

## Context and public behavior

Navigate a finite nested fictional chapter tree through expandable branches and explicit selection. It is local outline state rather than navigation that changes a browser URL or reads external documents.

`chapters` up to200 unique ID nodes, nesting max8; selected id|null, readonly expanded IDs. Unknown selected ID rejected; replacement clears invalid selection. `disabled`; user selection `wla-chapter-change` {previous,selected}; native expansion uses details and silent property updates.

## Exact typed surface

The module registers `wla-chapter-outline`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface Chapter {id:string;title:string;children?:Chapter[]}
export declare class WlaChapterOutline extends HTMLElement { chapters:Chapter[]; selected:string|null; readonly expanded:string[]; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-chapter-outline": WlaChapterOutline } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture open first summary, desk expanded while companion closed; select paper, aria-current true and companion null. Replace x→y with literal x title clears selection silently. Disabled summary cannot open; reconnect expand and select y emits second event.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/reading-room/chapter-outline/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
