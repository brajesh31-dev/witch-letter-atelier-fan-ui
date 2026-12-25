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

Public [GitHub code-only package v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-pickup-queue): `npm install @brajesh31-dev/wla-pickup-queue@0.1.0 --registry=https://npm.pkg.github.com`. Hosted browser contract, exact inventory and registry publication passed in [Actions 51752902256](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51752902256). Public deployed JS and standalone demo match the tested source byte-for-byte in the [twenty-four-control gallery](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/?v=89522b7). License: original code MIT only.
