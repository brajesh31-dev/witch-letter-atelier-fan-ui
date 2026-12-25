# Delivery Calendar — worked local interaction fixture

## Scenario

Select a caller-provided available fictional delivery date in an actual month grid. Calendar navigation and chosen date are independent; no schedule is sent or reservation made.

## Expected fixture behavior

Fixture Dec26 unavailable; Dec25 click→first selected, companion null, focus returned. Next month Jan2027, select Jan3→second event. Set available only2028-02-29/month Feb2028: leap cell exists no30; selection cleared. Invalid2027 leap rejects; reconnect select Feb29→third event.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Native previous/next month buttons, calendar table headers and date buttons named with availability. Focus restored to selected button, status counts available dates. Unavailable days remain visible and disabled; month navigation separate from selecting.
4. Exercise the documented boundary: Selection can clear when available dates replaced; do not assign unavailable date. Reject impossible dates (2027-02-29). Visible month navigation does not imply booking or external calendar sync.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/delivery-calendar/demo.html)
