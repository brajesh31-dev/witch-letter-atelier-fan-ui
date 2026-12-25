# Letter Stack

Reorder caller-supplied fictional draft records with pointer drag and accessible move buttons.

## Install and use

[Public code-only package v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-letter-stack): `npm install @brajesh31-dev/wla-letter-stack@0.1.0 --registry=https://npm.pkg.github.com`. Publication and unauthenticated package listing confirmed. [Hosted package verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51772661865); [live Pages verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51772623497).

```html
<script type="module" src="./index.js"></script>
<wla-letter-stack><span slot="title">Letter Stack</span></wla-letter-stack>
```

## Public contract

Up to 100 unique-ID drafts. Order assignment must be complete permutation. Drag onto a draft to move to its former index; buttons move one position and restore sensible focus. User operations emit wla-letter-stack-change with previous, order, id, from (zero-based), to and source. Drop never accepts external data.

Programmatic assignments are silent; interactive controls emit bubbling composed events where specified. Disabled state prevents user changes. Every instance owns independent state; listeners are removed on disconnect. Native controls have explicit labels and visible focus where present; reduced motion disables decorative animation. Supplied values are displayed as text, never markup. No remote services are called. Cream paper with vermilion and sage details is original. The title slot and panel/status parts allow contextual styling.

## Verification

The hosted browser fixture exercises actual component behavior, safe state handling, reconnect, and isolated companion components. A dual-instance demo is available at [Pages](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/correspondence/letter-stack/demo.html). MIT covers original source only.
