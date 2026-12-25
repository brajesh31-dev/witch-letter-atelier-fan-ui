# Annotation List — API and state

## Context and public behavior

Embed a finite local margin-note list in a fictional reader, with editing operations that preserve identity instead of making a new row every time. The host owns any actual document persistence.

`notes` accepts cloned unique ids and nonempty trimmed text up to40 rows, each max500 code units. Add creates unused ID; edit retains existing ID; remove exact ID. `disabled`; `wla-annotation-change` {action,id,previous,notes} for user operations; assignments silent.

## Exact typed surface

The module registers `wla-annotation-list`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface AnnotationNote {id:string;text:string}
export interface AnnotationChange {action:"add"|"edit"|"remove";id:string;previous:AnnotationNote[];notes:AnnotationNote[]}
export class WlaAnnotationList extends HTMLElement {notes:AnnotationNote[];disabled:boolean}
declare global {interface HTMLElementTagNameMap {"wla-annotation-list":WlaAnnotationList} interface HTMLElementEventMap {"wla-annotation-change":CustomEvent<AnnotationChange>}}
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture submit ' First note '→trimmed, companion0. Edit first ID to literal '<img>' retains ID and emits edit; remove→empty. Disabled submission blocked. Set existing note-1, add New creates distinct ID, reconnect and add Reconnected emits once.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/reading-room/annotation-list/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
