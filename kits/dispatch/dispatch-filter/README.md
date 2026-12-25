# Dispatch Filter

Filter caller-supplied fictional dispatch records by multiple explicit status checkboxes.

## Install and use

[Public code-only package v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-dispatch-filter): `npm install @brajesh31-dev/wla-dispatch-filter@0.1.0 --registry=https://npm.pkg.github.com`. Exact tar SHA-512 integrity and public listing confirmed in [hosted registry verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51778003461), and [strict Pages verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51777647065).

```html
<script type="module" src="./index.js"></script>
<wla-dispatch-filter><span slot="title">Dispatch Filter</span></wla-dispatch-filter>
```

## Public contract

Up to 500 records with unique IDs and status ready, held, sent, draft. OR selection across status checkboxes; no filter shows all. User toggle/clear emits wla-dispatch-filter-change with previous, filters, matchedIds, changed. Original records copied, not mutated.

Programmatic assignments are silent; interactive controls emit bubbling composed events where specified. Disabled state prevents user changes. Every instance owns independent state; listeners are removed on disconnect. Native controls have explicit labels and visible focus where present; reduced motion disables decorative animation. Supplied values are displayed as text, never markup. No remote services are called. Cream paper with vermilion and sage details is original. The title slot and panel/status parts allow contextual styling.

## Verification

The hosted browser fixture exercises actual component behavior, safe state handling, reconnect, and isolated companion components. A dual-instance demo is available at [Pages](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/dispatch/dispatch-filter/demo.html). MIT covers original source only.

## Native DOM API compatibility correction (v0.2.0)

v0.2.0 uses `matchedRecords` for matched records, restoring native `Element.matches(selector)`. Existing event payload fields and selection/filter semantics are unchanged. The older v0.1.0 archive is retained unchanged and has the historic getter collision. [Public code-only package v0.2.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-dispatch-filter): `npm install @brajesh31-dev/wla-dispatch-filter@0.2.0 --registry=https://npm.pkg.github.com`. Exact archive SHA512 and actual public listing verified via [hosted registry run](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51785735583), [strict Pages](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51785306649) and [strict TypeScript consumer/audit](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51784884979). Historical v0.1.0 remains unchanged; prior install description above refers to that historical version. The browser contract now asserts actual native DOM method behavior in addition to all previous component interactions.
