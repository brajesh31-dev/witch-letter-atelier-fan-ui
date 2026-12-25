# Letter Composer — keyboard and accessible integration

## Native interface

Integrate a temporary fictional text draft with a length budget and explicit reset. The visible ink gauge should follow actual grapheme count rather than byte length; save/send remains the host application's responsibility.

Native labeled textarea, text usage output and clear button provide the same information as decorative gauge; disabled and reduced-motion styling preserved. Title, paper, editor, ink-gauge, status and reset parts permit integrations without shadow DOM coupling.

## Interactive review

In the actual demo, test the relevant native controls using keyboard input and pointer or touch where applicable. Verify focus before and after each local operation, and ensure the textual status communicates the same state without relying on artwork, motion or color. At narrow and wide viewport widths, confirm content and controls remain reachable without unintended page overflow. Repeat with reduced motion and a separate untouched companion instance; verify the documented result and boundaries, rather than expecting animation alone to represent a state change.

For the concrete action/result scenario, see [the worked fixture](WORKED-EXAMPLE.md). These are recommended manual host checks; the component's existing browser fixtures are separately linked below and are not a blanket claim of accessibility conformance.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/letter-composer/demo.html)
