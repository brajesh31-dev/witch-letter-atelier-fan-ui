# Leaf Count Stepper — keyboard and accessible integration

## Native interface

Adjust a local decorative leaf motif count with an exact visual correspondence between numeric state and original vector leaf paths.

Native decrement/increment buttons support keyboard/touch and disable at boundaries or when host disabled. Visible numeric state identifies count independently of artistic motif and animation; separate instances retain independent counts.

## Interactive review

In the actual demo, test the relevant native controls using keyboard input and pointer or touch where applicable. Verify focus before and after each local operation, and ensure the textual status communicates the same state without relying on artwork, motion or color. At narrow and wide viewport widths, confirm content and controls remain reachable without unintended page overflow. Repeat with reduced motion and a separate untouched companion instance; verify the documented result and boundaries, rather than expecting animation alone to represent a state change.

For the concrete action/result scenario, see [the worked fixture](WORKED-EXAMPLE.md). These are recommended manual host checks; the component's existing browser fixtures are separately linked below and are not a blanket claim of accessibility conformance.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Local standalone demo](demo.html)
