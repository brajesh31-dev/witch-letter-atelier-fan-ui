# Stencil Mirror

Mirror an original local line motif on either axis, preserving source points.

## Install and use

[Public code-only package v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-stencil-mirror): `npm install @brajesh31-dev/wla-stencil-mirror@0.1.0 --registry=https://npm.pkg.github.com`. Publication and unauthenticated package listing confirmed. [Hosted package verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51771415756); [live Pages verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51771381423).

```html
<script type="module" src="./index.js"></script>
<wla-stencil-mirror><span slot="title">Stencil Mirror</span></wla-stencil-mirror>
```

## Public contract

Up to 50 lines with 2–200 bounded finite coordinate pairs in 200×100 viewport. Mirror x maps x to 200-x, y maps y to 100-y, independently. Original stored points never mutate. User toggles/reset emit wla-stencil-mirror-change with previous, axes, transformed.

Programmatic assignments are silent; interactive controls emit bubbling composed events where specified. Disabled state prevents user changes. Every instance owns independent state; listeners are removed on disconnect. Native controls have explicit labels and visible focus where present; reduced motion disables decorative animation. Supplied values are displayed as text, never markup. No remote services are called. Cream paper with vermilion and sage details is original. The title slot and panel/status parts allow contextual styling.

## Verification

The hosted browser fixture exercises actual component behavior, safe state handling, reconnect, and isolated companion components. A dual-instance demo is available at [Pages](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/stencil-mirror/demo.html). MIT covers original source only.
