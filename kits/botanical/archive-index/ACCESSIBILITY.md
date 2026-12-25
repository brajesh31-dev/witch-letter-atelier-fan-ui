# Archive Index — keyboard and accessible integration

## Native interface

Embed a small textual motif catalog in stationery/editorial tooling. Filtering is separate from selection so an existing motif can remain chosen even when its result disappears temporarily.

Native search field and labeled radio options provide direct keyboard interaction. Count and selected state remain text; color is supplementary. Title/filter/result/choices/status parts permit skin customization while preserving information when filtered or reduced motion is on.

## Interactive review

In the actual demo, test the relevant native controls using keyboard input and pointer or touch where applicable. Verify focus before and after each local operation, and ensure the textual status communicates the same state without relying on artwork, motion or color. At narrow and wide viewport widths, confirm content and controls remain reachable without unintended page overflow. Repeat with reduced motion and a separate untouched companion instance; verify the documented result and boundaries, rather than expecting animation alone to represent a state change.

For the concrete action/result scenario, see [the worked fixture](WORKED-EXAMPLE.md). These are recommended manual host checks; the component's existing browser fixtures are separately linked below and are not a blanket claim of accessibility conformance.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/archive-index/demo.html)
