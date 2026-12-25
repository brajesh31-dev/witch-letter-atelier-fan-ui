# Task Notes

Attach literal comments to a selected caller-defined task and preserve separate unfinished local drafts.

## Installation and usage

[Public code-only package v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-task-notes): `npm install @brajesh31-dev/wla-task-notes@0.1.0 --registry=https://npm.pkg.github.com`. Exact archive SHA512 and independent public listing verified via [hosted registry run](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51783003235) and [strict Pages verification](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51782597036).

```html
<script type="module" src="./index.js"></script>
<wla-task-notes><span slot="title">Task Notes</span></wla-task-notes>
```

## Public contract

Tasks accept at most 40 unique IDs and labels; notes accept at most 200 unique IDs, a known task and 1–240 literal characters. Selection scopes rendered notes and unsent drafts to that task, restoring drafts when switching without transferring them. Adding and removing emits action, selected, previous, note, and cloned notes. Replacing tasks removes notes for absent IDs; programmatic changes are silent. Focus returns to the composer after add/remove.

Programmatic changes are silent; user interactions emit bubbling and composed `wla-task-notes-change` events. Instance state is independently owned, and listeners are removed on disconnection. Caller-controlled strings are presented literally, not interpreted as markup. The original cream-paper layout is scoped to the host shadow tree, supports native keyboard and touch controls and visible focus, and avoids unnecessary motion. The title slot, exposed parts and `--wla-ink` / `--wla-paper` host custom properties support integration. No remote service is called.

## Browser verification

The contract fixture exercises real independent state, disabled paths, invalid values, safe literal content and reconnection as applicable. [Standalone demo](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/kits/planning/task-notes/demo.html). MIT covers original code only.
