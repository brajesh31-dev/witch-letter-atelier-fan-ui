# Flower Calendar

Explore 12 caller-provided fictional month motifs with an original botanical illustration.

## Install and use

[Public code-only package v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-flower-calendar): `npm install @brajesh31-dev/wla-flower-calendar@0.1.0 --registry=https://npm.pkg.github.com`. Publication and unauthenticated package listing confirmed. [Hosted package verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51772661865); [live Pages verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51772623497).

```html
<script type="module" src="./index.js"></script>
<wla-flower-calendar><span slot="title">Flower Calendar</span></wla-flower-calendar>
```

## Public contract

Exactly one unique record per month 1–12, label/note literal text and six-digit hex color. Buttons select any month, previous/next wrap at year boundaries, direct month choice restores focus. User emits wla-flower-month-change with previous, month, entry. Decorative only, not gardening guidance.

Programmatic assignments are silent; interactive controls emit bubbling composed events where specified. Disabled state prevents user changes. Every instance owns independent state; listeners are removed on disconnect. Native controls have explicit labels and visible focus where present; reduced motion disables decorative animation. Supplied values are displayed as text, never markup. No remote services are called. Cream paper with vermilion and sage details is original. The title slot and panel/status parts allow contextual styling.

## Verification

The hosted browser fixture exercises actual component behavior, safe state handling, reconnect, and isolated companion components. A dual-instance demo is available at [Pages](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/botanical/flower-calendar/demo.html). MIT covers original source only.
