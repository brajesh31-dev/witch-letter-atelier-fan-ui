# Herbarium Tag Builder — API and state

## Context and public behavior

Use for a bounded set of local stationery descriptors, not real botanical identification. A user can add/remove normalized tags and the application can derive a separate saved catalog.

`tags` returns fresh normalized string array; whitespace trimmed, empty/duplicates under NFKC and case folding removed, max20 tags and label capped40 code units. User add rejects duplicate/overflow; remove exact tag. `disabled`; `wla-tag-change` {action,tag,previous,tags}; setter silent.

## Exact typed surface

The module registers `wla-herbarium-tag-builder`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface TagChange {action:"add"|"remove";tag:string;previous:string[];tags:string[]}
export class WlaHerbariumTagBuilder extends HTMLElement {tags:string[];disabled:boolean}
declare global {interface HTMLElementTagNameMap {"wla-herbarium-tag-builder":WlaHerbariumTagBuilder} interface HTMLElementEventMap {"wla-tag-change":CustomEvent<TagChange>}}
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture add ' pressed leaves '→pressed leaves, companion empty. Add uppercase duplicate→unchanged/event count1. Add '<img>' literal, remove first→only '<img>' and focus button. Program assign25 tags→20 silently; reconnect and add Next after Start→two tags.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/herbarium-tag-builder/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
