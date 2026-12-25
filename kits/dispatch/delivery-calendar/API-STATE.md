# Delivery Calendar — API and state

## Context and public behavior

Select a caller-provided available fictional delivery date in an actual month grid. Calendar navigation and chosen date are independent; no schedule is sent or reservation made.

`month` {year1900–2099,month1–12}, `available` valid ISO Gregorian date strings, `selected` available date or null. Month step handles leap/year rollover; unavailable days disabled. `disabled`; user `wla-delivery-date-change` {previous,selected,month}; silent setters.

## Exact typed surface

The module registers `wla-delivery-calendar`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface CalendarMonth {year:number;month:number}
export declare class WlaDeliveryCalendar extends HTMLElement { month:CalendarMonth; available:string[]; selected:string|null; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-delivery-calendar": WlaDeliveryCalendar } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture Dec26 unavailable; Dec25 click→first selected, companion null, focus returned. Next month Jan2027, select Jan3→second event. Set available only2028-02-29/month Feb2028: leap cell exists no30; selection cleared. Invalid2027 leap rejects; reconnect select Feb29→third event.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/delivery-calendar/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
