# Seal Press

`<wla-seal-press>` is an independently instantiable native custom element for a reversible letter-sealing decision. The envelope flap and rose-colored wax stamp express its actual boolean state; controls are native buttons and remain fully usable with all decorative art disabled.

## Use from source

```html
<script type="module" src="./kits/correspondence/seal-press/index.js"></script>
<wla-seal-press recipient="Archivist">
  <span slot="title">Evening post</span>
  Seal once the draft is ready.
</wla-seal-press>
```

The original code-only [GitHub Package v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-seal-press) is published and public. Configure registry authentication as needed, then run `npm install @brajesh31-dev/wla-seal-press@0.1.0 --registry=https://npm.pkg.github.com`.

## Public interface

| Attribute / property | Type | Default | Meaning |
| --- | --- | --- | --- |
| `sealed` | Boolean presence / boolean | false | Whether the envelope is closed and stamped |
| `disabled` | Boolean presence / boolean | false | Prevents user activation and disables the internal button |
| `recipient` | string | empty | Optional recipient shown in the status text |

Property changes reflect into attributes and update the view. Attribute changes do not emit user-input events. A user activation emits `wla-seal-change`, bubbling across the shadow boundary, with `{ sealed, previous, recipient }`. Attach listeners on each instance or on an ancestor. Listeners are installed with an AbortController and removed when disconnected.

## Example

```js
const letter = document.querySelector('wla-seal-press');
letter.recipient = 'Garden desk';
letter.addEventListener('wla-seal-change', (event) => {
  if (event.detail.sealed) console.log('Ready for dispatch');
});
```

Assigning `letter.sealed = true` synchronizes the visible state without emitting the input event. Repeated reconnects do not accumulate handlers.

## Slots, parts and styling

Use slot `title` to set the heading and default slot for short explanatory copy. Public CSS parts are `panel`, `heading`, `note`, `envelope`, `flap`, `stamp`, `trigger`, and `status`. Set CSS custom properties `--wla-ink`, `--wla-paper`, and `--wla-seal` on the host; verify sufficient contrast when customizing. The internal shadow tree is implementation detail, not the public integration path.

## Accessibility and motion

The native button has `aria-pressed`, an accessible text name that describes the next action, and a visible focus indicator. A polite status output reports the current state. The envelope and original SVG foliage are decorative and excluded from assistive technology. Reduced-motion media queries disable animations and transitions. Use Space or Enter on the button to toggle the seal. No audio is included.

## Testing

The two-instance `demo.html` provides direct keyboard and pointer testing. Its second instance starts sealed; activating the first should not change it. The automated browser contract is separate in `test.html`. Hosted browser verification passed in [Actions run 51742063009](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51742063009). The live gallery was also verified with pointer and Space activation. Syntax checking alone is not a substitute for these checks.
