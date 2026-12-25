# Page Spread

Show one or two supplied local reading pages and navigate by visible spread.

## Install and use

Planned code-only package: `npm install @brajesh31-dev/wla-page-spread --registry=https://npm.pkg.github.com`. Until publication is verified, use source.

```html
<script type="module" src="./index.js"></script>
<wla-page-spread><span slot="title">Page Spread</span></wla-page-spread>
```

## Public contract

Up to 500 page strings of 10,000 characters each. Current page is 1-based or zero when empty; changing page array clamps. Layout retains current anchor; previous/next moves one or two pages, odd final displays just one. User emits wla-spread-change with previous, page, layout, visiblePages.

Programmatic assignments are silent; user events bubble and are composed. Disabled state prevents user changes. Every instance owns independent state; listeners are removed on disconnect. Native controls have explicit labels and visible focus; reduced motion disables decorative animation. Supplied values are displayed as text, never markup. No remote services are called. Cream paper with vermilion and sage details is original. The title slot and panel/status parts allow contextual styling.

## Verification

The hosted browser fixture exercises actual interactions, safe state handling, disabled behavior, reconnect, and isolated companion components. A dual-instance demo is available at [Pages](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/reading-room/page-spread/demo.html). MIT covers original source only.
