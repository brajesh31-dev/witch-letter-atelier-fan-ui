# Parcel Dimensions — worked local interaction fixture

## Scenario

Use in a local fictional geometry exercise or parcel design sketch to edit three dimensions and inspect actual volume when switching units. No shipping quote or real parcel operations.

## Expected fixture behavior

Fixture default1000 cm³; edit length30 and Apply→1500, companion1000. Change unit in→volume×2.54³≈1500, event reason unit. Negative triple throws; disabled selector ignored; reconnect change cm restores≈1500 and one event.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Native labeled unit select, length/width/height inputs and Apply button; text unit and volume output independent of any box art. Keep visible focus, readable superscript/unit label. Title/panel/status parts.
4. Exercise the documented boundary: If unit switch changes numerical volume, the physical volume is equivalent by conversion (2.54 cm per inch). Invalid/negative dimensions reject rather than replacing triple. No mass, shipping tariff or physical packing advice is supplied.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/parcel-dimensions/demo.html)
