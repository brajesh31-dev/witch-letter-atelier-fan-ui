# Correspondence Tabs

Select independent accessible letter sections with roving keyboard navigation.

## Install and use

[Public code-only package v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-correspondence-tabs): `npm install @brajesh31-dev/wla-correspondence-tabs@0.1.0 --registry=https://npm.pkg.github.com`. Publication and unauthenticated package listing confirmed. [Hosted package verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51763110609); [live Pages verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51763085688).

```html
<script type="module" src="./index.js"></script>
<wla-correspondence-tabs><span slot="title">Correspondence Tabs</span></wla-correspondence-tabs>
```

## Public contract

Up to 50 unique-ID tabs, labels max 100, text max 10000 characters, per-tab disabled flag. Arrow Left/Right wrap enabled tabs, Home/End select first/last. Native activation automatically selects, restores focus and updates semantic tabpanel. User selection emits wla-tab-change with previous and selected.

Programmatic assignments are silent; user events bubble and are composed. Disabled state prevents user changes. Every instance owns independent state; listeners are removed on disconnect. Native controls have explicit labels and visible focus; reduced motion disables decorative animation. Supplied values are displayed as text, never markup. No remote services are called. Cream paper with vermilion and sage details is original. The title slot and panel/status parts allow contextual styling.

## Verification

The hosted browser fixture exercises actual interactions, safe state handling, disabled behavior, reconnect, and isolated companion components. A dual-instance demo is available at [Pages](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/correspondence-tabs/demo.html). MIT covers original source only.
