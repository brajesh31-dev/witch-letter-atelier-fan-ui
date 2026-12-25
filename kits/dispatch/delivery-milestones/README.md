# Delivery Milestones

Inspect caller-supplied delivery state and independently open milestone notes without mutation.

## Install and use

[Public code-only package v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-delivery-milestones): `npm install @brajesh31-dev/wla-delivery-milestones@0.1.0 --registry=https://npm.pkg.github.com`. Exact archive SHA512 integrity and public listing verified in [hosted registry publication](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51779791921); [strict Pages verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51779400538).

```html
<script type="module" src="./index.js"></script>
<wla-delivery-milestones><span slot="title">Delivery Milestones</span></wla-delivery-milestones>
```

## Public contract

Up to 100 unique-ID milestones with status complete/current/pending and literal note. Independently expanded notes do not change supplied status. User toggle emits wla-milestone-toggle with previous, expanded and id. No transport or actual message service.

Programmatic assignments are silent; interactive controls emit bubbling composed events where specified. Disabled state prevents user changes. Every instance owns independent state; listeners are removed on disconnect. Native controls have explicit labels and visible focus where present; reduced motion disables decorative animation. Supplied values are displayed as text, never markup. No remote services are called. Cream paper with vermilion and sage details is original. The title slot and panel/status parts allow contextual styling.

## Verification

The hosted browser fixture exercises actual component behavior, safe state handling, reconnect, and isolated companion components. A dual-instance demo is available at [Pages](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/delivery-milestones/demo.html). MIT covers original source only.
