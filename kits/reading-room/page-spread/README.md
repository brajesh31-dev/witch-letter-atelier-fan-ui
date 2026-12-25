# Page Spread

Show one or two supplied local reading pages and navigate by visible spread.

## Install and use

[Public code-only package v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-page-spread): `npm install @brajesh31-dev/wla-page-spread@0.1.0 --registry=https://npm.pkg.github.com`. Publication and unauthenticated package listing confirmed. [Hosted package verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51770234774); [live Pages verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51770203208).

```html
<script type="module" src="./index.js"></script>
<wla-page-spread><span slot="title">Page Spread</span></wla-page-spread>
```

## Public contract

Up to 500 page strings of 10,000 characters each. Current page is 1-based or zero when empty; changing page array clamps. Layout retains current anchor; previous/next moves one or two pages, odd final displays just one. User emits wla-spread-change with previous, page, layout, visiblePages.

Programmatic assignments are silent; user events bubble and are composed. Disabled state prevents user changes. Every instance owns independent state; listeners are removed on disconnect. Native controls have explicit labels and visible focus; reduced motion disables decorative animation. Supplied values are displayed as text, never markup. No remote services are called. Cream paper with vermilion and sage details is original. The title slot and panel/status parts allow contextual styling.

## Verification

The hosted browser fixture exercises actual interactions, safe state handling, disabled behavior, reconnect, and isolated companion components. A dual-instance demo is available at [Pages](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/reading-room/page-spread/demo.html). MIT covers original source only.
