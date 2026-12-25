# Reading Bookmark — keyboard and accessible integration

## Native interface

Integrate as a temporary reader location for a fictional finite book. A saved marker and current page are distinct, so browsing elsewhere does not erase the saved page until explicit replacement/clear.

Native labeled number field, Save/Return/Clear buttons; return/clear disabled when bookmark absent. Polite status communicates page/total/bookmark independently of decorative ribbon. Use title and panel/book/ribbon/page-input/status parts; reduced motion suppresses ribbon transition.

## Interactive review

In the actual demo, test the relevant native controls using keyboard input and pointer or touch where applicable. Verify focus before and after each local operation, and ensure the textual status communicates the same state without relying on artwork, motion or color. At narrow and wide viewport widths, confirm content and controls remain reachable without unintended page overflow. Repeat with reduced motion and a separate untouched companion instance; verify the documented result and boundaries, rather than expecting animation alone to represent a state change.

For the concrete action/result scenario, see [the worked fixture](WORKED-EXAMPLE.md). These are recommended manual host checks; the component's existing browser fixtures are separately linked below and are not a blanket claim of accessibility conformance.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/reading-room/reading-bookmark/demo.html)
