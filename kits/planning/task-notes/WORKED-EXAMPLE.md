# Task Notes — worked local interaction fixture

## Scenario

Organize local task-specific notes and preserve unfinished composer drafts when switching contexts instead of accidentally moving text to another task.

## Expected fixture behavior

Fixture: type draft fold, choose file→empty composer; add literal <img> to file while companion empty; fold restores draft and no saved notes; file remove clears saved note; disabled add ignored; reconnect add after reconnect succeeds with sixth event.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Native select, labeled textarea and add/remove buttons provide keyboard/touch operation. Focus returns to composer after add/remove. Distinct task labels and literal notes communicate scope; disabled blocks edits; independent instances.
4. Exercise the documented boundary: A draft is not a saved note; switching task retains unsent text for its original task. Programmatic replacement can prune absent-task notes, so host should reconcile a durable data source separately. No message send, actual external storage or synchronization.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Local standalone demo](demo.html)
