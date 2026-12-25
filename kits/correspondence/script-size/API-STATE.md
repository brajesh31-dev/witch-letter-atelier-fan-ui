# Script Size — API and state

## Context and public behavior

Adjust local lettering preview readability with native range, step buttons and reproducible reset to caller's initial font size.

configuration integer min/max/size/initial12–72 px, min≤size/initial≤max; size property, text≤10000 chars. Native range and +/- adjust size by one, reset initial; user emits wla-script-size-change previous,size,configuration. Assignment silent.

## Exact typed surface

The module registers `wla-script-size`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface ScriptSizeConfiguration {min:number;max:number;size:number;initial:number}
export declare class WlaScriptSize extends HTMLElement { configuration:ScriptSizeConfiguration; size:number; text:string; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-script-size": WlaScriptSize } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture: increment18→19px, companion18; configuration14–20 size20 initial16 disables increase silently; text <img> literal; size21 rejects; disabled reset ignored; reconnect reset16.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/script-size/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
