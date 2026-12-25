# Postmark Clock — API and state

## Context and public behavior

Stamp a fictional local calendar date/time onto an original correspondence preview. The component stores a caller-chosen civil date and time, not current network time, timezone conversion or real postal dispatch.

`value` {date,time} valid Gregorian 1900–2099 with leap-year handling and exact local HH:MM24h. Atomic invalid config rejected. Apply emits `wla-postmark-change` {previous,value} only when changed; programmatic setter silent. Disabled blocks user submit.

## Exact typed surface

The module registers `wla-postmark-clock`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface PostmarkValue {date:string;time:string}
export declare class WlaPostmarkClock extends HTMLElement { value:PostmarkValue; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-postmark-clock": WlaPostmarkClock } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture apply2028-02-29 13:45→first new date, companion09:30. Invalid2027-02-29 throws preserving date. Assign2000-02-29 00:00 silently updates preview; disabled submit ignored; reconnect apply2001-01-01 emits second event.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/postmark-clock/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
