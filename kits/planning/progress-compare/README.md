# Progress Compare

Compare two completed/total values using proportional native bars and signed deltas.

## Install and use

[Public code-only package v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-progress-compare): `npm install @brajesh31-dev/wla-progress-compare@0.1.0 --registry=https://npm.pkg.github.com`. Publication and unauthenticated package listing confirmed. [Hosted package verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51771415756); [live Pages verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51771381423).

```html
<script type="module" src="./index.js"></script>
<wla-progress-compare><span slot="title">Progress Compare</span></wla-progress-compare>
```

## Public contract

Total integer 1–1,000,000; completed integer 0–total. Normalized percentage is 100×completed/total; pointDelta = B% − A%, rawDelta = B completed − A completed. User switches difference mode or swaps supplied copies; emits wla-progress-compare-change with previous, values, mode, result, action.

Programmatic assignments are silent; interactive controls emit bubbling composed events where specified. Disabled state prevents user changes. Every instance owns independent state; listeners are removed on disconnect. Native controls have explicit labels and visible focus where present; reduced motion disables decorative animation. Supplied values are displayed as text, never markup. No remote services are called. Cream paper with vermilion and sage details is original. The title slot and panel/status parts allow contextual styling.

## Verification

The hosted browser fixture exercises actual component behavior, safe state handling, reconnect, and isolated companion components. A dual-instance demo is available at [Pages](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/planning/progress-compare/demo.html). MIT covers original source only.
