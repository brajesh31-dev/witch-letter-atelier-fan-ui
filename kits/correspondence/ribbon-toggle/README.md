# Ribbon Toggle

Toggle a local fictional stationery binding using native switch semantics.

## Install and use

[Public code-only package v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-ribbon-toggle): `npm install @brajesh31-dev/wla-ribbon-toggle@0.1.0 --registry=https://npm.pkg.github.com`. Exact archive SHA512 integrity and public listing verified in [hosted registry publication](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51779791921); [strict Pages verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51779400538).

```html
<script type="module" src="./index.js"></script>
<wla-ribbon-toggle><span slot="title">Ribbon Toggle</span></wla-ribbon-toggle>
```

## Public contract

Boolean bound and disabled attributes reflect properties; label max100 literal characters. Native switch activation toggles bound, updates aria-checked and ribbon geometry, emits wla-ribbon-change with previous and bound. Programmatic attribute/property changes silent.

Programmatic assignments are silent; interactive controls emit bubbling composed events where specified. Disabled state prevents user changes. Every instance owns independent state; listeners are removed on disconnect. Native controls have explicit labels and visible focus where present; reduced motion disables decorative animation. Supplied values are displayed as text, never markup. No remote services are called. Cream paper with vermilion and sage details is original. The title slot and panel/status parts allow contextual styling.

## Verification

The hosted browser fixture exercises actual component behavior, safe state handling, reconnect, and isolated companion components. A dual-instance demo is available at [Pages](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/ribbon-toggle/demo.html). MIT covers original source only.
