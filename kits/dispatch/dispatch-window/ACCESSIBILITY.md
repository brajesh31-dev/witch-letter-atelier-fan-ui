# Dispatch Window — keyboard and accessible integration

## Native interface

Offer a choice between caller-defined fictional postal departures for a calendar or planning model. An unavailable departure should remain visible for context, rather than appearing as an eligible delivery.

Labeled native radios support normal keyboard group movement and mutual exclusion. Unavailable options remain disabled and visibly labeled, selected state is expressed in status as text, not only a moving timeline marker. Use title/default slots and rail/marker/status parts.

## Interactive review

In the actual demo, test the relevant native controls using keyboard input and pointer or touch where applicable. Verify focus before and after each local operation, and ensure the textual status communicates the same state without relying on artwork, motion or color. At narrow and wide viewport widths, confirm content and controls remain reachable without unintended page overflow. Repeat with reduced motion and a separate untouched companion instance; verify the documented result and boundaries, rather than expecting animation alone to represent a state change.

For the concrete action/result scenario, see [the worked fixture](WORKED-EXAMPLE.md). These are recommended manual host checks; the component's existing browser fixtures are separately linked below and are not a blanket claim of accessibility conformance.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/dispatch-window/demo.html)
