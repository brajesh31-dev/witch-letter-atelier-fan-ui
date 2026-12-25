# Slot Capacity Meter

Allocate and remove fictional occupied storage positions, reporting per-slot and aggregate capacity.

## Installation and usage

[Public code-only package v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-slot-capacity-meter): `npm install @brajesh31-dev/wla-slot-capacity-meter@0.1.0 --registry=https://npm.pkg.github.com`. Exact archive SHA512 and actual public listing verified via [registry run](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51788834099), [all97 strict Pages](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51788504811), and [final preview strict TypeScript/audit](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51788160572).

```html
<script type="module" src="./index.js"></script>
<wla-slot-capacity-meter><span slot="title">Slot Capacity Meter</span></wla-slot-capacity-meter>
```

## Public contract

Up to 40 uniquely identified slots, capacity integer 0–1,000 and occupied integer 0–capacity. Replacing invalid data rejects atomically. Native progress elements expose each slot's actual occupancy with explicit occupied/capacity labels; totals returns copied capacity, occupied and remaining. Allocate and Remove are disabled at actual bounds. User changes emit id, previous, occupied, capacity, remaining, totals. Focus returns to the same enabled action or sibling control.

Programmatic assignments are silent; user interactions emit bubbling and composed `wla-slot-capacity-change` events. Every host owns independent state and clears listeners on disconnect. Native controls provide labels, visible focus and keyboard operation. Caller-provided values are displayed literally, never interpreted as markup. The original stationery visual system remains inside the shadow DOM and makes no external requests. Use the title slot, exposed parts, and `--wla-ink` / `--wla-paper` properties to integrate the control.

## Browser verification

The hosted contract checks actual state transitions, independent companion state, meaningful invalid and disabled paths, and reconnection. [Standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/slot-capacity-meter/demo.html). MIT covers original code only.
