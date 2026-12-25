# Reading Drawer — API and state

## Context and public behavior

Open one caller-supplied fictional note inside a native modal drawer; the component distinguishes showing a known record from selecting or editing it. Useful for independent details panels.

`notes` max100 unique ID/title/text records, readonly selected id|null/open. `show(id)` only known connected enabled note, returns success; `close()` silent. User open/close/Escape emits `wla-drawer-change` {action,id,open}; `disabled` gates activation. Data literal.

## Exact typed surface

The module registers `wla-reading-drawer`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface ReadingNote {id:string;title:string;text:string}
export declare class WlaReadingDrawer extends HTMLElement { notes:ReadingNote[]; readonly selected:string|null; readonly open:boolean; disabled:boolean; show(id:string):boolean; close():void; }
declare global { interface HTMLElementTagNameMap { "wla-reading-drawer": WlaReadingDrawer } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture click garden note opens :modal, selected garden, companion closed. Close restores exact garden button. Assign x with literal title/text, show(x) silent success. Cancel event closes with user event; disabled show false. Reconnect click x opens; close() silent.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/reading-room/reading-drawer/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
