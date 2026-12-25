# Route Legend

Toggle multiple independently supplied route diagram layers without changing their geometry.

## Install and use

Planned code-only package: `npm install @brajesh31-dev/wla-route-legend --registry=https://npm.pkg.github.com`. Until publication is verified, use source.

```html
<script type="module" src="./index.js"></script>
<wla-route-legend><span slot="title">Route Legend</span></wla-route-legend>
```

## Public contract

Up to 30 unique-ID layers with six-digit hex stroke and 2–100 bounded coordinate points in 200×100 viewport. Toggle checkboxes independently; assigning layers resets visible to all. User toggle emits wla-route-layer-change with previous, visible and id. No routing service.

Programmatic assignments are silent; user events bubble and are composed. Disabled state prevents user changes. Every instance owns independent state; listeners are removed on disconnect. Native controls have explicit labels and visible focus; reduced motion disables decorative animation. Supplied values are displayed as text, never markup. No remote services are called. Cream paper with vermilion and sage details is original. The title slot and panel/status parts allow contextual styling.

## Verification

The hosted browser fixture exercises actual interactions, safe state handling, disabled behavior, reconnect, and isolated companion components. A dual-instance demo is available at [Pages](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/route-legend/demo.html). MIT covers original source only.
