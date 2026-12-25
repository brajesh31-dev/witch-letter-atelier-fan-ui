# Archive Search Tokens — API and state

## Context and public behavior

Build a local archive filter with independently removable terms; useful for searchable herbarium labels without a remote search backend.

items accepts up to 500 unique records with title and ≤30 tags; tokens at most 12 unique nonempty NFKC-normalized case-insensitive terms. matchedItems is read-only AND intersection across title/tag substrings. User add/remove/clear emits wla-search-tokens-change with previous,tokens,matching IDs,action.

## Native API compatibility

Corrected v0.2.0 replaces the historical v0.1.0 result getter `matches` with `matchedItems`, restoring native DOM `Element.matches(selector)`. The component event payload and selection/filter semantics are unchanged. Historical v0.1.0 remains immutable; update public getter usage for the corrected version. The event detail field `matches` remains a list of matching IDs; only the host getter changes.

## Exact typed surface

The module registers `wla-archive-search-tokens`. The typed declarations in the reviewed source describe the public data and events:

```ts
export interface TokenArchiveItem {id:string;title:string;tags:string[]}
export declare class WlaArchiveSearchTokens extends HTMLElement { items:TokenArchiveItem[]; tokens:string[]; readonly matchedItems:TokenArchiveItem[]; disabled:boolean; }
declare global { interface HTMLElementTagNameMap { "wla-archive-search-tokens": WlaArchiveSearchTokens } }
```


## Host integration

Use public properties rather than mutating private shadow DOM or getter results. Keep actual business persistence or external actions within the host; this component operates on local supplied data. State and events are independent per mounted instance. Read the normalized state after assignments, and ensure listeners handle the documented user event semantics rather than presuming identical programmatic behavior.

## Boundary scenario

Fixture: Green→fern,mint; paper narrows to fern; GREEN duplicate no event; removing paper restores two and focuses input; replace title containing green and literal <img>, no markup; disabled suppresses add; reconnect and clear.

[Source guide](README.md) · [Types](index.d.ts) · [Local browser fixture](test.html) · [Live standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/archive-search-tokens/demo.html) · [Install](INSTALLATION.md) · [Troubleshooting](TROUBLESHOOTING.md)
