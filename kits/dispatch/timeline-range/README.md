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

Planned code-only package: `npm install @brajesh31-dev/wla-timeline-range --registry=https://npm.pkg.github.com`. Until publication is verified, use source. License: original code MIT only.
