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

Planned code-only package: `npm install @brajesh31-dev/wla-reading-ruler --registry=https://npm.pkg.github.com`. Until publication is verified, use source. License: original code MIT only.
