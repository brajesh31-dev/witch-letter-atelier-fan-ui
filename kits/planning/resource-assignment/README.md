# Resource Assignment

Assign fictional local tasks to resources with explicit hard capacity limits.

## Install and use

Planned code-only package: `npm install @brajesh31-dev/wla-resource-assignment --registry=https://npm.pkg.github.com`. Until publication is verified, use source.

```html
<script type="module" src="./index.js"></script>
<wla-resource-assignment><span slot="title">Resource Assignment</span></wla-resource-assignment>
```

## Public contract

Up to 30 unique resources with capacity 1–100 and 100 unique tasks. A task may use at most one resource. Assigning to a full resource rejects atomically; user options disable when unavailable. Unassignment frees capacity. Configuration replacement clears assignments. User change emits wla-resource-change with taskId, resourceId, previous, assignments and loads.

Programmatic assignments are silent; user events bubble and are composed. Disabled state prevents user changes. Every instance owns independent state; listeners are removed on disconnect. Native controls have explicit labels and visible focus; reduced motion disables decorative animation. Supplied values are displayed as text, never markup. No remote services are called. Cream paper with vermilion and sage details is original. The title slot and panel/status parts allow contextual styling.

## Verification

The hosted browser fixture exercises actual interactions, safe state handling, disabled behavior, reconnect, and isolated companion components. A dual-instance demo is available at [Pages](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/planning/resource-assignment/demo.html). MIT covers original source only.
