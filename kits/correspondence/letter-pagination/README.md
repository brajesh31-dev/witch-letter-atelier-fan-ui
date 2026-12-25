# Letter Pagination

Navigate multi-page local text by previous, next and direct jump.

## Install and use

Planned code-only package: `npm install @brajesh31-dev/wla-letter-pagination --registry=https://npm.pkg.github.com`. Until publication is verified, use source.

```html
<script type="module" src="./index.js"></script>
<wla-letter-pagination><span slot="title">Letter Pagination</span></wla-letter-pagination>
```

## Public contract

page is 1-based and becomes zero only when pages is empty. Assigning pages clamps the current page; invalid page assignment throws RangeError. Up to 500 pages of 10,000 characters. User navigation emits wla-page-change with page, previous and count.

All assignments are silent; user events bubble and are composed. Disabled state prevents user changes. Every instance owns independent state and listeners are removed on disconnect. Native controls have explicit labels and visible focus; reduced motion disables decorative animation. Supplied values are displayed as text, never markup. No remote services are called. Cream paper with stamped vermilion and sage details is original. The title slot and panel/status parts allow contextual styling.

## Verification

The independent hosted browser fixture exercises actual interactions, safe state handling, disabled behavior, reconnect, and isolated companion components. A dual-instance demo is available at [Pages](/witch-letter-atelier-fan-ui/kits/correspondence/letter-pagination/demo.html). MIT covers original source only.
