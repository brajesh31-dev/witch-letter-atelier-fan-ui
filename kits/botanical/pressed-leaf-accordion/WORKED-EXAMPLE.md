# Pressed Leaf Accordion — worked local interaction fixture

## Scenario

Display a local set of botanical archive entries where readers can inspect one folded specimen note at a time.

## Expected fixture behavior

Fixture: open fern while companion null; mint opens single region and fern aria-expanded false; ArrowDown focuses rose but mint stays open; replace literal <img>/<script> clears open silently; disabled blocks x; reconnect x opens.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Native header buttons expose aria-expanded; ArrowUp/Down and Home/End move focus without opening; Enter/Space use native activation. Hidden details excluded from visual reading. Disabled prevents toggling; independent instance state.
4. Exercise the documented boundary: Unknown open ID invalid; caller must use declared IDs. Focused header and open content may differ because navigation does not select; read open for actual state. Literal text only, no remote botanical records.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/pressed-leaf-accordion/demo.html)
