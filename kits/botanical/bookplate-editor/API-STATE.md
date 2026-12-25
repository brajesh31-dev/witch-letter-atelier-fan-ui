# Bookplate Editor — API and state

## Context and public behavior

Compose a fictional bookplate using caller-supplied local title/subtitle and a selectable original decorative border. Useful for a reading or stationery preview; avoid real identity or personal ownership claims.

`value` partial {title≤80,subtitle≤120,border botanical/stamped/plain}; atomic update rejects invalid border. `disabled`; native `wla-bookplate-change` {previous,value,field} for editing/reset; setters silent. Reset defaults; preview text literal.

## Exact typed surface

The module registers `wla-bookplate-editor`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface BookplateValue {title:string;subtitle:string;border:"botanical"|"stamped"|"plain"}
export declare class WlaBookplateEditor extends HTMLElement { value:Partial<BookplateValue>; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-bookplate-editor": WlaBookplateEditor } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture title '<img>', border stamped→literal preview and independent companion Garden archive. Assign subtitle Local subtitle silently. Invalid border unknown plus title bad rejects atomically. Disabled title edit ignored; Reset restores Garden archive; reconnect edit New title emits fourth event.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/bookplate-editor/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
