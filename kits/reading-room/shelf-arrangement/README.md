# Shelf Arrangement

Reorder caller-provided local books within shelves and transfer only into available shelf capacity.

## Installation and usage

Planned code-only package: `npm install @brajesh31-dev/wla-shelf-arrangement --registry=https://npm.pkg.github.com`. Use source until publication is verified.

```html
<script type="module" src="./index.js"></script>
<wla-shelf-arrangement><span slot="title">Shelf Arrangement</span></wla-shelf-arrangement>
```

## Public contract

Layout contains up to eight unique shelves, capacity integers 0–100, and up to 100 unique books assigned to existing shelves. Over-capacity or invalid records are rejected atomically. Move up/down reorders only within the current shelf; transfer chooses the next shelf with spare capacity in caller order, wrapping around, and appends there. Disabled or unavailable moves cannot change state. Focus returns to an enabled control for the moved book (or its focusable row when all moves are disabled). Event detail includes action, id, previous, layout and shelfCounts, copied from independent state.

Programmatic changes are silent unless otherwise noted; supported actual interactions emit bubbling and composed `wla-shelf-arrangement-change` events. Each instance owns separate state and removes listeners on disconnect. Literal text and original local visual state stay inside the shadow DOM. Native controls retain visible focus and keyboard operation; decorative motion follows reduced-motion preference. No remote artwork, fonts, audio or service is called. Use the title slot, exposed parts, and `--wla-ink` / `--wla-paper` properties to integrate the control.

## Browser verification

The contract fixture exercises two independent instances, actual transitions, meaningful invalid/disabled cases and reconnection. [Standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/reading-room/shelf-arrangement/demo.html). MIT applies to original code only.
