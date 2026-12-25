# Reading Drawer

Open caller-supplied reading notes in a native modal drawer with focus return.

## Install and use

[Public code-only package v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-reading-drawer): `npm install @brajesh31-dev/wla-reading-drawer@0.1.0 --registry=https://npm.pkg.github.com`. Publication and unauthenticated package listing confirmed. [Hosted package verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51756588791); [live Pages verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51756565948).

```html
<script type="module" src="./index.js"></script>
<wla-reading-drawer><span slot="title">Reading Drawer</span></wla-reading-drawer>
```

## Public contract

Provide at most 100 unique-ID note records. show(id) opens a known note only when connected and enabled, returning success. close() is silent. User open/close/Escape emits wla-drawer-change with action, id and open. Native modal semantics trap focus; closing restores its trigger. Notes display literal text.

Programmatic assignments are silent; user events bubble and are composed. Disabled state prevents user changes. Every instance owns independent state and listeners are removed on disconnect. Native controls have explicit labels and visible focus; reduced motion disables decorative animation. Supplied values are displayed as text, never markup. No remote services are called. Cream paper with vermilion and sage details is original. The title slot and panel/status parts allow contextual styling.

## Verification

The hosted browser fixture exercises actual interactions, safe state handling, disabled behavior, reconnect, and isolated companion components. A dual-instance demo is available at [Pages](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/reading-room/reading-drawer/demo.html). MIT covers original source only.
