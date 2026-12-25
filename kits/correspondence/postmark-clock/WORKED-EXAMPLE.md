# Postmark Clock — worked local interaction fixture

## Scenario

Stamp a fictional local calendar date/time onto an original correspondence preview. The component stores a caller-chosen civil date and time, not current network time, timezone conversion or real postal dispatch.

## Expected fixture behavior

Fixture apply2028-02-29 13:45→first new date, companion09:30. Invalid2027-02-29 throws preserving date. Assign2000-02-29 00:00 silently updates preview; disabled submit ignored; reconnect apply2001-01-01 emits second event.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Native labeled date/time inputs, explicit Stamp button, readable preview and status. Keep exact date/time text visible irrespective of drawn stamp; provide keyboard form submit without pointer requirement.
4. Exercise the documented boundary: 2027-02-29 invalid while2000/2028 leap dates valid. Do not add timezone conversion or persist stamps as actual postal activity. A no-change apply should not signal a transition.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/postmark-clock/demo.html)
