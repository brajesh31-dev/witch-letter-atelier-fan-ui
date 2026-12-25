# Day Schedule — keyboard and accessible integration

## Native interface

Create a local fictional day plan with same-day intervals and overlap diagnostics. Total duration intentionally sums all blocks separately, so it can exceed unique covered minutes when blocks overlap.

Native labeled title/time fields, explicit Add and accessible Remove, visible validation, semantic list and status. Decorative 24h chart is supplementary. Focus recovered after remove; no calendar write or actual booking.

## Interactive review

In the actual demo, test the relevant native controls using keyboard input and pointer or touch where applicable. Verify focus before and after each local operation, and ensure the textual status communicates the same state without relying on artwork, motion or color. At narrow and wide viewport widths, confirm content and controls remain reachable without unintended page overflow. Repeat with reduced motion and a separate untouched companion instance; verify the documented result and boundaries, rather than expecting animation alone to represent a state change.

For the concrete action/result scenario, see [the worked fixture](WORKED-EXAMPLE.md). These are recommended manual host checks; the component's existing browser fixtures are separately linked below and are not a blanket claim of accessibility conformance.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/planning/day-schedule/demo.html)
