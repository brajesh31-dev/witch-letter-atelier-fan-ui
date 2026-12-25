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

Planned code-only package: `npm install @brajesh31-dev/wla-workroom-board --registry=https://npm.pkg.github.com`. Until confirmed published, use source. License: original code MIT only.
