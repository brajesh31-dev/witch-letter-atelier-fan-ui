# Letter Composer — API and state

## Context and public behavior

Integrate a temporary fictional text draft with a length budget and explicit reset. The visible ink gauge should follow actual grapheme count rather than byte length; save/send remains the host application's responsibility.

`value` string; `limit` integer 1–10000 default280; disabled prevents editing/clearing. Uses Intl.Segmenter for grapheme truncation with code-point fallback. User input or clear emits `wla-draft-change` {value,previous,reason,count}; direct property changes silent. No storage.

## Exact typed surface

The module registers `wla-letter-composer`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface LetterDraftChange { value:string; previous:string; reason:"input"|"clear"; count:number }
export class WlaLetterComposer extends HTMLElement {value:string; limit:number; disabled:boolean}
declare global {interface HTMLElementTagNameMap {"wla-letter-composer":WlaLetterComposer} interface HTMLElementEventMap {"wla-draft-change":CustomEvent<LetterDraftChange>}}
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture: limit2, enter e+combining accent, smile emoji and x; draft retains first two graphemes, companion Separate unchanged, event count2. Disabled Clear no effect; enabled Clear emits reason=clear. Programmatically set limit3 and value '<a>' with literal text; reconnect then input Hi emits once.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/letter-composer/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
