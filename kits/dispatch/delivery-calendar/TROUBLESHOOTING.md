# Delivery Calendar — troubleshooting and scope boundaries

## Distinguish expected state from a defect

Selection can clear when available dates replaced; do not assign unavailable date. Reject impossible dates (2027-02-29). Visible month navigation does not imply booking or external calendar sync.

## Reproduce with the public contract

`month` {year1900–2099,month1–12}, `available` valid ISO Gregorian date strings, `selected` available date or null. Month step handles leap/year rollover; unavailable days disabled. `disabled`; user `wla-delivery-date-change` {previous,selected,month}; silent setters.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-delivery-calendar` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/delivery-calendar/demo.html)
