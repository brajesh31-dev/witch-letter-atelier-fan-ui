# Workroom Checklist — troubleshooting and scope boundaries

## Distinguish expected state from a defect

This is local dependency logic, not workflow automation or external project task completion. Reopening can change several IDs; persist actual completed set atomically. Cycles, unknown prerequisites or incomplete programmatic closures reject, leaving previous state intact.

## Reproduce with the public contract

tasks≤100 unique IDs,label, requires unique known IDs; cyclic or unknown dependencies reject atomically. completed must satisfy full dependency closure; blocked lists IDs missing prerequisites. Checking allowed after required IDs completed; reopening prerequisite cascades dependents while preserving unrelated work. User changes emit wla-workroom-checklist-change with all actual changedIds; assignments silent.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-workroom-checklist` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Local standalone demo](demo.html)
