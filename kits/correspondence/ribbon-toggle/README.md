# Ribbon Toggle

Toggle a local fictional stationery binding using native switch semantics.

## Install and use

Planned code-only package: `npm install @brajesh31-dev/wla-ribbon-toggle --registry=https://npm.pkg.github.com`. Until publication is verified, use source.

```html
<script type="module" src="./index.js"></script>
<wla-ribbon-toggle><span slot="title">Ribbon Toggle</span></wla-ribbon-toggle>
```

## Public contract

Boolean bound and disabled attributes reflect properties; label max100 literal characters. Native switch activation toggles bound, updates aria-checked and ribbon geometry, emits wla-ribbon-change with previous and bound. Programmatic attribute/property changes silent.

Programmatic assignments are silent; interactive controls emit bubbling composed events where specified. Disabled state prevents user changes. Every instance owns independent state; listeners are removed on disconnect. Native controls have explicit labels and visible focus where present; reduced motion disables decorative animation. Supplied values are displayed as text, never markup. No remote services are called. Cream paper with vermilion and sage details is original. The title slot and panel/status parts allow contextual styling.

## Verification

The hosted browser fixture exercises actual component behavior, safe state handling, reconnect, and isolated companion components. A dual-instance demo is available at [Pages](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/ribbon-toggle/demo.html). MIT covers original source only.
