# Weight Bands

Classify fictional parcel weight against caller-supplied inclusive bands.

## Install and use

[Public code-only package v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-weight-bands): `npm install @brajesh31-dev/wla-weight-bands@0.1.0 --registry=https://npm.pkg.github.com`. Publication and unauthenticated package listing confirmed. [Hosted package verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51756588791); [live Pages verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51756565948).

```html
<script type="module" src="./index.js"></script>
<wla-weight-bands><span slot="title">Weight Bands</span></wla-weight-bands>
```

## Public contract

Provide 1–50 uniquely identified bands with strictly ascending nonnegative integer upper bounds. Weights are integer grams from 0 to 1,000,000. First max greater than or equal to weight wins; overflow returns null. User changes emit wla-weight-change with previous, weight and band. Invalid input preserves previous committed state.

Programmatic assignments are silent; user events bubble and are composed. Disabled state prevents user changes. Every instance owns independent state and listeners are removed on disconnect. Native controls have explicit labels and visible focus; reduced motion disables decorative animation. Supplied values are displayed as text, never markup. No remote services are called. Cream paper with vermilion and sage details is original. The title slot and panel/status parts allow contextual styling.

## Verification

The hosted browser fixture exercises actual interactions, safe state handling, disabled behavior, reconnect, and isolated companion components. A dual-instance demo is available at [Pages](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/weight-bands/demo.html). MIT covers original source only.
