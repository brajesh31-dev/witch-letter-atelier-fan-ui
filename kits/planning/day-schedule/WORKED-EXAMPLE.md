# Day Schedule — worked local interaction fixture

## Scenario

Create a local fictional day plan with same-day intervals and overlap diagnostics. Total duration intentionally sums all blocks separately, so it can exceed unique covered minutes when blocks overlap.

## Expected fixture behavior

Fixture add Letter work09:00–10:00→60 vs companion0; add09:30–10:30→120, one pair. Add12:00–11:00 rejected. Remove first→60, zero pairs. Assign literal title08:00–08:30 silently, reconnect then add11:00–12:00→90.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Native labeled title/time fields, explicit Add and accessible Remove, visible validation, semantic list and status. Decorative 24h chart is supplementary. Focus recovered after remove; no calendar write or actual booking.
4. Exercise the documented boundary: Invalid reversed/equal intervals reject rather than wrap midnight. For true overnight schedules split into separately intended calendar days outside this component. Don't treat summed duration as nonoverlap coverage.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/planning/day-schedule/demo.html)
