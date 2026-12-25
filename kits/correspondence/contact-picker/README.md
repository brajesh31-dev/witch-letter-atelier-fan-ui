# Contact Picker

Search caller-supplied fictional names and roles then select or clear a local contact.

## Install and use

[Public code-only package v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-contact-picker): `npm install @brajesh31-dev/wla-contact-picker@0.1.0 --registry=https://npm.pkg.github.com`. Publication and unauthenticated package listing confirmed. [Hosted package verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51770234774); [live Pages verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51770203208).

```html
<script type="module" src="./index.js"></script>
<wla-contact-picker><span slot="title">Contact Picker</span></wla-contact-picker>
```

## Public contract

Up to 500 unique-ID fictional name and role records. Case-insensitive NFKC literal matching on name/role. Selection persists independently when filtered out, clear restores search focus. User emits wla-contact-change with previous, selected and contact. Never accesses real contact data.

Programmatic assignments are silent; user events bubble and are composed. Disabled state prevents user changes. Every instance owns independent state; listeners are removed on disconnect. Native controls have explicit labels and visible focus; reduced motion disables decorative animation. Supplied values are displayed as text, never markup. No remote services are called. Cream paper with vermilion and sage details is original. The title slot and panel/status parts allow contextual styling.

## Verification

The hosted browser fixture exercises actual interactions, safe state handling, disabled behavior, reconnect, and isolated companion components. A dual-instance demo is available at [Pages](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/contact-picker/demo.html). MIT covers original source only.

## Native DOM API compatibility correction (v0.2.0)

v0.2.0 uses `matchedContacts` for matched records, restoring native `Element.matches(selector)`. Existing event payload fields and selection/filter semantics are unchanged. The older v0.1.0 archive is retained unchanged and has the historic getter collision. [Public code-only package v0.2.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-contact-picker): `npm install @brajesh31-dev/wla-contact-picker@0.2.0 --registry=https://npm.pkg.github.com`. Exact archive SHA512 and actual public listing verified via [hosted registry run](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51785735583), [strict Pages](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51785306649) and [strict TypeScript consumer/audit](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51784884979). Historical v0.1.0 remains unchanged; prior install description above refers to that historical version. The browser contract now asserts actual native DOM method behavior in addition to all previous component interactions.
