# Workload Gauge

Compare assigned workload units against capacity and report actual numeric overflow.

## Install and use

Planned code-only package: `npm install @brajesh31-dev/wla-workload-gauge --registry=https://npm.pkg.github.com`. Until publication is verified, use source.

```html
<script type="module" src="./index.js"></script>
<wla-workload-gauge><span slot="title">Workload Gauge</span></wla-workload-gauge>
```

## Public contract

Capacity integer 1–10000, assigned integer 0–10000. Gauge fill clips only visual representation, not result; result reports capacity, assigned, remaining, overflow and actual percent. User Apply emits wla-workload-change with previous, workload and result. No external task updates.

Programmatic assignments are silent; user events bubble and are composed. Disabled state prevents user changes. Every instance owns independent state; listeners are removed on disconnect. Native controls have explicit labels and visible focus; reduced motion disables decorative animation. Supplied values are displayed as text, never markup. No remote services are called. Cream paper with vermilion and sage details is original. The title slot and panel/status parts allow contextual styling.

## Verification

The hosted browser fixture exercises actual interactions, safe state handling, disabled behavior, reconnect, and isolated companion components. A dual-instance demo is available at [Pages](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/planning/workload-gauge/demo.html). MIT covers original source only.
