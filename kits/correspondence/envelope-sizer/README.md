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

Planned code-only package: `npm install @brajesh31-dev/wla-envelope-sizer --registry=https://npm.pkg.github.com`. Until publication is verified, use source. License: original code MIT only.
