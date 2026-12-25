# Label Format

Select caller-supplied paper templates with a proportional local print preview.

## Install and use

Planned code-only package: `npm install @brajesh31-dev/wla-label-format --registry=https://npm.pkg.github.com`. Until publication is verified, use source.

```html
<script type="module" src="./index.js"></script>
<wla-label-format><span slot="title">Label Format</span></wla-label-format>
```

## Public contract

Provide up to 100 uniquely identified formats with width and height between 5 and 500 mm. Preview uses uniform scaling, preserving aspect. Empty formats disable picker. User change emits wla-label-format-change with previous, selected and format. No printing or shipping service is invoked.

Programmatic assignments are silent; user events bubble and are composed. Disabled state prevents user changes. Every instance owns independent state; listeners are removed on disconnect. Native controls have explicit labels and visible focus; reduced motion disables decorative animation. Supplied values are displayed as text, never markup. No remote services are called. Cream paper with vermilion and sage details is original. The title slot and panel/status parts allow contextual styling.

## Verification

The hosted browser fixture exercises actual interactions, safe state handling, disabled behavior, reconnect, and isolated companion components. A dual-instance demo is available at [Pages](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/label-format/demo.html). MIT covers original source only.
