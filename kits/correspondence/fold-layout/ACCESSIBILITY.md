# Fold Layout — keyboard and accessible integration

## Native interface

Choose a decorative crease pattern and fold/unfold the original paper illustration. The component's boolean and pattern are user-selected visual state, not a physical-paper production simulator.

Labeled native radio group and aria-pressed fold button; status text states pattern/panels/folded or flat. Decorative panel transforms hidden from assistive technology; reduced-motion disables transform transitions. Title/scene/sheet/status parts.

## Interactive review

In the actual demo, test the relevant native controls using keyboard input and pointer or touch where applicable. Verify focus before and after each local operation, and ensure the textual status communicates the same state without relying on artwork, motion or color. At narrow and wide viewport widths, confirm content and controls remain reachable without unintended page overflow. Repeat with reduced motion and a separate untouched companion instance; verify the documented result and boundaries, rather than expecting animation alone to represent a state change.

For the concrete action/result scenario, see [the worked fixture](WORKED-EXAMPLE.md). These are recommended manual host checks; the component's existing browser fixtures are separately linked below and are not a blanket claim of accessibility conformance.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/fold-layout/demo.html)
