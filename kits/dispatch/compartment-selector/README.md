# Compartment Selector

Select one available fictional locker meeting a caller-supplied capacity requirement.

## Install and use

[Public code-only package v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-compartment-selector): `npm install @brajesh31-dev/wla-compartment-selector@0.1.0 --registry=https://npm.pkg.github.com`. Publication and unauthenticated package listing confirmed. [Hosted package verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51764312482); [live Pages verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51764282391).

```html
<script type="module" src="./index.js"></script>
<wla-compartment-selector><span slot="title">Compartment Selector</span></wla-compartment-selector>
```

## Public contract

Up to 100 unique-ID records, integer capacity and required units 1–1000. Only available compartments with sufficient capacity are eligible. New requirement or record data invalidates an ineligible selection silently. User select/clear emits wla-compartment-change with previous, selected, required and compartment. No real locker assignment.

Programmatic assignments are silent; user events bubble and are composed. Disabled state prevents user changes. Every instance owns independent state; listeners are removed on disconnect. Native controls have explicit labels and visible focus; reduced motion disables decorative animation. Supplied values are displayed as text, never markup. No remote services are called. Cream paper with vermilion and sage details is original. The title slot and panel/status parts allow contextual styling.

## Verification

The hosted browser fixture exercises actual interactions, safe state handling, disabled behavior, reconnect, and isolated companion components. A dual-instance demo is available at [Pages](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/compartment-selector/demo.html). MIT covers original source only.
