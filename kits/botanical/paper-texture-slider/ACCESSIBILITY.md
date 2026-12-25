# Paper Texture Slider — keyboard and accessible integration

## Native interface

Adjust an original cream-paper CSS cross-grain preview for a fictional stationery design, keeping decorative intensity explicit rather than simulating material properties.

Native range with percentage text exposes actual value to assistive technology; focus visible, reset button keyboard-operable, reduced motion supported. Disabled blocks user adjustment and instances independent. Skin with --wla-ink/--wla-paper and title slot.

## Interactive review

In the actual demo, test the relevant native controls using keyboard input and pointer or touch where applicable. Verify focus before and after each local operation, and ensure the textual status communicates the same state without relying on artwork, motion or color. At narrow and wide viewport widths, confirm content and controls remain reachable without unintended page overflow. Repeat with reduced motion and a separate untouched companion instance; verify the documented result and boundaries, rather than expecting animation alone to represent a state change.

For the concrete action/result scenario, see [the worked fixture](WORKED-EXAMPLE.md). These are recommended manual host checks; the component's existing browser fixtures are separately linked below and are not a blanket claim of accessibility conformance.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/paper-texture-slider/demo.html)
