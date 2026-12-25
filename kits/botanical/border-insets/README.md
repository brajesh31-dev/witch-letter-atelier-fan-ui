# Border Insets

Adjust four independent print mat borders and calculate remaining visible area.

## Install and use

[Public code-only package v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-border-insets): `npm install @brajesh31-dev/wla-border-insets@0.1.0 --registry=https://npm.pkg.github.com`. Publication and unauthenticated package listing confirmed. [Hosted package verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51756588791); [live Pages verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51756565948).

```html
<script type="module" src="./index.js"></script>
<wla-border-insets><span slot="title">Border Insets</span></wla-border-insets>
```

## Public contract

Each edge is integer 0–35 percent. Assign a partial object; invalid edges reject the entire update. The visible area is the product of remaining horizontal and vertical percentages divided by 100. User edits or reset emit wla-insets-change with previous, insets, side and visibleArea.

Programmatic assignments are silent; user events bubble and are composed. Disabled state prevents user changes. Every instance owns independent state and listeners are removed on disconnect. Native controls have explicit labels and visible focus; reduced motion disables decorative animation. Supplied values are displayed as text, never markup. No remote services are called. Cream paper with vermilion and sage details is original. The title slot and panel/status parts allow contextual styling.

## Verification

The hosted browser fixture exercises actual interactions, safe state handling, disabled behavior, reconnect, and isolated companion components. A dual-instance demo is available at [Pages](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/border-insets/demo.html). MIT covers original source only.
