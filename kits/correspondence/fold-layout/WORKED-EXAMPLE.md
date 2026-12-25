# Fold Layout — worked local interaction fixture

## Scenario

Choose a decorative crease pattern and fold/unfold the original paper illustration. The component's boolean and pattern are user-selected visual state, not a physical-paper production simulator.

## Expected fixture behavior

Fixture first half2 panels, second tri3. Click Fold→first folded CSS class and event; companion flat. Choose accordion→4 and flat, action=pattern. Program bad→half silently; disabled fold ignored; reconnect then fold yields one event.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Labeled native radio group and aria-pressed fold button; status text states pattern/panels/folded or flat. Decorative panel transforms hidden from assistive technology; reduced-motion disables transform transitions. Title/scene/sheet/status parts.
4. Exercise the documented boundary: If pattern change unfolds sheet, that's defined behavior preventing stale fold state. Do not use animation dimensions as precise folding instructions. Invalid pattern resets half; preserve caller configuration outside if needed.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/fold-layout/demo.html)
