# Route Sequence

Arrange a local fictional postal route with accessible move-up and move-down controls.

## Usage

```html
<script type="module" src="./index.js"></script>
<wla-route-sequence ></wla-route-sequence>
```

## Public component interface

The `stops` property is a cloned array of objects with unique nonempty string IDs and display labels. Assign a new array to replace the route; duplicate or invalid IDs throw a TypeError. The boolean `disabled` property prevents reordering. A user move emits the bubbling composed `wla-route-change` event with movedId, previous order, new order, and zero-based from/to indices. Programmatic replacement is silent.

## Accessibility, customization and motion

Use title and default slots for explanatory copy. Exposed parts: panel, route, and status. Each stop has a stable ID; boundary buttons are disabled. Up/down buttons have persistent accessible labels including stop name, and focus returns to an available control for the same moved stop. Number markers and dotted route decoration never carry information without text. Reduced-motion removes arrival animation.

## Verification

Move the first stop down and verify the new order, zero-based event indices, and a separate untouched instance. Check boundary disabling, disabled state, focus restoration, text-safe labels, and reconnect behavior.

See `test.html` for a runnable browser contract and `demo.html` for a two-instance standalone example. The latest browser and deployment statuses must be confirmed by Actions and the public gallery.

## Installation

Public [GitHub code-only package v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-route-sequence): `npm install @brajesh31-dev/wla-route-sequence@0.1.0 --registry=https://npm.pkg.github.com`. Publication, browser contracts, and exact code-only inventory passed via [GitHub Actions 51745059620](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51745059620). The component is deployed and directly tested in the [six-control Pages gallery](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/?v=031dbaa). License: original code MIT only.
