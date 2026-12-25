# Dispatch Window

Native radio selection for an available postal departure. The illustrated letter marker travels along a dotted timeline when a departure is chosen. All time labels are caller-supplied display text, not a real reservation or external delivery.

```html
<script type="module" src="./index.js"></script>
<wla-dispatch-window value="evening"></wla-dispatch-window>
```

## API

`slots` is a copy-on-read and validated-on-write array of `{id, label, time, available}`. The id must be unique and nonempty. Missing availability is true. Set the array before selecting a value.
`value` reflects an available slot's id; invalid or unavailable IDs resolve to empty. The boolean `disabled` property and attribute disable all selections. Attribute/property changes update state without emitting events.

```js
const windowControl = document.querySelector('wla-dispatch-window');
windowControl.slots = [
  { id: 'desk-1', label: 'First collection', time: '09:30', available: true },
  { id: 'desk-2', label: 'Second collection', time: '14:15', available: false }
];
windowControl.value = 'desk-1';
windowControl.addEventListener('wla-dispatch-change', e => console.log(e.detail));
```

A user selection emits bubbling composed `wla-dispatch-change` carrying `{value, previous, slot}`. Native radios ensure keyboard navigation and mutual exclusion. Each instance is isolated in Shadow DOM; disconnected handlers are disposed. Disabled time slots remain visible and labeled. Changing slot data invalidates removed selections; visual state and event detail never imply an unavailable slot is chosen.

Use title/default slots for copy; style parts `panel`, `choices`, `rail`, `marker`, `status`. The time marker is purely decorative and the live output announces selection. Reduced motion removes transitions. Verify contrast if modifying `--wla-paper`, `--wla-ink`, or `--wla-spot`.

## Package and verification

Public [GitHub Packages v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-dispatch-window): `npm install @brajesh31-dev/wla-dispatch-window@0.1.0 --registry=https://npm.pkg.github.com`. Hosted browser verification and exact package inventory checks passed in [Actions run 51743584416](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51743584416). The live gallery was also tested selecting Morning while a separate instance remained Evening. Serve the source via HTTP and open `test.html` for eight behavior checks. No third-party media or delivery service is included.
