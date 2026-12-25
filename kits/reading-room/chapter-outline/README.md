# Chapter Outline

Expand chapter hierarchy and select caller-supplied reading headings.

## Install and use

[Public code-only package v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-chapter-outline): `npm install @brajesh31-dev/wla-chapter-outline@0.1.0 --registry=https://npm.pkg.github.com`. Publication and unauthenticated package listing confirmed. [Hosted package verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51757787417).

```html
<script type="module" src="./index.js"></script>
<wla-chapter-outline><span slot="title">Chapter Outline</span></wla-chapter-outline>
```

## Public contract

Provide up to 200 unique-ID nodes, nesting up to 8 levels. Native details expand branches; button selects a parent or leaf without modifying browser location. User selection emits wla-chapter-change with previous and selected. Unknown IDs reject.

Programmatic assignments are silent; user events bubble and are composed. Disabled state prevents user changes. Every instance owns independent state; listeners are removed on disconnect. Native controls have explicit labels and visible focus; reduced motion disables decorative animation. Supplied values are displayed as text, never markup. No remote services are called. Cream paper with vermilion and sage details is original. The title slot and panel/status parts allow contextual styling.

## Verification

The hosted browser fixture exercises actual interactions, safe state handling, disabled behavior, reconnect, and isolated companion components. A dual-instance demo is available at [Pages](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/reading-room/chapter-outline/demo.html). MIT covers original source only.
