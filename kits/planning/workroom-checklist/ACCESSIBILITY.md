# Workroom Checklist — keyboard and accessible integration

## Native interface

Model a local fictional workflow checklist whose actual task dependency graph determines which work may be completed, with cascading reopen behavior.

Native labeled task checkboxes disable blocked incomplete tasks, with visible prerequisite explanations; reset available. Keyboard activation on enabled controls, disabled host blocks actions; independent instance state. Read actual changedIds and blocked list rather than relying on checkbox decoration.

## Interactive review

In the actual demo, test the relevant native controls using keyboard input and pointer or touch where applicable. Verify focus before and after each local operation, and ensure the textual status communicates the same state without relying on artwork, motion or color. At narrow and wide viewport widths, confirm content and controls remain reachable without unintended page overflow. Repeat with reduced motion and a separate untouched companion instance; verify the documented result and boundaries, rather than expecting animation alone to represent a state change.

For the concrete action/result scenario, see [the worked fixture](WORKED-EXAMPLE.md). These are recommended manual host checks; the component's existing browser fixtures are separately linked below and are not a blanket claim of accessibility conformance.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Local standalone demo](demo.html)
