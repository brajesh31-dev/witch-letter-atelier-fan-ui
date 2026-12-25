# Stationery Grid

Select a subset of independent paper cards on an original stationery desk, including select-all and clear.

## Usage

```html
<script type="module" src="./index.js"></script>
<wla-stationery-grid></wla-stationery-grid>
```

## Public component interface

Assign `items` to an array of unique nonempty string ids, text labels, six-digit hex tones, and optional disabled flags. Assignment validates IDs before modifying the data, normalizes invalid colors, filters unavailable selected ids, and renders labels literally. The `selected` property accepts an array of ids and returns a fresh ordered selection array. The boolean `disabled` prevents user changes. User toggles/all/clear emit composed bubbling `wla-stationery-change` with previous, selected, and action; programmatic updates are silent.

## Accessibility, customization and lifecycle

Native checkbox labels provide keyboard/touch interaction, selection is communicated via check state and visible text, and batch buttons are disabled if there is nothing to select/clear. Title/default slots and panel, grid, status parts permit safe customization. Card color is decorative only; labels communicate the selection independently.

## Verification

Check individual toggles, distinct instance state, disabled items, bulk selection, clear, sanitized colors and labels, and behavior after reconnect. See `test.html` for the standalone browser fixture and `demo.html` for two independent live instances.

## Installation

Planned code-only package: `npm install @brajesh31-dev/wla-stationery-grid --registry=https://npm.pkg.github.com`. Until publication is verified, use source. License: original code MIT only.
