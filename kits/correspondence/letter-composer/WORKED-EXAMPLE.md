# Letter Composer — worked local interaction fixture

## Scenario

Integrate a temporary fictional text draft with a length budget and explicit reset. The visible ink gauge should follow actual grapheme count rather than byte length; save/send remains the host application's responsibility.

## Expected fixture behavior

Fixture: limit2, enter e+combining accent, smile emoji and x; draft retains first two graphemes, companion Separate unchanged, event count2. Disabled Clear no effect; enabled Clear emits reason=clear. Programmatically set limit3 and value '<a>' with literal text; reconnect then input Hi emits once.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Native labeled textarea, text usage output and clear button provide the same information as decorative gauge; disabled and reduced-motion styling preserved. Title, paper, editor, ink-gauge, status and reset parts permit integrations without shadow DOM coupling.
4. Exercise the documented boundary: If a combining grapheme behaves differently on an older engine, document fallback rather than treating code point count as identical to grapheme count. A reduced limit can truncate content; keep any original draft externally if required. Literal text is never rendered as HTML.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/letter-composer/demo.html)
