# Catalog Breadcrumbs — keyboard and accessible integration

## Native interface

Navigate a caller-supplied fictional folder hierarchy and backtrack to ancestors without changing browser location. The component exposes actual path through validated parent-child edges rather than a textual breadcrumb guess.

Named native breadcrumb and child buttons, current folder heading receives focus when backtracking/descending; readable path/child count. Literal labels and explicit hierarchy, no color-only navigation.

## Interactive review

In the actual demo, test the relevant native controls using keyboard input and pointer or touch where applicable. Verify focus before and after each local operation, and ensure the textual status communicates the same state without relying on artwork, motion or color. At narrow and wide viewport widths, confirm content and controls remain reachable without unintended page overflow. Repeat with reduced motion and a separate untouched companion instance; verify the documented result and boundaries, rather than expecting animation alone to represent a state change.

For the concrete action/result scenario, see [the worked fixture](WORKED-EXAMPLE.md). These are recommended manual host checks; the component's existing browser fixtures are separately linked below and are not a blanket claim of accessibility conformance.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/catalog-breadcrumbs/demo.html)
