# Reading Drawer — worked local interaction fixture

## Scenario

Open one caller-supplied fictional note inside a native modal drawer; the component distinguishes showing a known record from selecting or editing it. Useful for independent details panels.

## Expected fixture behavior

Fixture click garden note opens :modal, selected garden, companion closed. Close restores exact garden button. Assign x with literal title/text, show(x) silent success. Cancel event closes with user event; disabled show false. Reconnect click x opens; close() silent.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Native dialog/modal focus semantics with named trigger/Close and Escape; on close restore trigger. Independent companion remains closed. Maintain title/status parts and no animation-dependent navigation.
4. Exercise the documented boundary: Detached or disabled show returns false; mount and enable first. `show`/`close` methods silent; if callers need user events they must integrate own state transition. Avoid displaying protected or real private notes.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/reading-room/reading-drawer/demo.html)
