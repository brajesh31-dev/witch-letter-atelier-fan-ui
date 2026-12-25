# Herbarium Tag Builder — worked local interaction fixture

## Scenario

Use for a bounded set of local stationery descriptors, not real botanical identification. A user can add/remove normalized tags and the application can derive a separate saved catalog.

## Expected fixture behavior

Fixture add ' pressed leaves '→pressed leaves, companion empty. Add uppercase duplicate→unchanged/event count1. Add '<img>' literal, remove first→only '<img>' and focus button. Program assign25 tags→20 silently; reconnect and add Next after Start→two tags.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Labeled input, add and explicit remove buttons provide direct keyboard use. Focus recovers on removal, count visible as text. Output labels are literal; no color/ornament required to distinguish membership.
4. Exercise the documented boundary: If an apparently different tag is rejected, compare normalized case/Unicode form and whitespace. Programmatic arrays over20 are normalized rather than creating extra visible tags. No external persistence or lookup.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/herbarium-tag-builder/demo.html)
