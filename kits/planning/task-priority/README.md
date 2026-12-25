# Task Priority

Select one bounded configurable fictional priority with explanatory detail.

## Install and use

[Public code-only package v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-task-priority): `npm install @brajesh31-dev/wla-task-priority@0.1.0 --registry=https://npm.pkg.github.com`. Publication and unauthenticated package listing confirmed. [Hosted package verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51772661865); [live Pages verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51772623497).

```html
<script type="module" src="./index.js"></script>
<wla-task-priority><span slot="title">Task Priority</span></wla-task-priority>
```

## Public contract

2–10 caller-defined priority label/note records; level 1-based, replacement clamps. Native slider and step buttons change level; reset to middle (ceil). User emits wla-priority-change with previous, level and priority. No actual schedule mutation.

Programmatic assignments are silent; interactive controls emit bubbling composed events where specified. Disabled state prevents user changes. Every instance owns independent state; listeners are removed on disconnect. Native controls have explicit labels and visible focus where present; reduced motion disables decorative animation. Supplied values are displayed as text, never markup. No remote services are called. Cream paper with vermilion and sage details is original. The title slot and panel/status parts allow contextual styling.

## Verification

The hosted browser fixture exercises actual component behavior, safe state handling, reconnect, and isolated companion components. A dual-instance demo is available at [Pages](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/planning/task-priority/demo.html). MIT covers original source only.
