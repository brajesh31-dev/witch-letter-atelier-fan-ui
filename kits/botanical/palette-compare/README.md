# Palette Compare

Explore original ink and paper colors with a mathematically calculated relative luminance contrast ratio.

## Usage

```html
<script type="module" src="./index.js"></script>
<wla-palette-compare foreground="#000000" background="#ffffff"></wla-palette-compare>
```

## Public component interface

The `foreground` and `background` properties reflect six-digit hex colors. Invalid values fall back to original ink or paper defaults. The read-only `ratio` getter reports contrast from 1 to 21 by converting sRGB to linear relative luminance. The `disabled` boolean disables both native color inputs and the swap button. User changes emit bubbling composed `wla-palette-change` with current colors, computed ratio, and previous pair. Programmatic config is silent.

## Accessibility, customization and motion

Use title and default slots to replace the sample text. Parts include panel, ink-picker, paper-picker, sample, ratio, swap. Native color controls and explicit text labels preserve access. The ratio is a color contrast calculation for two opaque sRGB colors, not a claim of an entire interface accessibility audit. The sample may intentionally use low contrast to demonstrate the difference; the output keeps an independently readable ink-on-paper color pair. Reduced motion removes transitions.

## Verification

Black on white must yield 21, identical colors must yield 1, swapping must preserve the ratio, and each instance remains independent. Exercise invalid colors, disabled state, reconnect behavior, and composed event payload.

See `test.html` for a runnable browser contract and `demo.html` for a two-instance standalone example. The latest browser and deployment statuses must be confirmed by Actions and the public gallery.

## Installation

Planned code-only package: `npm install @brajesh31-dev/wla-palette-compare --registry=https://npm.pkg.github.com`. This command is not yet confirmed in the registry. Use source until publication succeeds. License: original code MIT only.
