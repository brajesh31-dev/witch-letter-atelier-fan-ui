# Route Sequence — keyboard and accessible integration

## Native interface

Use an ordered stop list for a fictional envelope itinerary or any local sequence where changing rank should be explicit and reversible by another arrow move. No geographic routing or dispatch service is implied.

Stable stop IDs, native named up/down controls, disabled boundaries, and focus restoration to available control for moved stop. Number marks/route decoration redundant with logical order. Title/default slots and route/panel/status parts; reduced-motion suppresses arrival animation.

## Interactive review

In the actual demo, test the relevant native controls using keyboard input and pointer or touch where applicable. Verify focus before and after each local operation, and ensure the textual status communicates the same state without relying on artwork, motion or color. At narrow and wide viewport widths, confirm content and controls remain reachable without unintended page overflow. Repeat with reduced motion and a separate untouched companion instance; verify the documented result and boundaries, rather than expecting animation alone to represent a state change.

For the concrete action/result scenario, see [the worked fixture](WORKED-EXAMPLE.md). These are recommended manual host checks; the component's existing browser fixtures are separately linked below and are not a blanket claim of accessibility conformance.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/route-sequence/demo.html)
