# Draft Compare — API and state

## Context and public behavior

Use in a local revision review to show added, removed and unchanged fictional lines; consumers can inspect the line sequence, not merely a visual mismatch. Keep canonical drafts and approval decisions in the host application.

`beforeText`/`afterText` text normalize LF and cap at 12,000 code units and 200 lines. `changes` readonly fresh rows {kind: same/added/removed,text} from LCS. `disabled` gates editing. `wla-draft-compare-change` emits before,after,previous pair,counts on input; programmatic setters silent.

## Compatibility migration

Corrected v0.2.0 uses `beforeText` and `afterText` properties in place of historical v0.1.0 property names `before` and `after`, restoring native DOM `Element.before()` and `Element.after()` methods. The HTML attributes `before` and `after`, input behavior, and event payload object keys `before` and `after` are unchanged. Keep historical archives intact; migrate public property assignments to the new names.

## Exact typed surface

The module registers `wla-draft-compare`. The typed declarations in the reviewed source describe the public data and events:

```ts
export type RevisionKind="same"|"added"|"removed";
export interface RevisionLine {kind:RevisionKind;text:string}
export interface DraftCompareChange {before:string;after:string;previous:{before:string;after:string};counts:{same:number;added:number;removed:number}}
export class WlaDraftCompare extends HTMLElement {beforeText:string;afterText:string;readonly changes:RevisionLine[];disabled:boolean}
declare global {interface HTMLElementTagNameMap {"wla-draft-compare":WlaDraftCompare} interface HTMLElementEventMap {"wla-draft-compare-change":CustomEvent<DraftCompareChange>}}
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture before First|Old|Last versus after First|New|Last gives same,removed,added,same. Edit after to match →3 same, companion empty. Set afterText '<img>' literally and replace beforeText with220 lines→200 silently. Disabled input no mutation; reconnect and edit Yes gives one event.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/draft-compare/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
