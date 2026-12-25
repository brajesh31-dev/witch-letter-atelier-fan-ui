# Correspondence Tabs — API and state

## Context and public behavior

Use a true tablist for distinct local fictional letter sections, each with independently selected text panel. Helpful when switching between greeting, body and closing without navigating the host page.

`items` up to50 unique ID/label≤100/text≤10000/per-tab disabled. `selected` available ID|null. ArrowLeft/Right wrap enabled choices, Home/End select edge. Disabled host blocks user; `wla-tab-change` {previous,selected}; setters silent, data replacement chooses valid effective tab.

## Exact typed surface

The module registers `wla-correspondence-tabs`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface CorrespondenceTab {id:string;label:string;text:string;disabled?:boolean}
export declare class WlaCorrespondenceTabs extends HTMLElement { items:CorrespondenceTab[]; selected:string|null; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-correspondence-tabs": WlaCorrespondenceTabs } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture Greeting ArrowRight→Body, companion Greeting, focus and tabindex0 Body. End→Closing. Replace x literal, skip disabled, y; x selected safe text. ArrowRight→y skips disabled. Disabled Home ignored; reconnect Home→x fourth event.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/correspondence-tabs/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
