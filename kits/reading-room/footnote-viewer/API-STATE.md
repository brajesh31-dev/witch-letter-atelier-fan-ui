# Footnote Viewer — API and state

## Context and public behavior

Disclose one local note in a supplied fictional reading passage. A different reference replaces the open note, and explicit close returns the reader to its reference instead of opening a navigation page.

`passage` max10000 chars, `notes` max100 unique ID records label≤100/text≤5000. `selected` known id|null; user reference opens/replaces/toggles, Close clears. Disabled; `wla-footnote-change` {previous,selected}; setters silent, literal content.

## Exact typed surface

The module registers `wla-footnote-viewer`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface Footnote {id:string;label:string;text:string}
export declare class WlaFootnoteViewer extends HTMLElement { passage:string; notes:Footnote[]; selected:string|null; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-footnote-viewer": WlaFootnoteViewer } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture click paper→open while companion null, aria-expanded true. Click leaf→replace and paper false; Close→null hidden and focus leaf. Assign literal passage/notes and selected x silently. Disabled close ignored; reconnect click x toggles closed as fourth event.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/reading-room/footnote-viewer/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
