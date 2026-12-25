# Book Spine Picker

Choose one available caller-supplied fictional book spine, with readable cover labels.

## Install and use

Planned code-only package: `npm install @brajesh31-dev/wla-book-spine-picker --registry=https://npm.pkg.github.com`. Until publication is verified, use source.

```html
<script type="module" src="./index.js"></script>
<wla-book-spine-picker><span slot="title">Book Spine Picker</span></wla-book-spine-picker>
```

## Public contract

Up to 100 unique-ID books with literal title/detail, six-digit hex cover and availability. Best black/white label ink computed from sRGB luminance. One available book selected or null; replacement clears invalid selections. User emits wla-book-spine-change with previous, selected and book.

Programmatic assignments are silent; interactive controls emit bubbling composed events where specified. Disabled state prevents user changes. Every instance owns independent state; listeners are removed on disconnect. Native controls have explicit labels and visible focus where present; reduced motion disables decorative animation. Supplied values are displayed as text, never markup. No remote services are called. Cream paper with vermilion and sage details is original. The title slot and panel/status parts allow contextual styling.

## Verification

The hosted browser fixture exercises actual component behavior, safe state handling, reconnect, and isolated companion components. A dual-instance demo is available at [Pages](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/reading-room/book-spine-picker/demo.html). MIT covers original source only.
