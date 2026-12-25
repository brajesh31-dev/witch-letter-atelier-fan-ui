# Day Schedule

Edit a fictional daily schedule block list; compute scheduled minutes and actual overlapping interval pairs.

## Usage

```html
<script type="module" src="./index.js"></script>
<wla-day-schedule ></wla-day-schedule>
```

## Public component interface

The blocks property accepts up to 30 uniquely identified rows with nonempty title, valid HH:MM start/end and same-day start strictly before end. Invalid input is rejected before replacing data. Getter clones data sorted by start. totalMinutes sums durations (overlap counted in each block); overlapPairs counts pairs whose half-open intervals intersect, so touching endpoints are not overlapping. Use Add and Remove to edit the block collection. Disabled prevents interaction. User operations emit composed bubbling wla-schedule-change with action/id/previous/blocks/totalMinutes/overlapPairs. Programmatic updates are silent.

## Accessibility, customization and lifecycle

Native time inputs and labeled text field; explicit validation status and textual time labels. The decorative 24-hour band is supplemental. Semantic list and accessible remove controls retain keyboard access, with focus recovered after removal. Title slot and panel/status/blocks parts. No real appointments, server state or calendar writes.

## Verification

Verify minute calculation, overlap count, reversed time rejection, removal totals, literal caller titles, disabled behavior and reconnect. See `test.html` for the standalone browser fixture and `demo.html` for two independent instances.

## Installation

Public [GitHub code-only package v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-day-schedule): `npm install @brajesh31-dev/wla-day-schedule@0.1.0 --registry=https://npm.pkg.github.com`. Actual browser fixture, exact code-only inventory and registry publication passed in [Actions 51750503421](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51750503421). Public deployed JS and standalone demo matched the tested source byte-for-byte in the [eighteen-control gallery](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/?v=ef41dad). License: original code MIT only.
