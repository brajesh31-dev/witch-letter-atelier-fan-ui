# Letter Composer

A fictional draft editor with a visible running ink gauge and real character limit.

## Usage

```html
<script type="module" src="./index.js"></script>
<wla-letter-composer limit="120"></wla-letter-composer>
```

## Public component interface

The `value` string is the current local draft. `limit` is an integer between 1 and 10,000 (default 280). Strings are truncated by grapheme cluster when Intl.Segmenter is available, with Unicode code-point fallback. The boolean `disabled` property prevents editing and clearing. Changes to properties/attributes are silent; user input and clearing emit a bubbling composed `wla-draft-change` carrying value, previous, reason, and count.

## Accessibility, customization and motion

Set title using the named title slot; exposed parts are panel, paper, editor, ink-gauge, status, and reset. The textarea is native and labeled; the gauge is decorative, and character usage is available as text. The clear button preserves the ordinary native disabled behavior. Reduced-motion suppresses the ink gauge transition. No correspondence is sent or persisted by this component.

## Verification

Set a 2-character limit, type a combining accent and emoji plus a third character, and verify that only two graphemes remain. Test disabled, clear, plain-text handling, silent programmatic changes, separate instances, and reconnect lifecycle. The browser fixture must pass before the component is counted live.

See `test.html` for a runnable browser contract and `demo.html` for a two-instance standalone example. The latest browser and deployment statuses must be confirmed by Actions and the public gallery.

## Installation

Planned code-only package: `npm install @brajesh31-dev/wla-letter-composer --registry=https://npm.pkg.github.com`. This command is not yet confirmed in the registry. Use source until publication succeeds. License: original code MIT only.
