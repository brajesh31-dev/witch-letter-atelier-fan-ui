# Chapter Search

Search literal titles and excerpts, marking matches through text nodes without interpreting HTML.

## Installation and usage

[Public code-only package v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-chapter-search): `npm install @brajesh31-dev/wla-chapter-search@0.1.0 --registry=https://npm.pkg.github.com`. Exact archive SHA512 and actual public listing verified via [hosted registry run](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51785735583), [strict Pages](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51785306649) and [strict TypeScript consumer/audit](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51784884979).

```html
<script type="module" src="./index.js"></script>
<wla-chapter-search><span slot="title">Chapter Search</span></wla-chapter-search>
```

## Public contract

Up to 200 unique chapters, with titles bounded to 180 characters, excerpts to 1,000 and query to 80. Matching is literal ASCII case-insensitive (A-Z only); all other code points are compared as supplied. Titles and excerpts independently receive mark elements around nonoverlapping matches through DOM text nodes. The `matchedChapters` getter returns copied records and leaves native `Element.matches(selector)` intact. The clear action restores input focus, and event detail provides previous, query and matchedIds.

Programmatic changes are silent; user actions emit bubbling composed `wla-chapter-search-change` events. Each host owns independent state; disconnected elements remove their listeners. Values supplied by callers are rendered as literal text. Native controls provide explicit labels, visible focus and keyboard navigation; local original cream-paper styling is scoped in shadow DOM, with no remote requests. Use title slot, exposed parts and `--wla-ink` / `--wla-paper` host CSS properties for integration.

## Verification

The browser fixture exercises actual state change, two independent instances, invalid/literal data, disabled paths and reconnection. [Standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/reading-room/chapter-search/demo.html). MIT applies only to original source.
