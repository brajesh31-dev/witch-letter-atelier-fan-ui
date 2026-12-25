# Appointment Choice — worked local interaction fixture

## Scenario

Choose one fictional time interval while showing overlaps with other available choices in a caller-owned calendar.

## Expected fixture behavior

Fixture: closed disabled; morning conflicts reading, companion null; archive selection removes overlap and unchecks morning; intervals0–60 and60–90 do not conflict; literal label safe, disabled ignores y; reconnect y then clear.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Native radio group supports keyboard/touch and only one choice; unavailable options disabled; clear button removes selection. Provide labels with human-readable scheduling context; component disabled blocks user changes.
4. Exercise the documented boundary: No actual booking or timezone/calendar service; caller must supply day and timezone context. Conflicts refer to available alternatives only, not external attendees or busy times. Data updates/assignments silent.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/planning/appointment-choice/demo.html)
