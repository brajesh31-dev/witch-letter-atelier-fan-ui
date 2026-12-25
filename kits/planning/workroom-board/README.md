# Workroom Board

Move caller-supplied local tasks into explicitly labeled waiting, active and filed lanes.

## Usage

```html
<script type="module" src="./index.js"></script>
<wla-workroom-board ></wla-workroom-board>
```

## Public component interface

The `tasks` property accepts a cloned array of unique nonempty string IDs, task title, and status waiting/active/done. Invalid data throws before the existing array is replaced. The `disabled` boolean prevents lane moves. Native select changes emit composed bubbling `wla-workroom-change` with a cloned task, previous status and new status. Replacing task data is silent.

## Accessibility, customization and motion

Use title and default slots for labels, and panel, board and status parts. Every card uses a labeled native status select, not drag only. Lane counts and names are text. Focus returns to the same card control after a move; reduced motion removes the brief arrival animation. No server writes or personal task access are performed by the control.

## Verification

Move one task and confirm independent instance state, event detail, focus preservation, disabled, safe text labels, validation of unknown statuses, and reconnect. Test using test.html. The fixture and standalone demonstration are independently runnable. Confirm hosted Actions and live gallery before describing them as complete.

## Installation

Public [GitHub package v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-workroom-board): `npm install @brajesh31-dev/wla-workroom-board@0.1.0 --registry=https://npm.pkg.github.com`. Original code-only inventory, actual browser and publication verification passed in [Actions 51746277080](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51746277080). The component was directly checked in the [nine-control live gallery](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/?v=a7961ee). License: original code MIT only.
