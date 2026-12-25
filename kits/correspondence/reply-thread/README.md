# Reply Thread

Expand nested fictional correspondence replies with independent thread state.

## Install and use

[Public code-only package v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-reply-thread): `npm install @brajesh31-dev/wla-reply-thread@0.1.0 --registry=https://npm.pkg.github.com`. Publication and unauthenticated package listing confirmed. [Hosted package verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51767802600); [live Pages verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51767757630).

```html
<script type="module" src="./index.js"></script>
<wla-reply-thread><span slot="title">Reply Thread</span></wla-reply-thread>
```

## Public contract

Up to 150 unique-ID fictional messages, max depth eight, bounded sender and message text. Expand/collapse actual reply branches; nested expansion persists when ancestor temporarily closes. Assign expanded branch IDs silently. User toggles emit wla-reply-toggle with previous, expanded, id and visibleIds. No messages are sent.

Programmatic assignments are silent; user events bubble and are composed. Disabled state prevents user changes. Every instance owns independent state; listeners are removed on disconnect. Native controls have explicit labels and visible focus; reduced motion disables decorative animation. Supplied values are displayed as text, never markup. No remote services are called. Cream paper with vermilion and sage details is original. The title slot and panel/status parts allow contextual styling.

## Verification

The hosted browser fixture exercises actual interactions, safe state handling, disabled behavior, reconnect, and isolated companion components. A dual-instance demo is available at [Pages](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/reply-thread/demo.html). MIT covers original source only.
