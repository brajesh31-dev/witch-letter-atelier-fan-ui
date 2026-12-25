# Chapter Search — worked local interaction fixture

## Scenario

Find fictional supplied chapter titles/excerpts and inspect highlighted literal matches without running regular expressions or fetching book data.

## Expected fixture behavior

Fixture: PAPER matches3 and actual mark paper, companion empty query; keeper matches archive; replace title <img>/excerpt <script> text, query <script> creates literal mark silently; disabled clear ignored; reconnect clears and focuses input.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Labeled native search field and clear button; clear restores input focus. Results remain readable text with semantic mark tags, do not rely solely on highlight color. Disabled blocks user updates, independent state.
4. Exercise the documented boundary: Do not assume Unicode locale folding, regex, stemming or fuzzy search; only literal ASCII case normalization is documented. Caller supplies chapters; no external fetching. HTML-looking query/content rendered as text nodes, not markup.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Local standalone demo](demo.html)
