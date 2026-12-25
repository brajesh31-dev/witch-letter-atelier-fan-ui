# Batch Selector

Select eligible fictional parcels within a configurable count cap and compute actual selected weight.

## Installation and usage

[Public code-only package v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-batch-selector): `npm install @brajesh31-dev/wla-batch-selector@0.1.0 --registry=https://npm.pkg.github.com`. Exact archive SHA512 and actual public listing verified via [registry run](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51788834099), [all97 strict Pages](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51788504811), and [final preview strict TypeScript/audit](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51788160572).

```html
<script type="module" src="./index.js"></script>
<wla-batch-selector><span slot="title">Batch Selector</span></wla-batch-selector>
```

## Public contract

Parcels accept up to 100 unique IDs, labels, nonnegative integer grams up to 1,000,000 and an availability flag. Limit rounds and clamps 0–100. Selection cannot include held records or exceed limit. Select eligible to limit uses caller order, while individual checkboxes allow different eligible choices. Reducing the limit drops later selections in source order silently. The exact sum of selected weights is totalGrams. User event detail includes action, previous, selected, totalGrams and limit.

Programmatic assignments are silent; user interactions emit bubbling and composed `wla-batch-selector-change` events. Every host owns independent state and clears listeners on disconnect. Native controls provide labels, visible focus and keyboard operation. Caller-provided values are displayed literally, never interpreted as markup. The original stationery visual system remains inside the shadow DOM and makes no external requests. Use the title slot, exposed parts, and `--wla-ink` / `--wla-paper` properties to integrate the control.

## Browser verification

The hosted contract checks actual state transitions, independent companion state, meaningful invalid and disabled paths, and reconnection. [Standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/batch-selector/demo.html). MIT covers original code only.
