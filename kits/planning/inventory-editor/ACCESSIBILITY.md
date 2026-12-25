# Inventory Editor — keyboard and accessible integration

## Native interface

Use a semantic local inventory table for bounded fictional stock quantities. It supports per-item capacity and exact totals without updating external inventory or accepting invalid caller data partially.

Labeled native number controls and semantic table headers; limits and totals as text, decorative capacity meters duplicate information. Title/default slots, panel/table/status parts, responsive table horizontal scroll as needed.

## Interactive review

In the actual demo, test the relevant native controls using keyboard input and pointer or touch where applicable. Verify focus before and after each local operation, and ensure the textual status communicates the same state without relying on artwork, motion or color. At narrow and wide viewport widths, confirm content and controls remain reachable without unintended page overflow. Repeat with reduced motion and a separate untouched companion instance; verify the documented result and boundaries, rather than expecting animation alone to represent a state change.

For the concrete action/result scenario, see [the worked fixture](WORKED-EXAMPLE.md). These are recommended manual host checks; the component's existing browser fixtures are separately linked below and are not a blanket claim of accessibility conformance.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/planning/inventory-editor/demo.html)
