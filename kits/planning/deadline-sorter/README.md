# Deadline Sorter

Sort local task deadlines, explicitly preserving invalid or missing date records at the end.

## Install and use

Planned code-only package: `npm install @brajesh31-dev/wla-deadline-sorter --registry=https://npm.pkg.github.com`. Until publication is verified, use source.

```html
<script type="module" src="./index.js"></script>
<wla-deadline-sorter><span slot="title">Deadline Sorter</span></wla-deadline-sorter>
```

## Public contract

Up to 500 unique-ID task records with nullable date string. Valid Gregorian date 1900–2099 sorts lexically; invalid or missing dates always accompany last, preserving original order. Equal valid deadlines retain input order. User order emits wla-deadline-sort-change with previous, direction and sorted IDs.

Programmatic assignments are silent; user events bubble and are composed. Disabled state prevents user changes. Every instance owns independent state; listeners are removed on disconnect. Native controls have explicit labels and visible focus; reduced motion disables decorative animation. Supplied values are displayed as text, never markup. No remote services are called. Cream paper with vermilion and sage details is original. The title slot and panel/status parts allow contextual styling.

## Verification

The hosted browser fixture exercises actual interactions, safe state handling, disabled behavior, reconnect, and isolated companion components. A dual-instance demo is available at [Pages](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/planning/deadline-sorter/demo.html). MIT covers original source only.
