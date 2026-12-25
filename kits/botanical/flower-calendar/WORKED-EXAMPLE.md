# Flower Calendar — worked local interaction fixture

## Scenario

Browse caller-defined decorative botanical month cards as a seasonal stationery palette, not horticultural advice.

## Expected fixture behavior

Fixture: January previous→December Winter blue, companion January; next wraps January; choose June Rose paper/focus June; assign literal <img> label silently; incomplete array rejected; disabled next ignored; reconnect next July.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Native month and step buttons, direct month selection restores focus. Textual label/note accompany color decoration. Disabled blocks user selection, independent month per instance.
4. Exercise the documented boundary: Partial year record assignment rejects; provide all12. Decorative month labels do not imply growing conditions, weather data, date scheduling or live forecasts. Assign updated calendar array silently and inspect entry.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/flower-calendar/demo.html)
