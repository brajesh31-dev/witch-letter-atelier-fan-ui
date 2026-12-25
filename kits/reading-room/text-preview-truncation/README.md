# Text Preview Truncation

Expand or collapse caller-supplied text at a bounded grapheme-aware preview boundary.

## Install and use

[Public code-only package v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-text-preview-truncation): `npm install @brajesh31-dev/wla-text-preview-truncation@0.1.0 --registry=https://npm.pkg.github.com`. Publication and unauthenticated package listing confirmed. [Hosted package verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51769050182); [live Pages verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51769022492).

```html
<script type="module" src="./index.js"></script>
<wla-text-preview-truncation><span slot="title">Text Preview Truncation</span></wla-text-preview-truncation>
```

## Public contract

Text limited to 10,000 graphemes with Intl.Segmenter where supported, otherwise Unicode code points. Limit integer 1–10,000. Collapsed preview adds ellipsis only when truncated; expanded shows complete bounded text. Short text disables toggle. User event wla-preview-expand-change includes previous, expanded, count, limit.

Programmatic assignments are silent; user events bubble and are composed. Disabled state prevents user changes. Every instance owns independent state; listeners are removed on disconnect. Native controls have explicit labels and visible focus; reduced motion disables decorative animation. Supplied values are displayed as text, never markup. No remote services are called. Cream paper with vermilion and sage details is original. The title slot and panel/status parts allow contextual styling.

## Verification

The hosted browser fixture exercises actual interactions, safe state handling, disabled behavior, reconnect, and isolated companion components. A dual-instance demo is available at [Pages](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/reading-room/text-preview-truncation/demo.html). MIT covers original source only.
