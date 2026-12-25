# Contact Picker

Search caller-supplied fictional names and roles then select or clear a local contact.

## Install and use

Planned code-only package: `npm install @brajesh31-dev/wla-contact-picker --registry=https://npm.pkg.github.com`. Until publication is verified, use source.

```html
<script type="module" src="./index.js"></script>
<wla-contact-picker><span slot="title">Contact Picker</span></wla-contact-picker>
```

## Public contract

Up to 500 unique-ID fictional name and role records. Case-insensitive NFKC literal matching on name/role. Selection persists independently when filtered out, clear restores search focus. User emits wla-contact-change with previous, selected and contact. Never accesses real contact data.

Programmatic assignments are silent; user events bubble and are composed. Disabled state prevents user changes. Every instance owns independent state; listeners are removed on disconnect. Native controls have explicit labels and visible focus; reduced motion disables decorative animation. Supplied values are displayed as text, never markup. No remote services are called. Cream paper with vermilion and sage details is original. The title slot and panel/status parts allow contextual styling.

## Verification

The hosted browser fixture exercises actual interactions, safe state handling, disabled behavior, reconnect, and isolated companion components. A dual-instance demo is available at [Pages](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/contact-picker/demo.html). MIT covers original source only.
