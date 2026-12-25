# Herbarium Matrix

Choose a coordinate intersection in a configurable two-axis original motif matrix.

## Usage

```html
<script type="module" src="./index.js"></script>
<wla-herbarium-matrix ></wla-herbarium-matrix>
```

## Public component interface

Assign rows and columns as arrays of 1–12 records each with unique nonempty ids and literal labels. blocked accepts coordinate records with row and column ids; unavailable coordinates cannot be selected. selection returns a cloned coordinate pair or null, setter silently validates against available axes. Changes to axes or blocked pairs clear an invalid effective selection. User clicks emit composed bubbling wla-matrix-change with previous and selection. Disabled prevents user selection.

## Accessibility, customization and lifecycle

Native semantic table with explicit row and column headers plus named buttons at intersections. aria-pressed, visible checkmark and text status indicate selection independently of color. Disabled intersection buttons indicate unavailability. Title/default slots, panel/matrix/status parts and scrollable small-screen table. Labels inserted as text only.

## Verification

Test actual row-column count and independent selection, blocked pair invalidation and ignored interaction, safe dynamic labels, axis resize, disabled and reconnect. See `test.html` for the independent browser fixture and `demo.html` for two separate instances.

## Installation

Planned code-only package: `npm install @brajesh31-dev/wla-herbarium-matrix --registry=https://npm.pkg.github.com`. Until publication is verified, use source. License: original code MIT only.
