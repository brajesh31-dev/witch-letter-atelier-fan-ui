# Page Zoom

Scale one scrollable local reading preview while retaining readable control labels.

## Install and use

Planned code-only package: `npm install @brajesh31-dev/wla-page-zoom --registry=https://npm.pkg.github.com`. Until publication is verified, use source.

```html
<script type="module" src="./index.js"></script>
<wla-page-zoom><span slot="title">Page Zoom</span></wla-page-zoom>
```

## Public contract

Zoom 50–200 percent in 25-point increments. Slider and native zoom buttons change CSS geometry and font scale only within scrollable preview; reset returns 100%. Text limit 10,000 characters, rendered literally. User zoom emits wla-zoom-change with previous and zoom.

Programmatic assignments are silent; user events bubble and are composed. Disabled state prevents user changes. Every instance owns independent state; listeners are removed on disconnect. Native controls have explicit labels and visible focus; reduced motion disables decorative animation. Supplied values are displayed as text, never markup. No remote services are called. Cream paper with vermilion and sage details is original. The title slot and panel/status parts allow contextual styling.

## Verification

The hosted browser fixture exercises actual interactions, safe state handling, disabled behavior, reconnect, and isolated companion components. A dual-instance demo is available at [Pages](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/reading-room/page-zoom/demo.html). MIT covers original source only.
