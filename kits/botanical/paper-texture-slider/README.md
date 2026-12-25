# Paper Texture Slider

Adjust a generated cross-grain sample by a bounded percentage; reset restores the default, with no physical paper measurement.

## Installation and usage

[Public code-only package v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-paper-texture-slider): `npm install @brajesh31-dev/wla-paper-texture-slider@0.1.0 --registry=https://npm.pkg.github.com`. Exact archive SHA512 and independent public listing verified via [hosted registry run](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51781019427) and [strict Pages verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51780636388).

```html
<script type="module" src="./index.js"></script>
<wla-paper-texture-slider><span slot="title">Paper Texture Slider</span></wla-paper-texture-slider>
```

## Public contract

Intensity is finite, clamped 0–100 and rounded to steps of 5; malformed attributes fall back to 30. The native range control exposes percent text to assistive technology. Reset emits only when state actually changes. Event detail is intensity and previous. The texture is a local CSS cross-grain sample, not simulated paper strength.

Programmatic changes are silent. Actual interactions emit bubbling composed `wla-texture-change` events. Each host owns separate state and cleans up listeners on disconnect. No remote requests are made. Values supplied by callers are displayed as text, not interpreted markup. Original cream-paper stationery styling is scoped to the shadow root; reduced motion disables decorative animation, and visible focus preserves keyboard navigation. Apply host CSS custom properties `--wla-ink` and `--wla-paper` and use the title slot to integrate the control with your application.

## Verification

The browser fixture tests two independent instances, actual state transitions, disabled behavior, literal input, and reconnection as applicable. [Standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/paper-texture-slider/demo.html). MIT applies to original code only.
