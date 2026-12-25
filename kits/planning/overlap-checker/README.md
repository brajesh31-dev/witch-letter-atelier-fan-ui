# Overlap Checker

Compare two same-day intervals and calculate actual intersection and gap.

## Install and use

[Public code-only package v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-overlap-checker): `npm install @brajesh31-dev/wla-overlap-checker@0.1.0 --registry=https://npm.pkg.github.com`. Publication and unauthenticated package listing confirmed. [Hosted package verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51760749689); [live Pages verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51760716296).

```html
<script type="module" src="./index.js"></script>
<wla-overlap-checker><span slot="title">Overlap Checker</span></wla-overlap-checker>
```

## Public contract

Each interval has integer minute boundaries 0–1440, with strictly increasing endpoints. Endpoints exclusive: adjacent intervals touch but have zero overlap. Overlap result has nullable start/end, minutes, gap and touching. User apply emits wla-overlap-change with previous, intervals, overlap. No booking action.

Programmatic assignments are silent; user events bubble and are composed. Disabled state prevents user changes. Every instance owns independent state; listeners are removed on disconnect. Native controls have explicit labels and visible focus; reduced motion disables decorative animation. Supplied values are displayed as text, never markup. No remote services are called. Cream paper with vermilion and sage details is original. The title slot and panel/status parts allow contextual styling.

## Verification

The hosted browser fixture exercises actual interactions, safe state handling, disabled behavior, reconnect, and isolated companion components. A dual-instance demo is available at [Pages](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/planning/overlap-checker/demo.html). MIT covers original source only.
