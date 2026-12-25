# Slot Capacity Meter — keyboard and accessible integration

## Native interface

Allocate fictional botanical storage units to individually capacity-limited slots while keeping local totals consistent with each slot's actual occupancy.

Native progress per slot exposes actual occupied/capacity labels; Allocate/Remove buttons disable at corresponding bounds or when component disabled. Focus returns to same enabled action or sibling; numeric labels accompany meter graphics. Each instance independent.

## Interactive review

In the actual demo, test the relevant native controls using keyboard input and pointer or touch where applicable. Verify focus before and after each local operation, and ensure the textual status communicates the same state without relying on artwork, motion or color. At narrow and wide viewport widths, confirm content and controls remain reachable without unintended page overflow. Repeat with reduced motion and a separate untouched companion instance; verify the documented result and boundaries, rather than expecting animation alone to represent a state change.

For the concrete action/result scenario, see [the worked fixture](WORKED-EXAMPLE.md). These are recommended manual host checks; the component's existing browser fixtures are separately linked below and are not a blanket claim of accessibility conformance.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Local standalone demo](demo.html)
