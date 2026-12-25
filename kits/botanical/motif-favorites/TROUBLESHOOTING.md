# Motif Favorites — troubleshooting and scope boundaries

## Distinguish expected state from a defect

Favorites are local IDs, not uploaded images or durable external bookmarks. Source order is preserved rather than click order. Changing catalog may invalidate favorites; host should persist state externally if needed. Literal strings safe-rendered.

## Reproduce with the public contract

catalog≤60 unique IDs, literal labels/symbols; favorites known IDs in source order; favoritesOnly boolean; read-only visibleMotifs copied records. User toggle/view/clear emits wla-motif-favorites-change action,id,favorites,favoritesOnly; assignments silent.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-motif-favorites` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Local standalone demo](demo.html)
