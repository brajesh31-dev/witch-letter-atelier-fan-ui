# Color Harmony

Rotate a three-mode HSL palette and compute contrast-safe black or white ink.

## Install and use

[Public code-only package v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-color-harmony): `npm install @brajesh31-dev/wla-color-harmony@0.1.0 --registry=https://npm.pkg.github.com`. Publication and unauthenticated package listing confirmed. [Hosted package verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51760749689); [live Pages verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51760716296).

```html
<script type="module" src="./index.js"></script>
<wla-color-harmony><span slot="title">Color Harmony</span></wla-color-harmony>
```

## Public contract

Hue integer 0–359. Modes complementary 0/180 offsets, analogous -30/0/30, triadic 0/120/240. Colors use saturation 62% and lightness 50%, convert to rounded sRGB; ink choice maximizes WCAG relative-luminance contrast. Each user edit emits wla-harmony-change with previous, hue, mode, colors.

Programmatic assignments are silent; user events bubble and are composed. Disabled state prevents user changes. Every instance owns independent state; listeners are removed on disconnect. Native controls have explicit labels and visible focus; reduced motion disables decorative animation. Supplied values are displayed as text, never markup. No remote services are called. Cream paper with vermilion and sage details is original. The title slot and panel/status parts allow contextual styling.

## Verification

The hosted browser fixture exercises actual interactions, safe state handling, disabled behavior, reconnect, and isolated companion components. A dual-instance demo is available at [Pages](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/color-harmony/demo.html). MIT covers original source only.
