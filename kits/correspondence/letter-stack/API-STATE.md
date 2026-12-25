# Letter Stack — API and state

## Context and public behavior

Reorder fictional correspondence drafts in a local stack with an accessible button alternative to drag/drop.

items≤100 unique IDs/title/note; order complete permutation. Internal drag onto another draft moves to target former index; step buttons move one position. User emits wla-letter-stack-change previous,order,id,from/to zero-based,source. External drop data ignored.

## Exact typed surface

The module registers `wla-letter-stack`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface LetterDraft {id:string;title:string;note:string}
export declare class WlaLetterStack extends HTMLElement { items:LetterDraft[]; order:string[]; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-letter-stack": WlaLetterStack } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture: move garden down→archive,garden,paper and focus garden button, companion unchanged; internal paper drop on archive→paper,archive,garden; duplicate order rejects; literal replacement x,y; disabled ignored; reconnect x down→y,x.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/letter-stack/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
