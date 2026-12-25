# Delivery Calendar

Navigate calendar months and select available fictional dispatch dates.

## Install and use

Planned code-only package: `npm install @brajesh31-dev/wla-delivery-calendar --registry=https://npm.pkg.github.com`. Until publication is verified, use source.

```html
<script type="module" src="./index.js"></script>
<wla-delivery-calendar><span slot="title">Delivery Calendar</span></wla-delivery-calendar>
```

## Public contract

Month 1900–2099 and 1–12; date availability accepts valid Gregorian YYYY-MM-DD strings. Adjacent navigation handles year rollover and leap days. Unavailable days disable; programmatic selection must be available or null. User selection emits wla-delivery-date-change with previous, selected, month; focus returns to selected button. No booking.

Programmatic assignments are silent; user events bubble and are composed. Disabled state prevents user changes. Every instance owns independent state; listeners are removed on disconnect. Native controls have explicit labels and visible focus; reduced motion disables decorative animation. Supplied values are displayed as text, never markup. No remote services are called. Cream paper with vermilion and sage details is original. The title slot and panel/status parts allow contextual styling.

## Verification

The hosted browser fixture exercises actual interactions, safe state handling, disabled behavior, reconnect, and isolated companion components. A dual-instance demo is available at [Pages](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/delivery-calendar/demo.html). MIT covers original source only.
