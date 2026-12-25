# Annotation List — worked local interaction fixture

## Scenario

Embed a finite local margin-note list in a fictional reader, with editing operations that preserve identity instead of making a new row every time. The host owns any actual document persistence.

## Expected fixture behavior

Fixture submit ' First note '→trimmed, companion0. Edit first ID to literal '<img>' retains ID and emits edit; remove→empty. Disabled submission blocked. Set existing note-1, add New creates distinct ID, reconnect and add Reconnected emits once.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Labeled native textarea, explicit Add/Save, Edit/Remove and Cancel; semantic list and focus restoration to editor or remaining control. Literal notes cannot create markup. Use text feedback and keep keyboard entry independent of decoration.
4. Exercise the documented boundary: If an edit is unexpectedly added, inspect whether the editor is in edit mode and original ID exists. Caller data is finite and validated; don't rely on array mutation or imply remote storage. Invalid/empty notes require correction.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/reading-room/annotation-list/demo.html)
