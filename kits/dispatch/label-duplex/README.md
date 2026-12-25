# Label Duplex

Switch between independently supplied fictional front and reverse label text.

## Install and use

Planned code-only package: `npm install @brajesh31-dev/wla-label-duplex --registry=https://npm.pkg.github.com`. Until publication is verified, use source.

```html
<script type="module" src="./index.js"></script>
<wla-label-duplex><span slot="title">Label Duplex</span></wla-label-duplex>
```

## Public contract

Both faces contain title up to 100 characters and text up to 2000 characters; assignment validates both atomically. Native buttons choose a face, update aria-pressed and literal preview. User change emits wla-label-side-change with previous, side and face. No real shipping or printing.

Programmatic assignments are silent; user events bubble and are composed. Disabled state prevents user changes. Every instance owns independent state; listeners are removed on disconnect. Native controls have explicit labels and visible focus; reduced motion disables decorative animation. Supplied values are displayed as text, never markup. No remote services are called. Cream paper with vermilion and sage details is original. The title slot and panel/status parts allow contextual styling.

## Verification

The hosted browser fixture exercises actual interactions, safe state handling, disabled behavior, reconnect, and isolated companion components. A dual-instance demo is available at [Pages](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/label-duplex/demo.html). MIT covers original source only.
