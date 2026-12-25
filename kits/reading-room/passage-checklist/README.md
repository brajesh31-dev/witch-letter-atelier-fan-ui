# Passage Checklist

Mark original fictional study passages read, tracking required and optional completion separately.

## Installation and usage

[Public code-only package v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-passage-checklist): `npm install @brajesh31-dev/wla-passage-checklist@0.1.0 --registry=https://npm.pkg.github.com`. Exact archive SHA512 and actual public listing verified via [registry run](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51788834099), [all97 strict Pages](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51788504811), and [final preview strict TypeScript/audit](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51788160572).

```html
<script type="module" src="./index.js"></script>
<wla-passage-checklist><span slot="title">Passage Checklist</span></wla-passage-checklist>
```

## Public contract

Up to 100 unique passage IDs, literal titles/text and required boolean. Completed IDs are unique known ones. Required and optional totals are independently calculated. Native progress is required-only, so optional work does not inflate required completion. When no required items exist the progress uses effective max1 and explicit aria-valuetext 0 of 0 required. Reset restores focus to the first reading checkbox. Event detail includes action, id, previous, completed and summary.

Programmatic assignments are silent; user interactions emit bubbling and composed `wla-passage-checklist-change` events. Every host owns independent state and clears listeners on disconnect. Native controls provide labels, visible focus and keyboard operation. Caller-provided values are displayed literally, never interpreted as markup. The original stationery visual system remains inside the shadow DOM and makes no external requests. Use the title slot, exposed parts, and `--wla-ink` / `--wla-paper` properties to integrate the control.

## Browser verification

The hosted contract checks actual state transitions, independent companion state, meaningful invalid and disabled paths, and reconnection. [Standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/reading-room/passage-checklist/demo.html). MIT covers original code only.
