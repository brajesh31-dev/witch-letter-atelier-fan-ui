# Stamp Composer

Compose a fictional decorative ASCII monogram and choose a seal geometry.

## Install and use

Planned code-only package: `npm install @brajesh31-dev/wla-stamp-composer --registry=https://npm.pkg.github.com`. Until publication is verified, use source.

```html
<script type="module" src="./index.js"></script>
<wla-stamp-composer><span slot="title">Stamp Composer</span></wla-stamp-composer>
```

## Public contract

Monogram is normalized uppercase ASCII letters/digits only, up to six. Shapes round, diamond, oval; invalid shape rejects atomic patch. Native input/select update original visual seal. User changes and reset emit wla-stamp-change with previous, value, field. No identity or legal signature.

Programmatic assignments are silent; user events bubble and are composed. Disabled state prevents user changes. Every instance owns independent state; listeners are removed on disconnect. Native controls have explicit labels and visible focus; reduced motion disables decorative animation. Supplied values are displayed as text, never markup. No remote services are called. Cream paper with vermilion and sage details is original. The title slot and panel/status parts allow contextual styling.

## Verification

The hosted browser fixture exercises actual interactions, safe state handling, disabled behavior, reconnect, and isolated companion components. A dual-instance demo is available at [Pages](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/stamp-composer/demo.html). MIT covers original source only.
