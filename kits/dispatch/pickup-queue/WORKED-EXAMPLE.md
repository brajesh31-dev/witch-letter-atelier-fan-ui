# Pickup Queue — worked local interaction fixture

## Scenario

Represent a local FIFO waiting queue and reversible most-recent dispatch. It can model fictional parcel paperwork, but advancing the queue does not contact a delivery service.

## Expected fixture behavior

Fixture initial3 waiting, Undo disabled. Advance twice→waiting c, completed a,b while companion3; undo→waiting b,c, completed a. Replace with x literal label resets history silently. Disabled advance blocked; reconnect advance x→waiting0 and disabled Advance.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Native Advance next and Undo last buttons disable at boundaries; labeled ordered lanes and status contain text counts/next item. Literal labels; arrival animation optional. Title/default slots, waiting/completed/status parts.
4. Exercise the documented boundary: If Undo unavailable immediately after setting items, replacement intentionally resets history. This is FIFO with LIFO undo, not arbitrary reorder or deletion. Keep separate external queue ownership if persistence needed.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/pickup-queue/demo.html)
