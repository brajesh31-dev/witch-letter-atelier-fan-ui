# Reader Settings

Adjust grouped reading typography with an immediately styled local paper preview.

## Usage

```html
<script type="module" src="./index.js"></script>
<wla-reader-settings ></wla-reader-settings>
```

## Public component interface

The settings property accepts a partial configuration and returns a fresh normalized full object. fontSize integer 12–28 px, lineHeight 120–200% in steps of 10, spacing 0–3 px in steps of .25, face serif/sans/mono. Invalid values fallback to documented defaults. Reset restores defaults; disabled prevents user changes. Native inputs emit composed bubbling wla-reader-settings-change with field, previous and settings. Programmatic assignments are silent. Styles apply only to the instance preview.

## Accessibility, customization and lifecycle

Individually labeled native sliders and select are keyboard-accessible; their visible current values and summary communicate settings without relying on appearance. Title/default slot and panel/preview/status parts. No browser-wide font settings or external state. Defaults provide a readable starting point but not a universal accessibility certification.

## Verification

Test native font-size/spacing/face edits, actual CSS values, independent instance settings, bounds, reset and reconnect. See `test.html` for the standalone browser fixture and `demo.html` for separate live instances.

## Installation

Public [GitHub code-only package v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-reader-settings): `npm install @brajesh31-dev/wla-reader-settings@0.1.0 --registry=https://npm.pkg.github.com`. Exact code-only inventory, actual hosted browser fixture and package publication passed in [Actions 51751756957](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51751756957). Public deployed JS and standalone demo matched hosted browser-tested source byte-for-byte in the [twenty-one-control gallery](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/?v=d2e2810). License: original code MIT only.
