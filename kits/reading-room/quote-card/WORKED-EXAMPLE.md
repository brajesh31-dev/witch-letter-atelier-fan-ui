# Quote Card — worked local interaction fixture

## Scenario

Choose a caller-supplied short fictional or authorized excerpt for a reading card, with explicit source caption.

## Expected fixture behavior

Fixture: choose garden shows Original fictional garden note while companion paper; replace literal <img>/<script> selects x silently; empty→quote null/disabled select; replacement x/y, disabled y ignored; reconnect y succeeds.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Labeled native select and semantic blockquote/figcaption expose excerpt and attribution. Literal text means markup-like source safe-rendered; disabled blocks selecting. Companion instance independent.
4. Exercise the documented boundary: Default prose original fictional sample; host is responsible for supplying excerpt rights and correct attribution. No external source fetch, copying or verification of citation. Empty array means no selection, not network error.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/reading-room/quote-card/demo.html)
