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

Planned code-only package: `npm install @brajesh31-dev/wla-day-schedule --registry=https://npm.pkg.github.com`. Until publication is verified, use source. License: original code MIT only.
