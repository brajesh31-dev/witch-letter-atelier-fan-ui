# Bookplate Editor

Compose a fictional bookplate with independently editable title, subtitle and decorative border.

## Install and use

[Public code-only package v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-bookplate-editor): `npm install @brajesh31-dev/wla-bookplate-editor@0.1.0 --registry=https://npm.pkg.github.com`. Publication and unauthenticated package listing confirmed. [Hosted package verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51761976188); [live Pages verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51761943479).

```html
<script type="module" src="./index.js"></script>
<wla-bookplate-editor><span slot="title">Bookplate Editor</span></wla-bookplate-editor>
```

## Public contract

Text title up to 80 and subtitle up to 120 characters; border botanical, stamped or plain. Partial value patch updates atomically; invalid border rejects. User edit/reset emits wla-bookplate-change with previous, value and field. No personal information needed.

Programmatic assignments are silent; user events bubble and are composed. Disabled state prevents user changes. Every instance owns independent state; listeners are removed on disconnect. Native controls have explicit labels and visible focus; reduced motion disables decorative animation. Supplied values are displayed as text, never markup. No remote services are called. Cream paper with vermilion and sage details is original. The title slot and panel/status parts allow contextual styling.

## Verification

The hosted browser fixture exercises actual interactions, safe state handling, disabled behavior, reconnect, and isolated companion components. A dual-instance demo is available at [Pages](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/bookplate-editor/demo.html). MIT covers original source only.
