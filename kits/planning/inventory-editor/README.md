# Inventory Editor

Edit fictional inventory quantities using a semantic stock table, bounded native inputs and per-item capacity.

## Usage

```html
<script type="module" src="./index.js"></script>
<wla-inventory-editor></wla-inventory-editor>
```

## Public component interface

Assign `items` to cloned rows with unique nonempty ids, labels, whole-number min/max/quantity values within 0–1,000,000, and quantity within its own bounds. Invalid input data throws without replacing existing state. The read-only `total` is the sum. Native quantity edits clamp to integer bounds. Invalid or empty native edits restore the prior quantity. The boolean `disabled` disables each editor. User edits emit bubbling composed `wla-inventory-change` with id, previous, quantity, and total. Programmatic data assignment is silent.

## Accessibility, customization and lifecycle

Semantic table headers and native number input names label each row. Bounds and total are visible text; capacity meters are decorative duplicates. Title/default slots and panel, table and status parts allow styling. No stock changes reach external systems. The table scrolls horizontally if necessary.

## Verification

Check independent totals, clamping above/below limits, validated safe replacement data, disabled controls and lifecycle reconnect. See `test.html` for the standalone browser fixture and `demo.html` for two independent live instances.

## Installation

Public [GitHub code-only package v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-inventory-editor): `npm install @brajesh31-dev/wla-inventory-editor@0.1.0 --registry=https://npm.pkg.github.com`. Exact package inventory, real browser fixtures and publication passed in [Actions 51747525855](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51747525855). Its public JS and demo from the [twelve-control gallery](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/?v=4f4280e) were byte-compared with hosted-tested source. License: original code MIT only.
