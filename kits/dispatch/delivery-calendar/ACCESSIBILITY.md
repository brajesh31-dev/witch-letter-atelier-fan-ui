# Delivery Calendar — keyboard and accessible integration

## Native interface

Select a caller-provided available fictional delivery date in an actual month grid. Calendar navigation and chosen date are independent; no schedule is sent or reservation made.

Native previous/next month buttons, calendar table headers and date buttons named with availability. Focus restored to selected button, status counts available dates. Unavailable days remain visible and disabled; month navigation separate from selecting.

## Interactive review

In the actual demo, test the relevant native controls using keyboard input and pointer or touch where applicable. Verify focus before and after each local operation, and ensure the textual status communicates the same state without relying on artwork, motion or color. At narrow and wide viewport widths, confirm content and controls remain reachable without unintended page overflow. Repeat with reduced motion and a separate untouched companion instance; verify the documented result and boundaries, rather than expecting animation alone to represent a state change.

For the concrete action/result scenario, see [the worked fixture](WORKED-EXAMPLE.md). These are recommended manual host checks; the component's existing browser fixtures are separately linked below and are not a blanket claim of accessibility conformance.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/delivery-calendar/demo.html)
