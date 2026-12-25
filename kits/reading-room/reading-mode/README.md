# Reading Mode

Choose a local light, sepia, night or device-following palette with actual contrast ratio.

## Installation and usage

[Public code-only package v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-reading-mode): `npm install @brajesh31-dev/wla-reading-mode@0.1.0 --registry=https://npm.pkg.github.com`. Exact archive SHA512 and actual public listing verified via [registry run](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51787228691), [strict Pages](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51786831245), [strict TypeScript/audit](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51786389958).

```html
<script type="module" src="./index.js"></script>
<wla-reading-mode><span slot="title">Reading Mode</span></wla-reading-mode>
```

## Public contract

Mode reflects light, sepia, night or system; invalid attributes fall back to light and invalid property values throw. System resolves using matchMedia and updates only the shadow sample when preference changes. Contrast is computed from WCAG relative luminance for the actual foreground and background palette, not an accessibility certification. Sample text is literal, up to 1,500 characters. Event detail includes action user/system, previous, previousResolved, mode, resolvedMode and actual contrast ratio; explicit property changes are silent.

Programmatic changes are silent unless otherwise noted; supported actual interactions emit bubbling and composed `wla-reading-mode-change` events. Each instance owns separate state and removes listeners on disconnect. Literal text and original local visual state stay inside the shadow DOM. Native controls retain visible focus and keyboard operation; decorative motion follows reduced-motion preference. No remote artwork, fonts, audio or service is called. Use the title slot, exposed parts, and `--wla-ink` / `--wla-paper` properties to integrate the control.

## Browser verification

The contract fixture exercises two independent instances, actual transitions, meaningful invalid/disabled cases and reconnection. [Standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/reading-room/reading-mode/demo.html). MIT applies to original code only.
