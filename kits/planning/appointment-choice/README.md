# Appointment Choice

Choose at most one available fictional interval, with explicit overlapping alternatives.

## Install and use

[Public code-only package v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-appointment-choice): `npm install @brajesh31-dev/wla-appointment-choice@0.1.0 --registry=https://npm.pkg.github.com`. Publication and unauthenticated package listing confirmed. [Hosted package verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51770234774); [live Pages verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51770203208).

```html
<script type="module" src="./index.js"></script>
<wla-appointment-choice><span slot="title">Appointment Choice</span></wla-appointment-choice>
```

## Public contract

Up to 100 unique options with increasing integer minute endpoints 0–1440 and availability flag. Native radio group permits one option only; selected interval conflicts with available alternatives if max starts < min ends. Adjacent endpoints do not overlap. User choose/clear emits wla-appointment-change with previous, selected, choice and conflicts. No actual booking.

Programmatic assignments are silent; user events bubble and are composed. Disabled state prevents user changes. Every instance owns independent state; listeners are removed on disconnect. Native controls have explicit labels and visible focus; reduced motion disables decorative animation. Supplied values are displayed as text, never markup. No remote services are called. Cream paper with vermilion and sage details is original. The title slot and panel/status parts allow contextual styling.

## Verification

The hosted browser fixture exercises actual interactions, safe state handling, disabled behavior, reconnect, and isolated companion components. A dual-instance demo is available at [Pages](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/planning/appointment-choice/demo.html). MIT covers original source only.
