# Signature Field

Create original fictional decorative flourishes by pointer or accessible motif buttons.

## Install and use

Planned code-only package: `npm install @brajesh31-dev/wla-signature-field --registry=https://npm.pkg.github.com`. Until publication is verified, use source.

```html
<script type="module" src="./index.js"></script>
<wla-signature-field><span slot="title">Signature Field</span></wla-signature-field>
```

## Public contract

Up to 40 strokes, each 2–1000 coordinate pairs within a 200 × 100 normalized viewport. Draw with pointer or add wave/leaf using native keyboard-accessible buttons. Undo removes last stroke; Clear removes all. User changes emit wla-flourish-change with action, previous, and strokes. Never enter a real signature.

Programmatic assignments are silent; user events bubble and are composed. Disabled state prevents user changes. Every instance owns independent state; listeners are removed on disconnect. Native controls have explicit labels and visible focus; reduced motion disables decorative animation. Supplied values are displayed as text, never markup. No remote services are called. Cream paper with vermilion and sage details is original. The title slot and panel/status parts allow contextual styling.

## Verification

The hosted browser fixture exercises actual interactions, safe state handling, disabled behavior, reconnect, and isolated companion components. A dual-instance demo is available at [Pages](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/signature-field/demo.html). MIT covers original source only.
