# Progress Compare

Compare two completed/total values using proportional native bars and signed deltas.

## Install and use

Planned code-only package: `npm install @brajesh31-dev/wla-progress-compare --registry=https://npm.pkg.github.com`. Until publication is verified, use source.

```html
<script type="module" src="./index.js"></script>
<wla-progress-compare><span slot="title">Progress Compare</span></wla-progress-compare>
```

## Public contract

Total integer 1–1,000,000; completed integer 0–total. Normalized percentage is 100×completed/total; pointDelta = B% − A%, rawDelta = B completed − A completed. User switches difference mode or swaps supplied copies; emits wla-progress-compare-change with previous, values, mode, result, action.

Programmatic assignments are silent; interactive controls emit bubbling composed events where specified. Disabled state prevents user changes. Every instance owns independent state; listeners are removed on disconnect. Native controls have explicit labels and visible focus where present; reduced motion disables decorative animation. Supplied values are displayed as text, never markup. No remote services are called. Cream paper with vermilion and sage details is original. The title slot and panel/status parts allow contextual styling.

## Verification

The hosted browser fixture exercises actual component behavior, safe state handling, reconnect, and isolated companion components. A dual-instance demo is available at [Pages](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/planning/progress-compare/demo.html). MIT covers original source only.
