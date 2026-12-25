# Catalog Breadcrumbs

Browse caller-supplied nested catalog tree and backtrack to a selected ancestor.

## Install and use

[Public code-only package v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-catalog-breadcrumbs): `npm install @brajesh31-dev/wla-catalog-breadcrumbs@0.1.0 --registry=https://npm.pkg.github.com`. Publication and unauthenticated package listing confirmed. [Hosted package verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51763110609); [live Pages verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51763085688).

```html
<script type="module" src="./index.js"></script>
<wla-catalog-breadcrumbs><span slot="title">Catalog Breadcrumbs</span></wla-catalog-breadcrumbs>
```

## Public contract

Tree supports 300 unique-ID nodes and depth up to 12. Path must start at root and traverse actual parent-child edges. Assigning a tree resets to root. Click child to descend or ancestor to backtrack; focus moves to current folder heading. User emits wla-catalog-path-change with previous, path and current.

Programmatic assignments are silent; user events bubble and are composed. Disabled state prevents user changes. Every instance owns independent state; listeners are removed on disconnect. Native controls have explicit labels and visible focus; reduced motion disables decorative animation. Supplied values are displayed as text, never markup. No remote services are called. Cream paper with vermilion and sage details is original. The title slot and panel/status parts allow contextual styling.

## Verification

The hosted browser fixture exercises actual interactions, safe state handling, disabled behavior, reconnect, and isolated companion components. A dual-instance demo is available at [Pages](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/catalog-breadcrumbs/demo.html). MIT covers original source only.
