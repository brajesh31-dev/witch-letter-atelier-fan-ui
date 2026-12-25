# Specimen Sort

Sort supplied local catalog rows by name, category or numeric count.

## Install and use

Planned code-only package: `npm install @brajesh31-dev/wla-specimen-sort --registry=https://npm.pkg.github.com`. Until publication is verified, use source.

```html
<script type="module" src="./index.js"></script>
<wla-specimen-sort><span slot="title">Specimen Sort</span></wla-specimen-sort>
```

## Public contract

Rows use unique string IDs and nonnegative safe integer counts. Equal sort keys retain input sequence in both directions. User sort emits wla-sort-change with previous, sort and sorted IDs. Returned rows are copies.

All assignments are silent; user events bubble and are composed. Disabled state prevents user changes. Every instance owns independent state and listeners are removed on disconnect. Native controls have explicit labels and visible focus; reduced motion disables decorative animation. Supplied values are displayed as text, never markup. No remote services are called. Cream paper with stamped vermilion and sage details is original. The title slot and panel/status parts allow contextual styling.

## Verification

The independent hosted browser fixture exercises actual interactions, safe state handling, disabled behavior, reconnect, and isolated companion components. A dual-instance demo is available at [Pages](/witch-letter-atelier-fan-ui/kits/botanical/specimen-sort/demo.html). MIT covers original source only.
