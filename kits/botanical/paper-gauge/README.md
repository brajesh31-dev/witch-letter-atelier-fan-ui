# Paper Gauge

Set noncrossing accepted fictional paper weight bounds on a labeled gsm ruler.

## Install and use

Planned code-only package: `npm install @brajesh31-dev/wla-paper-gauge --registry=https://npm.pkg.github.com`. Until publication is verified, use source.

```html
<script type="module" src="./index.js"></script>
<wla-paper-gauge><span slot="title">Paper Gauge</span></wla-paper-gauge>
```

## Public contract

Positive integer gsm scale low/high 1–10000, low < high, minimum and maximum within scale and noncrossing. Native ranges clamp toward each other. Span is maximum minus minimum. User adjustment emits wla-paper-gauge-change with previous, range, span and endpoint.

Programmatic assignments are silent; user events bubble and are composed. Disabled state prevents user changes. Every instance owns independent state; listeners are removed on disconnect. Native controls have explicit labels and visible focus; reduced motion disables decorative animation. Supplied values are displayed as text, never markup. No remote services are called. Cream paper with vermilion and sage details is original. The title slot and panel/status parts allow contextual styling.

## Verification

The hosted browser fixture exercises actual interactions, safe state handling, disabled behavior, reconnect, and isolated companion components. A dual-instance demo is available at [Pages](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/paper-gauge/demo.html). MIT covers original source only.
