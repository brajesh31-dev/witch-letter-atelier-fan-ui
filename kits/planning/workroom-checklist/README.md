# Workroom Checklist

Complete fictional workroom tasks in prerequisite order, and reopen dependents when a required task is reopened.

## Installation and usage

Planned code-only package: `npm install @brajesh31-dev/wla-workroom-checklist --registry=https://npm.pkg.github.com`. Use source until publication is verified.

```html
<script type="module" src="./index.js"></script>
<wla-workroom-checklist><span slot="title">Workroom Checklist</span></wla-workroom-checklist>
```

## Public contract

Tasks contain up to 100 unique IDs, literal labels and prerequisite arrays of unique known IDs. Cycles and unknown prereqs are rejected atomically. A task may be checked only once all required IDs are completed; reopening a prerequisite cascades through all dependents, preserving unrelated tasks. Programmatic completed setter rejects incomplete dependency closures. blocked returns missing-prerequisite IDs; changedIds in events contains all real changes including cascaded unchecks. Native disabled states and visible explanation distinguish ready and blocked tasks.

Programmatic assignments are silent; user interactions emit bubbling and composed `wla-workroom-checklist-change` events. Every host owns independent state and clears listeners on disconnect. Native controls provide labels, visible focus and keyboard operation. Caller-provided values are displayed literally, never interpreted as markup. The original stationery visual system remains inside the shadow DOM and makes no external requests. Use the title slot, exposed parts, and `--wla-ink` / `--wla-paper` properties to integrate the control.

## Browser verification

The hosted contract checks actual state transitions, independent companion state, meaningful invalid and disabled paths, and reconnection. [Standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/planning/workroom-checklist/demo.html). MIT covers original code only.
