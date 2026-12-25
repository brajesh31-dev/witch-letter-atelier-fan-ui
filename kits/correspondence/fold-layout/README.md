# Fold Layout

Choose a crease pattern and interactively fold or unfold an original illustrated paper panel layout.

## Usage

```html
<script type="module" src="./index.js"></script>
<wla-fold-layout ></wla-fold-layout>
```

## Public component interface

The pattern property and attribute accept half, tri, accordion with 2, 3, 4 panels respectively; invalid pattern defaults to half. folded is a boolean reflected attribute. panelCount is read-only. User pattern selection changes the pattern and returns to flat state; fold button toggles the illustration. change event wla-fold-change bubbles and composes with previous, action, pattern, folded, panelCount. Programmatic changes silent; disabled prevents native interaction. The animated panels are an illustration of crease choreography, not a precision folding simulator.

## Accessibility, customization and lifecycle

Native labeled radio options and button with aria-pressed support ordinary keyboard interaction. The state summary states pattern, panel count and folded/flat. Title slot and panel/scene/sheet/status parts. The illustration is hidden from assistive technology; reduced-motion disables transform transitions.

## Verification

Verify panel counts, genuine folded state and CSS panel state, independent second instance, switching returns flat, invalid configuration fallback, disabled and reconnect. See `test.html` for the independent browser fixture and `demo.html` for two separate live instances.

## Installation

Planned code-only package: `npm install @brajesh31-dev/wla-fold-layout --registry=https://npm.pkg.github.com`. Until publication is verified, use source. License: original code MIT only.
