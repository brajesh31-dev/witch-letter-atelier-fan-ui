# Date Range

Choose two local calendar dates and compute inclusive days with strict date validity and a visible calendar-strip preview.

## Usage

```html
<script type="module" src="./index.js"></script>
<wla-date-range start="2028-02-28" end="2028-03-01"></wla-date-range>
```

## Public component interface

The `start` and `end` properties reflect normalized ISO YYYY-MM-DD calendar dates or empty strings. Invalid dates are rejected. The read-only `days` getter is null for incomplete or reversed ranges; otherwise it is the inclusive UTC-based calendar-day count, independent of local daylight-saving changes. `disabled` disables date inputs and clearing. User changes emit composed bubbling `wla-date-range-change` containing start, end, days, valid and the previous pair. Property changes are silent.

## Accessibility, customization and motion

Use the title slot; parts are panel, dates, start-input, end-input, calendar-strip and status. Both inputs are native labeled controls with aria-invalid in a reversed range. Status text explicitly reports the error or number of days. The decorative fourteen-square strip shows up to 14 days and the status explains clipping. Reduced motion stops transitional coloring. This is not an appointment booking service.

## Verification

Validate leap-day-inclusive arithmetic, invalid February dates, reversed endpoints, corrected dates, the independent companion instance, clear, disabled, and reconnect. Open the provided browser fixture. The fixture and standalone demonstration are independently runnable. Confirm hosted Actions and live gallery before describing them as complete.

## Installation

Planned code-only package: `npm install @brajesh31-dev/wla-date-range --registry=https://npm.pkg.github.com`. Until confirmed published, use source. License: original code MIT only.
