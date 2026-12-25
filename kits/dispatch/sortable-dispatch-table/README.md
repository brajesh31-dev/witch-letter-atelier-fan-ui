# Sortable Dispatch Table

Sort a native fictional dispatch register by destination, scheduled date or parcel count; ties retain caller order.

## Installation and usage

[Public code-only package v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-sortable-dispatch-table): `npm install @brajesh31-dev/wla-sortable-dispatch-table@0.1.0 --registry=https://npm.pkg.github.com`. Exact archive SHA512 and independent public listing verified via [hosted registry run](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51781019427) and [strict Pages verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51780636388).

```html
<script type="module" src="./index.js"></script>
<wla-sortable-dispatch-table><span slot="title">Sortable Dispatch Table</span></wla-sortable-dispatch-table>
```

## Public contract

Rows accept up to 200 unique IDs, literal destinations, valid ISO calendar dates, and nonnegative integer parcel counts 0–9999. The sort property accepts destination/date/parcels and ascending/descending; orderedRows returns copies with stable ties. Native table headers contain keyboard buttons and only the active column has aria-sort. Event detail copies previous and current sort descriptors and orderedIds.

Programmatic changes are silent. Actual interactions emit bubbling composed `wla-dispatch-sort` events. Each host owns separate state and cleans up listeners on disconnect. No remote requests are made. Values supplied by callers are displayed as text, not interpreted markup. Original cream-paper stationery styling is scoped to the shadow root; reduced motion disables decorative animation, and visible focus preserves keyboard navigation. Apply host CSS custom properties `--wla-ink` and `--wla-paper` and use the title slot to integrate the control with your application.

## Verification

The browser fixture tests two independent instances, actual state transitions, disabled behavior, literal input, and reconnection as applicable. [Standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/sortable-dispatch-table/demo.html). MIT applies to original code only.
