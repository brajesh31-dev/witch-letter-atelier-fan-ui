# Flower Calendar — API and state

## Context and public behavior

Browse caller-defined decorative botanical month cards as a seasonal stationery palette, not horticultural advice.

entries exactly one unique record per month1–12 with label/note and six-digit hex color; month1–12; entry read-only. Previous/next wrap at year boundaries; direct month choice updates state. User emits wla-flower-month-change previous,month,entry.

## Exact typed surface

The module registers `wla-flower-calendar`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface FlowerMonth {month:number;label:string;note:string;color:string}
export declare class WlaFlowerCalendar extends HTMLElement { entries:FlowerMonth[]; month:number; readonly entry:FlowerMonth; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-flower-calendar": WlaFlowerCalendar } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture: January previous→December Winter blue, companion January; next wraps January; choose June Rose paper/focus June; assign literal <img> label silently; incomplete array rejected; disabled next ignored; reconnect next July.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/flower-calendar/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
