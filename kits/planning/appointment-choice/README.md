# Appointment Choice

Choose at most one available fictional interval, with explicit overlapping alternatives.

## Install and use

Planned code-only package: `npm install @brajesh31-dev/wla-appointment-choice --registry=https://npm.pkg.github.com`. Until publication is verified, use source.

```html
<script type="module" src="./index.js"></script>
<wla-appointment-choice><span slot="title">Appointment Choice</span></wla-appointment-choice>
```

## Public contract

Up to 100 unique options with increasing integer minute endpoints 0–1440 and availability flag. Native radio group permits one option only; selected interval conflicts with available alternatives if max starts < min ends. Adjacent endpoints do not overlap. User choose/clear emits wla-appointment-change with previous, selected, choice and conflicts. No actual booking.

Programmatic assignments are silent; user events bubble and are composed. Disabled state prevents user changes. Every instance owns independent state; listeners are removed on disconnect. Native controls have explicit labels and visible focus; reduced motion disables decorative animation. Supplied values are displayed as text, never markup. No remote services are called. Cream paper with vermilion and sage details is original. The title slot and panel/status parts allow contextual styling.

## Verification

The hosted browser fixture exercises actual interactions, safe state handling, disabled behavior, reconnect, and isolated companion components. A dual-instance demo is available at [Pages](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/planning/appointment-choice/demo.html). MIT covers original source only.
