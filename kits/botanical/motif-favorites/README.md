# Motif Favorites

Bookmark caller-supplied fictional motifs and switch to a favorites-only view without changing source order.

## Installation and usage

[Public code-only package v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-motif-favorites): `npm install @brajesh31-dev/wla-motif-favorites@0.1.0 --registry=https://npm.pkg.github.com`. Exact archive SHA512 and actual public listing verified via [hosted registry run](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51785735583), [strict Pages](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51785306649) and [strict TypeScript consumer/audit](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51784884979).

```html
<script type="module" src="./index.js"></script>
<wla-motif-favorites><span slot="title">Motif Favorites</span></wla-motif-favorites>
```

## Public contract

Catalog accepts up to 60 unique IDs, literal labels and symbols. Favorites is a list of known IDs in source order, not a modified catalog. Favorites-only view filters without altering records; visibleMotifs returns copied records. Removing a visible favorite while in filtered mode returns focus to the filter when its button disappears. Event detail includes action, id, favorites and favoritesOnly. All state is local and no remote image or storage is used.

Programmatic changes are silent; user actions emit bubbling composed `wla-motif-favorites-change` events. Each host owns independent state; disconnected elements remove their listeners. Values supplied by callers are rendered as literal text. Native controls provide explicit labels, visible focus and keyboard navigation; local original cream-paper styling is scoped in shadow DOM, with no remote requests. Use title slot, exposed parts and `--wla-ink` / `--wla-paper` host CSS properties for integration.

## Verification

The browser fixture exercises actual state change, two independent instances, invalid/literal data, disabled paths and reconnection. [Standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/motif-favorites/demo.html). MIT applies only to original source.
