# Parcel Counter

Adjust fictional parcel count using configured bounds and increments.

## Install and use

[Public code-only package v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-parcel-counter): `npm install @brajesh31-dev/wla-parcel-counter@0.1.0 --registry=https://npm.pkg.github.com`. Publication and unauthenticated package listing confirmed. [Hosted package verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51773953904); [live Pages verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51773925334).

```html
<script type="module" src="./index.js"></script>
<wla-parcel-counter><span slot="title">Parcel Counter</span></wla-parcel-counter>
```

## Public contract

Integer min/max 0–10000, step 1–10000, count within bounds and min-relative step. Set, add/remove, reset (min), atomic configuration. Visual boxes capped at 24, with full numeric count and remainder. User emits wla-parcel-count-change with previous, count, configuration and action.

Programmatic assignments are silent; interactive controls emit bubbling composed events where specified. Disabled state prevents user changes. Every instance owns independent state; listeners are removed on disconnect. Native controls have explicit labels and visible focus where present; reduced motion disables decorative animation. Supplied values are displayed as text, never markup. No remote services are called. Cream paper with vermilion and sage details is original. The title slot and panel/status parts allow contextual styling.

## Verification

The hosted browser fixture exercises actual component behavior, safe state handling, reconnect, and isolated companion components. A dual-instance demo is available at [Pages](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/parcel-counter/demo.html). MIT covers original source only.
