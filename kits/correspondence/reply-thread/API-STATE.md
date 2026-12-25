# Reply Thread — API and state

## Context and public behavior

Explore a nested fictional correspondence tree, preserving a reader's exploration when a higher branch is collapsed.

messages ≤150 unique IDs, depth≤8, bounded sender/text; expanded branch IDs; visibleIds read-only. Child expansion persists when ancestor closes. User toggles emit wla-reply-toggle previous,expanded,id,visibleIds; replacement prunes old branch IDs silently.

## Exact typed surface

The module registers `wla-reply-thread`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface ReplyMessage {id:string;sender:string;text:string;replies?:ReplyMessage[]}
export declare class WlaReplyThread extends HTMLElement { messages:ReplyMessage[]; expanded:string[]; readonly visibleIds:string[]; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-reply-thread": WlaReplyThread } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture: roots2; root expand→root,reply,other; reply expand includes nested; collapse root hides branch retaining reply ID; replacement with literal sender clears expansion; disabled prevents x expansion; reconnect toggles.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/reply-thread/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
