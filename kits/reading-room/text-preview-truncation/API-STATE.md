# Text Preview Truncation — API and state

## Context and public behavior

Offer a compact local text preview with an explicit expansion control and bounded Unicode-aware truncation.

text ≤10000 graphemes via Intl.Segmenter if supported, otherwise code points; limit integer1–10000; expanded boolean; count and visibleText read-only. Ellipsis only when truncated; short text disables toggle. User emits wla-preview-expand-change previous,expanded,count,limit.

## Exact typed surface

The module registers `wla-text-preview-truncation`. The typed declarations in the reviewed source describe the public data and events:

```ts
export declare class WlaTextPreviewTruncation extends HTMLElement { text:string; limit:number; expanded:boolean; readonly count:number; readonly visibleText:string; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-text-preview-truncation": WlaTextPreviewTruncation } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture: expand initial then set limit1 text é👩‍🌾<img>→é…; limit2→é👩‍🌾… under fixture runtime; x disables toggle, no ellipsis; disable longer text blocks expansion; reconnect expands.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/reading-room/text-preview-truncation/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
