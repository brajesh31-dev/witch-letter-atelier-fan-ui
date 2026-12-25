# Seal Press — API and state

## Context and public behavior

Use as a local reversible completion decision in a fictional draft review screen: the flap and wax stamp represent a boolean, not an actual delivery, authentication or irreversible confirmation. Keep the host's draft record separate.

`sealed` and `disabled` are boolean properties/presence attributes, `recipient` is display text. User button emits composed bubbling `wla-seal-change` {sealed, previous, recipient}; direct assignments synchronize silently. A detached/reconnected element retains state without duplicate handlers.

## Exact typed surface

The module registers `wla-seal-press`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface SealChangeDetail {
  sealed: boolean;
  previous: boolean;
  recipient: string;
}
export class WlaSealPress extends HTMLElement {
  sealed: boolean;
  disabled: boolean;
  recipient: string;
  addEventListener<K extends keyof HTMLElementEventMap>(
    type: K,
    listener: (this: WlaSealPress, ev: HTMLElementEventMap[K]) => unknown,
    options?: boolean | AddEventListenerOptions
  ): void;
  addEventListener(
    type: 'wla-seal-change',
    listener: (this: WlaSealPress, ev: CustomEvent<SealChangeDetail>) => unknown,
    options?: boolean | AddEventListenerOptions
  ): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | AddEventListenerOptions): void;
}
declare global {
  interface HTMLElementTagNameMap { 'wla-seal-press': WlaSealPress }
}
```

## Documented attributes and methods

| Attribute / property | Type | Default | Meaning |
| --- | --- | --- | --- |
| `sealed` | Boolean presence / boolean | false | Whether the envelope is closed and stamped |
| `disabled` | Boolean presence / boolean | false | Prevents user activation and disables the internal button |
| `recipient` | string | empty | Optional recipient shown in the status text |

## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture: start first instance open with recipient Garden desk, companion sealed. Activate once: first sealed, companion sealed, event previous=false. Disable and activate: no second event. Set sealed=false silently, detach/reconnect twice and activate: exactly one additional event. Literal recipient markup stays text.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/seal-press/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
