# Stage History — worked local interaction fixture

## Scenario

Use to teach reversible local state-machine history in a fictional workroom process. Applying a new stage after undo deliberately branches from the cursor by discarding the future path.

## Expected fixture behavior

Fixture Draft→Review→Filed, companion Draft; index2. Undo Review, redo Filed. Undo then apply Draft→Draft,Review,Draft and redo disabled. Replace stages with literal markup plus Next resets history; reconnect Apply Next emits one event.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Native labeled stage select, Apply/Undo/Redo with correct disabled bounds, semantic ordered list with aria-current=step and redoable labels. Title, history and status parts; visual trail supplementary.
4. Exercise the documented boundary: If redo becomes unavailable after Apply, the future branch was intentionally dropped. Replacing stage definitions resets history rather than translating old strings. No remote state transitions or external workboard actions.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/planning/stage-history/demo.html)
