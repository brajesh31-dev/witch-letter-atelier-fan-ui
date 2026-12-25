# Motif Favorites — worked local interaction fixture

## Scenario

Create a local collection of favorite decorative motif samples and inspect just the bookmarked set without modifying the original catalog.

## Expected fixture behavior

Fixture: bookmark leaf and star, companion none; favorites-only shows2; remove leaf→star and focus filter; clear empty; replace literal <img>/<svg> motif and set x silently; disabled clear ignored; reconnect clear sixth event.

This describes expected behavior from the reviewed source and its existing fixture. It does not assert an independent additional browser test or external service result.

## Run and compare

1. Start from a fresh mounted element; use the [exact installation](INSTALLATION.md) and [public API](API-STATE.md).
2. Apply the actions from the fixture in their stated order. Compare the actual textual output and public property values at each step.
3. Repeat the relevant accessible action: Native motif buttons and filter/clear controls expose local choices. Removing visible favorite in filtered mode restores focus to filter if removed button disappears. Text labels accompany decorative symbols; disabled blocks user action, independent instances.
4. Exercise the documented boundary: Favorites are local IDs, not uploaded images or durable external bookmarks. Source order is preserved rather than click order. Changing catalog may invalidate favorites; host should persist state externally if needed. Literal strings safe-rendered.
5. Keep a second independent element mounted, and confirm only the intended element changes. If the source checkout is available, serve and load [test.html](test.html) to inspect the existing browser fixtures. The GitHub Packages archive omits source fixtures and HTML demos.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Local standalone demo](demo.html)
