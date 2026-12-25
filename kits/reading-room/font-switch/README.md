# Font Switch

Choose one of four system font stacks and apply it only to a literal sample letter.

## Installation and usage

[Public code-only package v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-font-switch): `npm install @brajesh31-dev/wla-font-switch@0.1.0 --registry=https://npm.pkg.github.com`. Exact archive SHA512 and actual public listing verified via [hosted registry run](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51785735583), [strict Pages](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51785306649) and [strict TypeScript consumer/audit](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51784884979).

```html
<script type="module" src="./index.js"></script>
<wla-font-switch><span slot="title">Font Switch</span></wla-font-switch>
```

## Public contract

styleChoice accepts serif, sans, mono or slab; unknown attributes fall back to serif and invalid property values throw. Native radios are mutually exclusive within each shadow root, and assigned styles affect only sample text. The actual installed font selected from each local system stack depends on the platform, so this does not promise a particular custom font. The sample accepts up to 1,500 literal characters. Event detail contains previous and styleChoice.

Programmatic changes are silent; user actions emit bubbling composed `wla-font-switch-change` events. Each host owns independent state; disconnected elements remove their listeners. Values supplied by callers are rendered as literal text. Native controls provide explicit labels, visible focus and keyboard navigation; local original cream-paper styling is scoped in shadow DOM, with no remote requests. Use title slot, exposed parts and `--wla-ink` / `--wla-paper` host CSS properties for integration.

## Verification

The browser fixture exercises actual state change, two independent instances, invalid/literal data, disabled paths and reconnection. [Standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/reading-room/font-switch/demo.html). MIT applies only to original source.
