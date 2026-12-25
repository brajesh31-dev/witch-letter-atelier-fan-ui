# Date Range — worked local interaction fixture

## Scenario

Use for an inclusive fictional date interval and explicit missing/reversed state, not appointments or reservations. It demonstrates calendar arithmetic rather than elapsed local clock hours.

## Expected fixture behavior

Fixture 2028-02-28..2028-03-01→3 inclusive, companion same-day→1. Set start2027-02-29: empty/null; start2028-03-02 reverses range and marks invalid. End March5 via input→4 and valid event. Disabled clear no-op; enabled clear empties/null.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Native labeled date controls; reversed pair sets aria-invalid. Status describes error or exact number of days; decorative strip shows at most14 squares and explains clipping. Title/start-input/end-input/calendar-strip/status parts. No reliance on color or animation.
4. Exercise the documented boundary: If days null, check both inputs are valid and start≤end. Do not parse date using local DST-sensitive elapsed hours; supply normalized calendar values. A long range may exceed visible squares but status remains exact.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/planning/date-range/demo.html)
