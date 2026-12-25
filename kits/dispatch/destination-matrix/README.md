# Destination Matrix

Select a permitted fictional destination-route pair and reject incompatible combinations.

## Installation and usage

[Public code-only package v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-destination-matrix): `npm install @brajesh31-dev/wla-destination-matrix@0.1.0 --registry=https://npm.pkg.github.com`. Exact archive SHA512 and independent public listing verified via [hosted registry run](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51783003235) and [strict Pages verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51782597036).

```html
<script type="module" src="./index.js"></script>
<wla-destination-matrix><span slot="title">Destination Matrix</span></wla-destination-matrix>
```

## Public contract

The matrix has up to 20 destinations and 5 routes, each with a unique stable ID, and up to 100 unique permitted pairs. The selected property is a copied pair or null; disallowed pairs are rejected atomically. The native table has row and column headers, a keyboard-scrollable region for larger inputs, disabled invalid pair controls and explicit selection/clear. The event detail contains copied previous and selected values. No real routing is done.

Programmatic changes are silent; user interactions emit bubbling and composed `wla-destination-change` events. Instance state is independently owned, and listeners are removed on disconnection. Caller-controlled strings are presented literally, not interpreted as markup. The original cream-paper layout is scoped to the host shadow tree, supports native keyboard and touch controls and visible focus, and avoids unnecessary motion. The title slot, exposed parts and `--wla-ink` / `--wla-paper` host custom properties support integration. No remote service is called.

## Browser verification

The contract fixture exercises real independent state, disabled paths, invalid values, safe literal content and reconnection as applicable. [Standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/destination-matrix/demo.html). MIT covers original code only.
