# Archive Index — API and state

## Context and public behavior

Embed a small textual motif catalog in stationery/editorial tooling. Filtering is separate from selection so an existing motif can remain chosen even when its result disappears temporarily.

`items` cloned array of unique nonempty ids, name, description, six-digit hex color; invalid color uses neutral default. `query` case-insensitively searches name/description; `value` retains chosen ID through filtering but clears if record removed. `disabled` gates controls. User selection emits `wla-archive-change` {value,previous,item}; setters silent.

## Exact typed surface

The module registers `wla-archive-index`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface ArchiveItem { id:string; name:string; description:string; color:string }
export interface ArchiveChangeDetail { value:string; previous:string; item:ArchiveItem }
export class WlaArchiveIndex extends HTMLElement {
  items:ArchiveItem[];
  query:string;
  value:string;
  disabled:boolean;
}
declare global {
  interface HTMLElementTagNameMap {'wla-archive-index':WlaArchiveIndex}
  interface HTMLElementEventMap {'wla-archive-change':CustomEvent<ArchiveChangeDetail>}
}
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture: four default motifs, companion fern. Enter rose in first search: one result vs four companion. Select Rose border: event previous empty; then query not present: zero visible choices but value remains rose. Replace with custom unsafe-looking text and invalid color, verify literal text and #9a8d6b fallback.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/archive-index/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
