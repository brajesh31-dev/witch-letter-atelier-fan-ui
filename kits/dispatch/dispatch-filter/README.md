# Dispatch Filter

Filter caller-supplied fictional dispatch records by multiple explicit status checkboxes.

## Install and use

Planned code-only package: `npm install @brajesh31-dev/wla-dispatch-filter --registry=https://npm.pkg.github.com`. Until publication is verified, use source.

```html
<script type="module" src="./index.js"></script>
<wla-dispatch-filter><span slot="title">Dispatch Filter</span></wla-dispatch-filter>
```

## Public contract

Up to 500 records with unique IDs and status ready, held, sent, draft. OR selection across status checkboxes; no filter shows all. User toggle/clear emits wla-dispatch-filter-change with previous, filters, matchedIds, changed. Original records copied, not mutated.

Programmatic assignments are silent; interactive controls emit bubbling composed events where specified. Disabled state prevents user changes. Every instance owns independent state; listeners are removed on disconnect. Native controls have explicit labels and visible focus where present; reduced motion disables decorative animation. Supplied values are displayed as text, never markup. No remote services are called. Cream paper with vermilion and sage details is original. The title slot and panel/status parts allow contextual styling.

## Verification

The hosted browser fixture exercises actual component behavior, safe state handling, reconnect, and isolated companion components. A dual-instance demo is available at [Pages](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/dispatch-filter/demo.html). MIT covers original source only.
