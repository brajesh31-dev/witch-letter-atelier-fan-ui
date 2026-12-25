# Envelope Insert

Pack and remove uniquely identified fictional stationery inserts within a bounded thickness.

## Install and use

Planned code-only package: `npm install @brajesh31-dev/wla-envelope-insert --registry=https://npm.pkg.github.com`. Until publication is verified, use source.

```html
<script type="module" src="./index.js"></script>
<wla-envelope-insert><span slot="title">Envelope Insert</span></wla-envelope-insert>
```

## Public contract

Up to 100 records with unique ID and integer thickness 1–1000. Capacity 1–1000; cannot reduce below packed units. Item replacement clears selection; invalid selected assignment rejects atomically. Buttons disable when capacity insufficient. User add/remove emits wla-insert-change with previous, selected, used, remaining, id and action. Focus restored on the exact action button.

Programmatic assignments are silent; user events bubble and are composed. Disabled state prevents user changes. Every instance owns independent state; listeners are removed on disconnect. Native controls have explicit labels and visible focus; reduced motion disables decorative animation. Supplied values are displayed as text, never markup. No remote services are called. Cream paper with vermilion and sage details is original. The title slot and panel/status parts allow contextual styling.

## Verification

The hosted browser fixture exercises actual interactions, safe state handling, disabled behavior, reconnect, and isolated companion components. A dual-instance demo is available at [Pages](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/envelope-insert/demo.html). MIT covers original source only.
