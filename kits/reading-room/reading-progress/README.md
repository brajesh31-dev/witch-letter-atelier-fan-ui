# Reading Progress

Track completed fictional pages, clamp to the total and show exact progress with a native indicator.

## Installation and usage

[Public code-only package v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-reading-progress): `npm install @brajesh31-dev/wla-reading-progress@0.1.0 --registry=https://npm.pkg.github.com`. Exact archive SHA512 and independent public listing verified via [hosted registry run](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51783003235) and [strict Pages verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51782597036).

```html
<script type="module" src="./index.js"></script>
<wla-reading-progress><span slot="title">Reading Progress</span></wla-reading-progress>
```

## Public contract

Total is a positive integer clamped 1–10,000; completed pages clamp from 0 to total. Assignments accept only finite numbers and are silent. Lowering total also clamps completed in one atomic change. Percent is the exact ratio multiplied by 100; visible text formats one decimal place. A native progress element exposes the same numerical relationship. The event includes previous, total, completed and percent.

Programmatic changes are silent; user interactions emit bubbling and composed `wla-reading-progress-change` events. Instance state is independently owned, and listeners are removed on disconnection. Caller-controlled strings are presented literally, not interpreted as markup. The original cream-paper layout is scoped to the host shadow tree, supports native keyboard and touch controls and visible focus, and avoids unnecessary motion. The title slot, exposed parts and `--wla-ink` / `--wla-paper` host custom properties support integration. No remote service is called.

## Browser verification

The contract fixture exercises real independent state, disabled paths, invalid values, safe literal content and reconnection as applicable. [Standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/reading-room/reading-progress/demo.html). MIT covers original code only.
