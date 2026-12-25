# Quote Card

Choose caller-supplied original/local text excerpts with source caption and a readable preview.

## Install and use

[Public code-only package v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-quote-card): `npm install @brajesh31-dev/wla-quote-card@0.1.0 --registry=https://npm.pkg.github.com`. Publication and unauthenticated package listing confirmed. [Hosted package verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51773953904); [live Pages verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51773925334).

```html
<script type="module" src="./index.js"></script>
<wla-quote-card><span slot="title">Quote Card</span></wla-quote-card>
```

## Public contract

Up to 100 unique-ID excerpts, title max100, text max4000, source max200; literal safe rendering. Default prose is original fictional sample material. Empty collection disables select; replacement retains selection if possible. User emits wla-quote-change with previous, selected and quote. No external fetching.

Programmatic assignments are silent; interactive controls emit bubbling composed events where specified. Disabled state prevents user changes. Every instance owns independent state; listeners are removed on disconnect. Native controls have explicit labels and visible focus where present; reduced motion disables decorative animation. Supplied values are displayed as text, never markup. No remote services are called. Cream paper with vermilion and sage details is original. The title slot and panel/status parts allow contextual styling.

## Verification

The hosted browser fixture exercises actual component behavior, safe state handling, reconnect, and isolated companion components. A dual-instance demo is available at [Pages](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/reading-room/quote-card/demo.html). MIT covers original source only.
