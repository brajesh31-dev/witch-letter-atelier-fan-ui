# Stage History

Apply local workflow stages, undo and redo within a bounded linear history.

## Usage

```html
<script type="module" src="./index.js"></script>
<wla-stage-history ></wla-stage-history>
```

## Public component interface

Assign stages to 1–20 nonempty unique names; setter resets history to first stage and index zero. Getter returns a fresh stage array. history returns a fresh ordered array, index is zero-based cursor, current is the effective stage. Apply after undo truncates future history and creates a new path. History retains at most 100 entries; undo/redo are bounded. User actions emit composed bubbling wla-stage-history-change with action, previous, current, index, and history. Programmatic stages replacement silent; disabled blocks edits.

## Accessibility, customization and lifecycle

Native labeled select and apply, undo, redo buttons with visible disabled states at boundaries. Semantic ordered history marks current stage using aria-current=step, redoable records are explicitly labeled. Title slot, panel/stage-select/history/status parts. No remote workboard updates.

## Verification

Test linear apply sequence, undo and redo, branch truncation after undo, independent companion, disabled, safe stage replacement and reconnect. See `test.html` for the independent browser fixture and `demo.html` for two separate instances.

## Installation

Public [GitHub code-only package v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-stage-history): `npm install @brajesh31-dev/wla-stage-history@0.1.0 --registry=https://npm.pkg.github.com`. Actual hosted browser fixture, exact package inventory, and registry publication passed in [Actions 51754011874](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51754011874). Deployed JS and demo match the hosted-tested source byte-for-byte in the [twenty-seven-control gallery](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/?v=3850b5d). License: original code MIT only.
