# Ink Swatch

Choose a supplied ink swatch and calculate contrast against a caller-set paper color.

## Install and use

[Public code-only package v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-ink-swatch): `npm install @brajesh31-dev/wla-ink-swatch@0.1.0 --registry=https://npm.pkg.github.com`. Publication and unauthenticated package listing confirmed. [Hosted package verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51765469260); [live Pages verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51765442000).

```html
<script type="module" src="./index.js"></script>
<wla-ink-swatch><span slot="title">Ink Swatch</span></wla-ink-swatch>
```

## Public contract

Up to 100 unique-ID six-digit hex swatches and paper in six-digit hex. Relative luminance is computed from sRGB using WCAG calculation; ratio ≥4.5 indicates normal text AA threshold. Low contrast preview is explicitly labeled and status remains readable. User selection emits wla-ink-change with previous, selected, result.

Programmatic assignments are silent; user events bubble and are composed. Disabled state prevents user changes. Every instance owns independent state; listeners are removed on disconnect. Native controls have explicit labels and visible focus; reduced motion disables decorative animation. Supplied values are displayed as text, never markup. No remote services are called. Cream paper with vermilion and sage details is original. The title slot and panel/status parts allow contextual styling.

## Verification

The hosted browser fixture exercises actual interactions, safe state handling, disabled behavior, reconnect, and isolated companion components. A dual-instance demo is available at [Pages](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/ink-swatch/demo.html). MIT covers original source only.
