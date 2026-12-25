# Stamp Composer — API and state

## Context and public behavior

Compose a fictional decorative monogram and seal geometry for a stationery preview, not an identity credential.

value accepts partial StampValue: monogram uppercases/filters ASCII letters and digits to six; shape is round/diamond/oval. Invalid shape rejects the patch atomically. User input, selection and reset emit wla-stamp-change with previous, value, field; assignments silent.

## Exact typed surface

The module registers `wla-stamp-composer`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface StampValue {monogram:string;shape:"round"|"diamond"|"oval"}
export declare class WlaStampComposer extends HTMLElement { value:Partial<StampValue>; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-stamp-composer": WlaStampComposer } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture: ab<cd> becomes ABCD, choose oval, other instance stays WLA; assign 123456789→123456 silently; invalid shape preserves old state, reset WLA, reconnect then fern→FERN.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/stamp-composer/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
