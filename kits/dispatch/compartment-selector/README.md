# Compartment Selector

Select one available fictional locker meeting a caller-supplied capacity requirement.

## Install and use

Planned code-only package: `npm install @brajesh31-dev/wla-compartment-selector --registry=https://npm.pkg.github.com`. Until publication is verified, use source.

```html
<script type="module" src="./index.js"></script>
<wla-compartment-selector><span slot="title">Compartment Selector</span></wla-compartment-selector>
```

## Public contract

Up to 100 unique-ID records, integer capacity and required units 1–1000. Only available compartments with sufficient capacity are eligible. New requirement or record data invalidates an ineligible selection silently. User select/clear emits wla-compartment-change with previous, selected, required and compartment. No real locker assignment.

Programmatic assignments are silent; user events bubble and are composed. Disabled state prevents user changes. Every instance owns independent state; listeners are removed on disconnect. Native controls have explicit labels and visible focus; reduced motion disables decorative animation. Supplied values are displayed as text, never markup. No remote services are called. Cream paper with vermilion and sage details is original. The title slot and panel/status parts allow contextual styling.

## Verification

The hosted browser fixture exercises actual interactions, safe state handling, disabled behavior, reconnect, and isolated companion components. A dual-instance demo is available at [Pages](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/compartment-selector/demo.html). MIT covers original source only.
