# Pickup Queue

Advance the earliest fictional package in a FIFO queue and undo the most recent dispatch.

## Usage

```html
<script type="module" src="./index.js"></script>
<wla-pickup-queue ></wla-pickup-queue>
```

## Public component interface

Assign items to up to 100 unique nonempty string-id rows with labels, replacing queue and resetting dispatch history. Getters items, waiting, completed return cloned copies. Advance removes the first waiting item and appends it to dispatched; undo pops the latest dispatched item and places it first in waiting. Native user actions emit composed bubbling wla-pickup-change with action, cloned item, waiting and completed. Programmatic replacement silent; disabled prevents actions. This is local fictional workflow state, not actual delivery or dispatch.

## Accessibility, customization and lifecycle

Native Advance next and Undo last buttons are disabled at their respective boundaries, two labeled ordered lanes present waiting and dispatched items, and status text reports counts/next item. Title/default slots, panel/waiting/completed/status parts; literal text labels, no external messages. Reduced motion suppresses arrival animation.

## Verification

Exercise FIFO order, recent dispatch undo restoring the first waiting item, independent companion state, reset via replacing items, literal text and boundaries after reconnect. See `test.html` for the independent browser fixture and `demo.html` for two separate live instances.

## Installation

Planned code-only package: `npm install @brajesh31-dev/wla-pickup-queue --registry=https://npm.pkg.github.com`. Until publication is verified, use source. License: original code MIT only.
