# Reading Drawer

Open caller-supplied reading notes in a native modal drawer with focus return.

## Install and use

Planned code-only package: `npm install @brajesh31-dev/wla-reading-drawer --registry=https://npm.pkg.github.com`. Until publication is verified, use source.

```html
<script type="module" src="./index.js"></script>
<wla-reading-drawer><span slot="title">Reading Drawer</span></wla-reading-drawer>
```

## Public contract

Provide at most 100 unique-ID note records. show(id) opens a known note only when connected and enabled, returning success. close() is silent. User open/close/Escape emits wla-drawer-change with action, id and open. Native modal semantics trap focus; closing restores its trigger. Notes display literal text.

Programmatic assignments are silent; user events bubble and are composed. Disabled state prevents user changes. Every instance owns independent state and listeners are removed on disconnect. Native controls have explicit labels and visible focus; reduced motion disables decorative animation. Supplied values are displayed as text, never markup. No remote services are called. Cream paper with vermilion and sage details is original. The title slot and panel/status parts allow contextual styling.

## Verification

The hosted browser fixture exercises actual interactions, safe state handling, disabled behavior, reconnect, and isolated companion components. A dual-instance demo is available at [Pages](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/reading-room/reading-drawer/demo.html). MIT covers original source only.
