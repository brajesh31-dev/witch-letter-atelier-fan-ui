# Specimen Sort

Sort supplied local catalog rows by name, category or numeric count.

## Install and use

[Public code-only package v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-specimen-sort): `npm install @brajesh31-dev/wla-specimen-sort@0.1.0 --registry=https://npm.pkg.github.com`. Publication and unauthenticated package listing confirmed. [Hosted package verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51755393622); [live Pages verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51755347185).

```html
<script type="module" src="./index.js"></script>
<wla-specimen-sort><span slot="title">Specimen Sort</span></wla-specimen-sort>
```

## Public contract

Rows use unique string IDs and nonnegative safe integer counts. Equal sort keys retain input sequence in both directions. User sort emits wla-sort-change with previous, sort and sorted IDs. Returned rows are copies.

All assignments are silent; user events bubble and are composed. Disabled state prevents user changes. Every instance owns independent state and listeners are removed on disconnect. Native controls have explicit labels and visible focus; reduced motion disables decorative animation. Supplied values are displayed as text, never markup. No remote services are called. Cream paper with stamped vermilion and sage details is original. The title slot and panel/status parts allow contextual styling.

## Verification

The independent hosted browser fixture exercises actual interactions, safe state handling, disabled behavior, reconnect, and isolated companion components. A dual-instance demo is available at [Pages](/witch-letter-atelier-fan-ui/kits/botanical/specimen-sort/demo.html). MIT covers original source only.
