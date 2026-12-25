# Page Zoom

Scale one scrollable local reading preview while retaining readable control labels.

## Install and use

[Public code-only package v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-page-zoom): `npm install @brajesh31-dev/wla-page-zoom@0.1.0 --registry=https://npm.pkg.github.com`. Publication and unauthenticated package listing confirmed. [Hosted package verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51763110609); [live Pages verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51763085688).

```html
<script type="module" src="./index.js"></script>
<wla-page-zoom><span slot="title">Page Zoom</span></wla-page-zoom>
```

## Public contract

Zoom 50–200 percent in 25-point increments. Slider and native zoom buttons change CSS geometry and font scale only within scrollable preview; reset returns 100%. Text limit 10,000 characters, rendered literally. User zoom emits wla-zoom-change with previous and zoom.

Programmatic assignments are silent; user events bubble and are composed. Disabled state prevents user changes. Every instance owns independent state; listeners are removed on disconnect. Native controls have explicit labels and visible focus; reduced motion disables decorative animation. Supplied values are displayed as text, never markup. No remote services are called. Cream paper with vermilion and sage details is original. The title slot and panel/status parts allow contextual styling.

## Verification

The hosted browser fixture exercises actual interactions, safe state handling, disabled behavior, reconnect, and isolated companion components. A dual-instance demo is available at [Pages](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/reading-room/page-zoom/demo.html). MIT covers original source only.
