# Route Map — keyboard and accessible integration

## Native interface

Inspect direct relationships among supplied fictional route nodes. Selecting a node highlights only edges immediately incident to that node; this is a graph explorer, not shortest-path navigation or travel directions.

Map node buttons and full-name list synchronize so pointer graphic is optional; visible active edges, selected labels and neighbor summary convey same state textually. Keyboard-native list access, preserve focus/disabled semantics and literal labels.

## Interactive review

In the actual demo, test the relevant native controls using keyboard input and pointer or touch where applicable. Verify focus before and after each local operation, and ensure the textual status communicates the same state without relying on artwork, motion or color. At narrow and wide viewport widths, confirm content and controls remain reachable without unintended page overflow. Repeat with reduced motion and a separate untouched companion instance; verify the documented result and boundaries, rather than expecting animation alone to represent a state change.

For the concrete action/result scenario, see [the worked fixture](WORKED-EXAMPLE.md). These are recommended manual host checks; the component's existing browser fixtures are separately linked below and are not a blanket claim of accessibility conformance.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/route-map/demo.html)
