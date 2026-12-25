# Passage Checklist — worked local interaction fixture

## Scenario

Track fictional required and optional reading passages as separate categories so optional reading never inflates required completion.

## Expected fixture behavior

Fixture: margin optional done1, requiredDone0/progress0 and companion empty; opening/archive required2/progress2; replace literal title/text and complete x silently; disabled reset ignored; reconnect reset clears with focus first input, fourth event.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Native labeled reading checkboxes and reset button; reset focuses first reading checkbox. Required/optional labels and progress text convey actual state independent of art or color. Disabled blocks changes, separate instance state.
4. Exercise the documented boundary: Completed means caller-local checkbox state, not proof of comprehension. Optional done count should not be merged into required progress; handle zero required as explicit empty rather than divide by zero. Caller supplies authorized literal excerpts and durable tracking externally; no document fetching.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Local standalone demo](demo.html)
