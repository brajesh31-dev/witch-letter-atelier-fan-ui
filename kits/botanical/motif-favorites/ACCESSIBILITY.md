# Motif Favorites — keyboard and accessible integration

## Native interface

Create a local collection of favorite decorative motif samples and inspect just the bookmarked set without modifying the original catalog.

Native motif buttons and filter/clear controls expose local choices. Removing visible favorite in filtered mode restores focus to filter if removed button disappears. Text labels accompany decorative symbols; disabled blocks user action, independent instances.

## Interactive review

In the actual demo, test the relevant native controls using keyboard input and pointer or touch where applicable. Verify focus before and after each local operation, and ensure the textual status communicates the same state without relying on artwork, motion or color. At narrow and wide viewport widths, confirm content and controls remain reachable without unintended page overflow. Repeat with reduced motion and a separate untouched companion instance; verify the documented result and boundaries, rather than expecting animation alone to represent a state change.

For the concrete action/result scenario, see [the worked fixture](WORKED-EXAMPLE.md). These are recommended manual host checks; the component's existing browser fixtures are separately linked below and are not a blanket claim of accessibility conformance.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Local standalone demo](demo.html)
