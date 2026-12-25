# Reading Ruler

Mark the current line of supplied reading text with native slider and previous/next controls.

## Usage

```html
<script type="module" src="./index.js"></script>
<wla-reading-ruler ></wla-reading-ruler>
```

## Public component interface

Assign lines to an array of 1–100 strings, each capped at 500 code units. Getter returns a copy. The one-based position property/attribute is rounded and clamped to current line count. User moves emit composed bubbling wla-reading-position-change with previous, position, action and current literal line. Property changes are silent; disabled blocks interaction. Replacing lines clamps the effective position.

## Accessibility, customization and lifecycle

The native labeled range and previous/next buttons are keyboard accessible with boundary disabling. The current line has aria-current and highlighted background/border, plus textual status with position and total. Title slot and panel/paper/position/status parts; caller data uses text nodes, no HTML. Reduced motion removes the transitions.

## Verification

Verify initial bounds, next/range actions, current line aria semantics, companion independence, safe text, bound replacement, disabled and reconnect. See `test.html` for the independent browser fixture and `demo.html` for two separate live instances.

## Installation

Public [GitHub code-only package v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-reading-ruler): `npm install @brajesh31-dev/wla-reading-ruler@0.1.0 --registry=https://npm.pkg.github.com`. Hosted browser contract, exact inventory and registry publication passed in [Actions 51752902256](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51752902256). Public deployed JS and standalone demo match the tested source byte-for-byte in the [twenty-four-control gallery](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/?v=89522b7). License: original code MIT only.
