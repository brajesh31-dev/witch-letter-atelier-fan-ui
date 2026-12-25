# Parcel Dimensions

Edit local parcel dimensions and calculate volume in cm³ or in³.

## Install and use

[Public code-only package v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-parcel-dimensions): `npm install @brajesh31-dev/wla-parcel-dimensions@0.1.0 --registry=https://npm.pkg.github.com`. Publication and unauthenticated package listing confirmed. [Hosted package verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51755393622); [live Pages verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51755347185).

```html
<script type="module" src="./index.js"></script>
<wla-parcel-dimensions><span slot="title">Parcel Dimensions</span></wla-parcel-dimensions>
```

## Public contract

Dimensions between 0.01 and 1000 cm equivalent are accepted. Internally stored centimeters preserve physical size when units switch. Apply dimensions validates a complete triple. User unit or dimensions change emits wla-dimensions-change with reason, unit, dimensions and volume. No shipping service or pricing.

All assignments are silent; user events bubble and are composed. Disabled state prevents user changes. Every instance owns independent state and listeners are removed on disconnect. Native controls have explicit labels and visible focus; reduced motion disables decorative animation. Supplied values are displayed as text, never markup. No remote services are called. Cream paper with stamped vermilion and sage details is original. The title slot and panel/status parts allow contextual styling.

## Verification

The independent hosted browser fixture exercises actual interactions, safe state handling, disabled behavior, reconnect, and isolated companion components. A dual-instance demo is available at [Pages](/witch-letter-atelier-fan-ui/kits/dispatch/parcel-dimensions/demo.html). MIT covers original source only.
