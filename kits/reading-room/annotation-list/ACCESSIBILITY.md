# Annotation List — keyboard and accessible integration

## Native interface

Embed a finite local margin-note list in a fictional reader, with editing operations that preserve identity instead of making a new row every time. The host owns any actual document persistence.

Labeled native textarea, explicit Add/Save, Edit/Remove and Cancel; semantic list and focus restoration to editor or remaining control. Literal notes cannot create markup. Use text feedback and keep keyboard entry independent of decoration.

## Interactive review

In the actual demo, test the relevant native controls using keyboard input and pointer or touch where applicable. Verify focus before and after each local operation, and ensure the textual status communicates the same state without relying on artwork, motion or color. At narrow and wide viewport widths, confirm content and controls remain reachable without unintended page overflow. Repeat with reduced motion and a separate untouched companion instance; verify the documented result and boundaries, rather than expecting animation alone to represent a state change.

For the concrete action/result scenario, see [the worked fixture](WORKED-EXAMPLE.md). These are recommended manual host checks; the component's existing browser fixtures are separately linked below and are not a blanket claim of accessibility conformance.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/reading-room/annotation-list/demo.html)
