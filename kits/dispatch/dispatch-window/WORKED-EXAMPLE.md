# Dispatch Window — worked local interaction fixture

## Scenario

Offer a choice between caller-defined fictional postal departures for a calendar or planning model. An unavailable departure should remain visible for context, rather than appearing as an eligible delivery.

## Expected fixture behavior

Default first instance empty, second evening. Select morning: first becomes morning, companion unchanged; event slot.time=09:00 and previous empty. Click unavailable noon: unchanged. Replace slots with a single s at 14:10, old selection clears; setting value=s checks radio silently.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Labeled native radios support normal keyboard group movement and mutual exclusion. Unavailable options remain disabled and visibly labeled, selected state is expressed in status as text, not only a moving timeline marker. Use title/default slots and rail/marker/status parts.
4. Exercise the documented boundary: If selection disappears, check the ID exists and remains available after slot replacement. Do not infer chronological ordering or reserve a real departure from text labels; this is local data. Distinct instances must receive their own state updates.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/dispatch-window/demo.html)
