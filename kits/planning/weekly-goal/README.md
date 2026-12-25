# Weekly Goal

Increment, decrement and reset a bounded fictional weekly completion goal.

## Install and use

Planned code-only package: `npm install @brajesh31-dev/wla-weekly-goal --registry=https://npm.pkg.github.com`. Until publication is verified, use source.

```html
<script type="module" src="./index.js"></script>
<wla-weekly-goal><span slot="title">Weekly Goal</span></wla-weekly-goal>
```

## Public contract

Integer goal 1–52, completed 0–goal. Changing goal clamps count; complete one, undo one, reset zero. User emits wla-weekly-goal-change with previous, completed, goal, remaining, action. Native progress and illustrated completion cells reflect the same real data.

Programmatic assignments are silent; interactive controls emit bubbling composed events where specified. Disabled state prevents user changes. Every instance owns independent state; listeners are removed on disconnect. Native controls have explicit labels and visible focus where present; reduced motion disables decorative animation. Supplied values are displayed as text, never markup. No remote services are called. Cream paper with vermilion and sage details is original. The title slot and panel/status parts allow contextual styling.

## Verification

The hosted browser fixture exercises actual component behavior, safe state handling, reconnect, and isolated companion components. A dual-instance demo is available at [Pages](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/planning/weekly-goal/demo.html). MIT covers original source only.
