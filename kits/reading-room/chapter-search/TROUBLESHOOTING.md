# Chapter Search — troubleshooting and scope boundaries

## Distinguish expected state from a defect

Do not assume Unicode locale folding, regex, stemming or fuzzy search; only literal ASCII case normalization is documented. Caller supplies chapters; no external fetching. HTML-looking query/content rendered as text nodes, not markup.

## Reproduce with the public contract

chapters≤200 unique IDs/title≤180/excerpt≤1000, query≤80. Match literal ASCII A–Z case-insensitive, all other code points compared as supplied. Titles/excerpts get mark elements around nonoverlapping matches via DOM text nodes; matchedChapters copied records. User input/clear emits wla-chapter-search-change previous,query,matchedIds.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-chapter-search` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Local standalone demo](demo.html)
