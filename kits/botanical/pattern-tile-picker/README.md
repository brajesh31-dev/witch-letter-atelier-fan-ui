# Pattern Tile Picker

Select an original geometric paper tile and preview CSS repeat pattern.

## Install and use

Planned code-only package: `npm install @brajesh31-dev/wla-pattern-tile-picker --registry=https://npm.pkg.github.com`. Until publication is verified, use source.

```html
<script type="module" src="./index.js"></script>
<wla-pattern-tile-picker><span slot="title">Pattern Tile Picker</span></wla-pattern-tile-picker>
```

## Public contract

Up to 40 unique-ID tiles using grid, dots, diagonal or weave patterns. Per-tile disabled state; unavailable selection rejects, replacement falls back to first enabled tile. Native radios support keyboard and touch. User selection emits wla-tile-change with previous, selected and tile.

Programmatic assignments are silent; user events bubble and are composed. Disabled state prevents user changes. Every instance owns independent state; listeners are removed on disconnect. Native controls have explicit labels and visible focus; reduced motion disables decorative animation. Supplied values are displayed as text, never markup. No remote services are called. Cream paper with vermilion and sage details is original. The title slot and panel/status parts allow contextual styling.

## Verification

The hosted browser fixture exercises actual interactions, safe state handling, disabled behavior, reconnect, and isolated companion components. A dual-instance demo is available at [Pages](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/pattern-tile-picker/demo.html). MIT covers original source only.
