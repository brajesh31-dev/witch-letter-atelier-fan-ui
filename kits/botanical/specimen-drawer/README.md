# Specimen Drawer

Retrieve a single fictional archival specimen into a study tray and return it, without editing the stored collection.

## Installation and usage

[Public code-only package v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-specimen-drawer): `npm install @brajesh31-dev/wla-specimen-drawer@0.1.0 --registry=https://npm.pkg.github.com`. Exact archive SHA512 and independent public listing verified via [hosted registry run](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51781019427) and [strict Pages verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51780636388).

```html
<script type="module" src="./index.js"></script>
<wla-specimen-drawer><span slot="title">Specimen Drawer</span></wla-specimen-drawer>
```

## Public contract

The specimens property accepts up to 30 unique IDs and literal names/notes/glyphs. A selected ID or null denotes the single occupied study tray. Retrieval moves focus to Return; returning restores focus to the exact specimen button. Other specimen buttons remain disabled while occupied. Replacing a collection invalidating the selected ID clears it silently. Event detail is previous, selected, and a copied specimen or null.

Programmatic changes are silent. Actual interactions emit bubbling composed `wla-specimen-transfer` events. Each host owns separate state and cleans up listeners on disconnect. No remote requests are made. Values supplied by callers are displayed as text, not interpreted markup. Original cream-paper stationery styling is scoped to the shadow root; reduced motion disables decorative animation, and visible focus preserves keyboard navigation. Apply host CSS custom properties `--wla-ink` and `--wla-paper` and use the title slot to integrate the control with your application.

## Verification

The browser fixture tests two independent instances, actual state transitions, disabled behavior, literal input, and reconnection as applicable. [Standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/specimen-drawer/demo.html). MIT applies to original code only.
