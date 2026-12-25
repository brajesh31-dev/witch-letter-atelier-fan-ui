# Specimen Drawer

Retrieve a single fictional archival specimen into a study tray and return it, without editing the stored collection.

## Installation and usage

Planned code-only package: `npm install @brajesh31-dev/wla-specimen-drawer --registry=https://npm.pkg.github.com`. Use source until publication is verified.

```html
<script type="module" src="./index.js"></script>
<wla-specimen-drawer><span slot="title">Specimen Drawer</span></wla-specimen-drawer>
```

## Public contract

The specimens property accepts up to 30 unique IDs and literal names/notes/glyphs. A selected ID or null denotes the single occupied study tray. Retrieval moves focus to Return; returning restores focus to the exact specimen button. Other specimen buttons remain disabled while occupied. Replacing a collection invalidating the selected ID clears it silently. Event detail is previous, selected, and a copied specimen or null.

Programmatic changes are silent. Actual interactions emit bubbling composed `wla-specimen-transfer` events. Each host owns separate state and cleans up listeners on disconnect. No remote requests are made. Values supplied by callers are displayed as text, not interpreted markup. Original cream-paper stationery styling is scoped to the shadow root; reduced motion disables decorative animation, and visible focus preserves keyboard navigation. Apply host CSS custom properties `--wla-ink` and `--wla-paper` and use the title slot to integrate the control with your application.

## Verification

The browser fixture tests two independent instances, actual state transitions, disabled behavior, literal input, and reconnection as applicable. [Standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/specimen-drawer/demo.html). MIT applies to original code only.
