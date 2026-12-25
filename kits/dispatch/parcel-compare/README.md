# Parcel Compare

Compare two local parcel records with volumes and signed B-minus-A differences.

## Install and use

Planned code-only package: `npm install @brajesh31-dev/wla-parcel-compare --registry=https://npm.pkg.github.com`. Until publication is verified, use source.

```html
<script type="module" src="./index.js"></script>
<wla-parcel-compare><span slot="title">Parcel Compare</span></wla-parcel-compare>
```

## Public contract

Length, width and height positive and ≤1000 cm; weight 0–1,000,000 grams. Two records replaced atomically. Volume is product of side lengths; signed deltas reflect B − A. Swap exchanges records and emits wla-parcel-compare-change with previous, parcels and comparison. No shipping service or charge.

Programmatic assignments are silent; user events bubble and are composed. Disabled state prevents user changes. Every instance owns independent state; listeners are removed on disconnect. Native controls have explicit labels and visible focus; reduced motion disables decorative animation. Supplied values are displayed as text, never markup. No remote services are called. Cream paper with vermilion and sage details is original. The title slot and panel/status parts allow contextual styling.

## Verification

The hosted browser fixture exercises actual interactions, safe state handling, disabled behavior, reconnect, and isolated companion components. A dual-instance demo is available at [Pages](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/parcel-compare/demo.html). MIT covers original source only.
