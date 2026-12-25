# Timeline Range

Set a genuine bounded numeric dispatch interval with two non-crossing range controls.

## Usage

```html
<script type="module" src="./index.js"></script>
<wla-timeline-range min="0" max="100" start="20" end="80"></wla-timeline-range>
```

## Public component interface

The min and max properties define effective whole-number bounds within ±100,000, with max constrained to min or greater. Set start/end through properties to clamp without crossing the opposite endpoint, or set attributes which normalize into sorted bounded endpoints. The read-only span is end minus start. Disabled prevents user changes. Native input emits bubbling composed wla-timeline-change with start/end/span, endpoint, and previous pair; assignment is silent.

## Accessibility, customization and lifecycle

Native individually labeled sliders preserve arrows and keyboard interaction; output reports both endpoints and exact span. Timeline band/markers are decorative duplicate state with reduced-motion transitions. Title/default slots and panel, start-input/end-input, timeline, band/status parts. Coordinates are fictional local units, not time-of-day or a reservation.

## Verification

Exercise initial span, independent slider moves, non-crossing behavior, numeric limits, disabled state and reconnect. See `test.html` for the standalone browser fixture and `demo.html` for two independent instances.

## Installation

Public [GitHub code-only package v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-timeline-range): `npm install @brajesh31-dev/wla-timeline-range@0.1.0 --registry=https://npm.pkg.github.com`. Exact package inventory, browser fixture and registry publication passed in [Actions 51748697611](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51748697611). Public deployed JS and demo matched browser-tested source; direct interaction was verified on the [fifteen-control gallery](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/?v=fbc43a6). License: original code MIT only.
