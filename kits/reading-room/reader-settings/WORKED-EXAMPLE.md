# Reader Settings — worked local interaction fixture

## Scenario

Use in a reader preferences panel to preview typography in one local instance. Changes to sample font size, line height and spacing should not globally modify the application.

## Expected fixture behavior

Fixture font22→companion16, event field fontSize. Spacing1.25 applies --tracking 1.25px; face mono. Set font999,lineHeight100,bad face→28/120/serif silently. Disabled ignored, Reset→16 spacing0, reconnect lineHeight180 one event.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Labeled native ranges/select, summary text values, clear Reset. Keep the preview area separate from settings controls; keyboard handles adjust values. Set contrast/readability in consuming theme, not only typography.
4. Exercise the documented boundary: If a requested value is rounded/clamped, read normalized settings rather than original raw input. Invalid face falls back serif; partial changes should be checked against actual returned full config. No persistence or global style changes.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/reading-room/reader-settings/demo.html)
