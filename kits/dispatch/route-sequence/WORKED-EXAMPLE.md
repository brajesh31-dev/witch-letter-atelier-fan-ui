# Route Sequence — worked local interaction fixture

## Scenario

Use an ordered stop list for a fictional envelope itinerary or any local sequence where changing rank should be explicit and reversible by another arrow move. No geographic routing or dispatch service is implied.

## Expected fixture behavior

Fixture begins desk,gate,post. Desk up disabled; desk down produces gate,desk,post while companion remains desk first. Event from0 to1, focus remains a desk control. Disabled user move produces no event. Replace with x/y and literal markup label; reconnect then x down yields one additional event.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Stable stop IDs, native named up/down controls, disabled boundaries, and focus restoration to available control for moved stop. Number marks/route decoration redundant with logical order. Title/default slots and route/panel/status parts; reduced-motion suppresses arrival animation.
4. Exercise the documented boundary: When a boundary arrow is disabled, move in the other valid direction. For a rejected replacement check duplicate or empty IDs. Do not persist array order by mutating getter output; assign validated input or listen to user change event.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/route-sequence/demo.html)
