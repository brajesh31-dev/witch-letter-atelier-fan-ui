# Passage Checklist — API and state

## Context and public behavior

Track fictional required and optional reading passages as separate categories so optional reading never inflates required completion.

passages≤100 unique ID,title,text,required boolean; completed unique known IDs; summary required,requiredDone,optional,optionalDone. Native progress required-only, effective max1 when no required items and aria-valuetext 0 of 0 required. User check/reset emits wla-passage-checklist-change action,id,previous,completed,summary; assignments silent.

## Exact typed surface

The module registers `wla-passage-checklist`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface StudyPassage {id:string;title:string;text:string;required:boolean}
export interface PassageProgressSummary {required:number;requiredDone:number;optional:number;optionalDone:number}
export declare class WlaPassageChecklist extends HTMLElement { passages:StudyPassage[];completed:string[];readonly summary:PassageProgressSummary;disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-passage-checklist": WlaPassageChecklist } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture: margin optional done1, requiredDone0/progress0 and companion empty; opening/archive required2/progress2; replace literal title/text and complete x silently; disabled reset ignored; reconnect reset clears with focus first input, fourth event.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Local standalone demo](demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
