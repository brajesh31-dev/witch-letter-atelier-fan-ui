# Pressed Leaf Accordion

Expand one caller-provided fictional botanical record at a time with keyboard heading focus.

## Install and use

Planned code-only package: `npm install @brajesh31-dev/wla-pressed-leaf-accordion --registry=https://npm.pkg.github.com`. Until publication is verified, use source.

```html
<script type="module" src="./index.js"></script>
<wla-pressed-leaf-accordion><span slot="title">Pressed Leaf Accordion</span></wla-pressed-leaf-accordion>
```

## Public contract

Up to 100 uniquely identified records with label and literal detail. Clicking header toggles single open region, Arrow Up/Down and Home/End move focus without opening. Programmatic open accepts known ID or null. User emits wla-leaf-accordion-change with previous and open.

Programmatic assignments are silent; interactive controls emit bubbling composed events where specified. Disabled state prevents user changes. Every instance owns independent state; listeners are removed on disconnect. Native controls have explicit labels and visible focus where present; reduced motion disables decorative animation. Supplied values are displayed as text, never markup. No remote services are called. Cream paper with vermilion and sage details is original. The title slot and panel/status parts allow contextual styling.

## Verification

The hosted browser fixture exercises actual component behavior, safe state handling, reconnect, and isolated companion components. A dual-instance demo is available at [Pages](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/pressed-leaf-accordion/demo.html). MIT covers original source only.
