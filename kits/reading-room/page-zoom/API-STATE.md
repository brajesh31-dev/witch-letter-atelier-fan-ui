# Page Zoom — API and state

## Context and public behavior

Provide a zoom study confined to one scrollable fictional reading page. The component adjusts the content's font/geometry without magnifying its surrounding interface controls or the entire browser.

`zoom`50–200% in25-point increments, `text` capped10000 literal chars; native slider and ±25 buttons change preview, Reset100. `disabled`; `wla-zoom-change` {previous,zoom}; setters silent, invalid step rejects.

## Exact typed surface

The module registers `wla-page-zoom`. The typed declarations in the reviewed source describe the public data and events:

```ts
export declare class WlaPageZoom extends HTMLElement { zoom:number; text:string; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-page-zoom": WlaPageZoom } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture plus at100→125 and CSS --zoom1.25, companion100; slider200→upper bound/plus disabled. Set '<img>' literal; assigning140 rejects. Disabled reset ignored; enabled Reset→100. Reconnect minus→75 and fourth event.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/reading-room/page-zoom/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
