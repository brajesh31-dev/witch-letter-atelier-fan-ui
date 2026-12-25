# Date Range — keyboard and accessible integration

## Native interface

Use for an inclusive fictional date interval and explicit missing/reversed state, not appointments or reservations. It demonstrates calendar arithmetic rather than elapsed local clock hours.

Native labeled date controls; reversed pair sets aria-invalid. Status describes error or exact number of days; decorative strip shows at most14 squares and explains clipping. Title/start-input/end-input/calendar-strip/status parts. No reliance on color or animation.

## Interactive review

In the actual demo, test the relevant native controls using keyboard input and pointer or touch where applicable. Verify focus before and after each local operation, and ensure the textual status communicates the same state without relying on artwork, motion or color. At narrow and wide viewport widths, confirm content and controls remain reachable without unintended page overflow. Repeat with reduced motion and a separate untouched companion instance; verify the documented result and boundaries, rather than expecting animation alone to represent a state change.

For the concrete action/result scenario, see [the worked fixture](WORKED-EXAMPLE.md). These are recommended manual host checks; the component's existing browser fixtures are separately linked below and are not a blanket claim of accessibility conformance.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/planning/date-range/demo.html)
