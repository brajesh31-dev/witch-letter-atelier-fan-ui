# Batch Selector — worked local interaction fixture

## Scenario

Select a bounded fictional dispatch batch from eligible parcels and calculate exact selected weight without dispatching or charging anything.

## Expected fixture behavior

Fixture: bulk selects garden,archive→120g while paper and hold disabled, companion empty; uncheck garden/check paper→archive,paper 230g; limit1 trims archive80g silently; selecting hold rejects; disabled clear ignored; reconnect clear0g fourth event.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Native labeled checkboxes and bulk select/clear buttons, held records disabled and unselected eligible choices disabled at cap. Text count/weight communicates selection beyond decoration. Disabled blocks user operations, per-instance selection independent.
4. Exercise the documented boundary: Selected weight is not a shipping quote or carrier limit. Reducing limit can silently prune selection, so read selected after assignment. Held records reject atomic assignment even if below cap. Host owns any real dispatch flow or persistence.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Local standalone demo](demo.html)
