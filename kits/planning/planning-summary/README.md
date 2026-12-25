# Planning Summary

Aggregate read-only caller task statuses and inspect a subset without modifying records.

## Install and use

[Public code-only package v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-planning-summary): `npm install @brajesh31-dev/wla-planning-summary@0.1.0 --registry=https://npm.pkg.github.com`. Publication and unauthenticated package listing confirmed. [Hosted package verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51765469260); [live Pages verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51765442000).

```html
<script type="module" src="./index.js"></script>
<wla-planning-summary><span slot="title">Planning Summary</span></wla-planning-summary>
```

## Public contract

At most 500 tasks with unique stable IDs and one of todo/doing/done. Tally counts and proportional graphic use complete data while native filter buttons only change visible records. User filter emits wla-summary-filter-change with previous, filter, counts and visible IDs. No task mutation or external access.

Programmatic assignments are silent; user events bubble and are composed. Disabled state prevents user changes. Every instance owns independent state; listeners are removed on disconnect. Native controls have explicit labels and visible focus; reduced motion disables decorative animation. Supplied values are displayed as text, never markup. No remote services are called. Cream paper with vermilion and sage details is original. The title slot and panel/status parts allow contextual styling.

## Verification

The hosted browser fixture exercises actual interactions, safe state handling, disabled behavior, reconnect, and isolated companion components. A dual-instance demo is available at [Pages](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/planning/planning-summary/demo.html). MIT covers original source only.
