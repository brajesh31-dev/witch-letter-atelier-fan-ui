# Postmark Clock

Choose a valid fictional local calendar date and time for a stamped preview.

## Install and use

[Public code-only package v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-postmark-clock): `npm install @brajesh31-dev/wla-postmark-clock@0.1.0 --registry=https://npm.pkg.github.com`. Publication and unauthenticated package listing confirmed. [Hosted package verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51760749689); [live Pages verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51760716296).

```html
<script type="module" src="./index.js"></script>
<wla-postmark-clock><span slot="title">Postmark Clock</span></wla-postmark-clock>
```

## Public contract

Date accepts real calendar dates in 1900–2099, including leap-year handling; time accepts exact local HH:MM 24-hour notation. Apply updates the stamp and emits wla-postmark-change with previous/value only if changed. No timezone conversion or network dispatch.

Programmatic assignments are silent; user events bubble and are composed. Disabled state prevents user changes. Every instance owns independent state; listeners are removed on disconnect. Native controls have explicit labels and visible focus; reduced motion disables decorative animation. Supplied values are displayed as text, never markup. No remote services are called. Cream paper with vermilion and sage details is original. The title slot and panel/status parts allow contextual styling.

## Verification

The hosted browser fixture exercises actual interactions, safe state handling, disabled behavior, reconnect, and isolated companion components. A dual-instance demo is available at [Pages](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/postmark-clock/demo.html). MIT covers original source only.
