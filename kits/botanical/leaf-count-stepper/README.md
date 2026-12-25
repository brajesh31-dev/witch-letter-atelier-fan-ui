# Leaf Count Stepper

Increase or decrease an original decorative botanical motif with exactly the chosen number of vector leaves.

## Installation and usage

[Public code-only package v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-leaf-count-stepper): `npm install @brajesh31-dev/wla-leaf-count-stepper@0.1.0 --registry=https://npm.pkg.github.com`. Exact archive SHA512 and actual public listing verified via [registry run](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51787228691), [strict Pages](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51786831245), [strict TypeScript/audit](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51786389958).

```html
<script type="module" src="./index.js"></script>
<wla-leaf-count-stepper><span slot="title">Leaf Count Stepper</span></wla-leaf-count-stepper>
```

## Public contract

Maximum accepts finite numbers rounded and clamped to 1–24, count clamps from zero to maximum. Lowering maximum clamps count locally without emitting a user event. The SVG draws exactly count original leaf path elements, with spacing adjusted to stay within its viewbox. Native decrement and increment buttons disable at boundaries or when host disabled. Event detail contains previous, count, maximum.

Programmatic changes are silent unless otherwise noted; supported actual interactions emit bubbling and composed `wla-leaf-count-change` events. Each instance owns separate state and removes listeners on disconnect. Literal text and original local visual state stay inside the shadow DOM. Native controls retain visible focus and keyboard operation; decorative motion follows reduced-motion preference. No remote artwork, fonts, audio or service is called. Use the title slot, exposed parts, and `--wla-ink` / `--wla-paper` properties to integrate the control.

## Browser verification

The contract fixture exercises two independent instances, actual transitions, meaningful invalid/disabled cases and reconnection. [Standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/leaf-count-stepper/demo.html). MIT applies to original code only.
