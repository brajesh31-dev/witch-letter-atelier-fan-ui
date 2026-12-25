# Envelope Sizer

Evaluate a flat document rectangle against standard envelope sizes, testing straight and rotated fits with clearance.

## Usage

```html
<script type="module" src="./index.js"></script>
<wla-envelope-sizer ></wla-envelope-sizer>
```

## Public component interface

The width and height properties accept rounded integer millimeters from 1 to 500. Clearance is integer 0–50 mm per edge; the size attribute/property chooses c6, dl, c5, or c4 with the displayed nominal dimensions. The read-only fit object reports fits, orientation straight/rotated/none and envelope dimensions. It assumes rectangular flat fit without folding or material thickness. User edits emit composed bubbling wla-envelope-fit-change with current settings, previous settings and fit result. Programmatic changes silent. Disabled prevents native changes.

## Accessibility, customization and lifecycle

Native labeled numeric fields and select are keyboard-accessible. A literal fit statement is available independently of the proportional decorative envelope drawing. Customizable panel, scene, envelope, sheet and result parts. No ordering, mailing or physical guarantee.

## Verification

Check initial straight fit, fitting rotated paper, clearance causing no fit, larger envelope selection, disabled edits, bounded width and reconnect. Test both independent controls. See `test.html` for the standalone browser fixture and `demo.html` for separate live instances.

## Installation

Public [GitHub code-only package v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-envelope-sizer): `npm install @brajesh31-dev/wla-envelope-sizer@0.1.0 --registry=https://npm.pkg.github.com`. Exact code-only inventory, actual hosted browser fixture and package publication passed in [Actions 51751756957](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51751756957). Public deployed JS and standalone demo matched hosted browser-tested source byte-for-byte in the [twenty-one-control gallery](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/?v=d2e2810). License: original code MIT only.
