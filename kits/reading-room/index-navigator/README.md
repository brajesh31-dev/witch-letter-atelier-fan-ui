# Index Navigator

Jump to an alphabetically grouped caller-supplied reading index.

## Install and use

[Public code-only package v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-index-navigator): `npm install @brajesh31-dev/wla-index-navigator@0.1.0 --registry=https://npm.pkg.github.com`. Publication and unauthenticated package listing confirmed. [Hosted package verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51766581502); [live Pages verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51766554309).

```html
<script type="module" src="./index.js"></script>
<wla-index-navigator><span slot="title">Index Navigator</span></wla-index-navigator>
```

## Public contract

Up to 500 uniquely identified reading entries. Group A–Z by initial after NFKD mark removal, otherwise #. Alphabet controls disable empty groups, jump scroll and focus to actual heading, and emit wla-index-jump with previous, selected and record IDs. No external navigation.

Programmatic assignments are silent; user events bubble and are composed. Disabled state prevents user changes. Every instance owns independent state; listeners are removed on disconnect. Native controls have explicit labels and visible focus; reduced motion disables decorative animation. Supplied values are displayed as text, never markup. No remote services are called. Cream paper with vermilion and sage details is original. The title slot and panel/status parts allow contextual styling.

## Verification

The hosted browser fixture exercises actual interactions, safe state handling, disabled behavior, reconnect, and isolated companion components. A dual-instance demo is available at [Pages](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/reading-room/index-navigator/demo.html). MIT covers original source only.
