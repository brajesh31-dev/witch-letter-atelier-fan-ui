# Paper Gauge

Set noncrossing accepted fictional paper weight bounds on a labeled gsm ruler.

## Install and use

[Public code-only package v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-paper-gauge): `npm install @brajesh31-dev/wla-paper-gauge@0.1.0 --registry=https://npm.pkg.github.com`. Publication and unauthenticated package listing confirmed. [Hosted package verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51769050182); [live Pages verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51769022492).

```html
<script type="module" src="./index.js"></script>
<wla-paper-gauge><span slot="title">Paper Gauge</span></wla-paper-gauge>
```

## Public contract

Positive integer gsm scale low/high 1–10000, low < high, minimum and maximum within scale and noncrossing. Native ranges clamp toward each other. Span is maximum minus minimum. User adjustment emits wla-paper-gauge-change with previous, range, span and endpoint.

Programmatic assignments are silent; user events bubble and are composed. Disabled state prevents user changes. Every instance owns independent state; listeners are removed on disconnect. Native controls have explicit labels and visible focus; reduced motion disables decorative animation. Supplied values are displayed as text, never markup. No remote services are called. Cream paper with vermilion and sage details is original. The title slot and panel/status parts allow contextual styling.

## Verification

The hosted browser fixture exercises actual interactions, safe state handling, disabled behavior, reconnect, and isolated companion components. A dual-instance demo is available at [Pages](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/paper-gauge/demo.html). MIT covers original source only.
