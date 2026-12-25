# Archive Search Tokens — troubleshooting and scope boundaries

## Distinguish expected state from a defect

Token duplicates are ignored; check normalized strings and AND rather than OR semantics when results disappear. Replacement items recalculate matching silently. Full title is matched, not merely preview; literal user text is safe-rendered.

## Reproduce with the public contract

items accepts up to 500 unique records with title and ≤30 tags; tokens at most 12 unique nonempty NFKC-normalized case-insensitive terms. matchedItems is read-only AND intersection across title/tag substrings. User add/remove/clear emits wla-search-tokens-change with previous,tokens,matching IDs,action.

Open the smallest local demo and verify the [worked fixture](WORKED-EXAMPLE.md). Confirm that the exact `wla-archive-search-tokens` element is registered and imports the correct version, then check the normalized public state and native user interaction in isolation. A property change and a user action can have different event behavior; the [typed contract](API-STATE.md) gives the supported fields.

Report reproducible actual/expected output, initial properties, exact keyboard or pointer action, viewport and browser, reduced motion setting, and whether the companion instance changed. Use fictional test data and omit any real personal information or credentials from public reports.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/archive-search-tokens/demo.html)
