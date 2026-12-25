# Workroom Board — worked local interaction fixture

## Scenario

Display a caller-owned task board of fictional local work, with explicit lane movement using each card's native status select. The board visualizes supplied tasks rather than authorizing server-side changes.

## Expected fixture behavior

Fixture task ink starts waiting in both. Change first select to active; companion stays waiting, event previous=waiting and task.id=ink; focus on new ink select. Disabled move blocked. Replace with x and literal label; invalid unknown status throws; reconnect and choose done emits once.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Each card uses a named native select, all three lanes have text labels/counts, and focus returns to same card after movement. Title/default slots, panel/board/status parts; reduced-motion removes arrival animation. No need to drag for accessibility.
4. Exercise the documented boundary: Unknown status, duplicate or missing ID is caller error; validate before changing board. If status change was assigned programmatically, listeners are not notified as though user action occurred. Do not use local board as proof of actual task completion elsewhere.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/planning/workroom-board/demo.html)
