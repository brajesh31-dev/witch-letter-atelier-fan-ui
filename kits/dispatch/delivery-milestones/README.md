# Delivery Milestones

Inspect caller-supplied delivery state and independently open milestone notes without mutation.

## Install and use

Planned code-only package: `npm install @brajesh31-dev/wla-delivery-milestones --registry=https://npm.pkg.github.com`. Until publication is verified, use source.

```html
<script type="module" src="./index.js"></script>
<wla-delivery-milestones><span slot="title">Delivery Milestones</span></wla-delivery-milestones>
```

## Public contract

Up to 100 unique-ID milestones with status complete/current/pending and literal note. Independently expanded notes do not change supplied status. User toggle emits wla-milestone-toggle with previous, expanded and id. No transport or actual message service.

Programmatic assignments are silent; interactive controls emit bubbling composed events where specified. Disabled state prevents user changes. Every instance owns independent state; listeners are removed on disconnect. Native controls have explicit labels and visible focus where present; reduced motion disables decorative animation. Supplied values are displayed as text, never markup. No remote services are called. Cream paper with vermilion and sage details is original. The title slot and panel/status parts allow contextual styling.

## Verification

The hosted browser fixture exercises actual component behavior, safe state handling, reconnect, and isolated companion components. A dual-instance demo is available at [Pages](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/delivery-milestones/demo.html). MIT covers original source only.
