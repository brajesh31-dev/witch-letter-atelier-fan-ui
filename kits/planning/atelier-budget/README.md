# Atelier Budget

Add and remove fictional expense rows using exact integer-cent storage, not floating-point addition.

## Usage

```html
<script type="module" src="./index.js"></script>
<wla-atelier-budget ></wla-atelier-budget>
```

## Public component interface

The expenses property accepts up to 50 rows with unique nonempty ids, nonempty labels, and integer cents from 1 to 100000000. Getter clones rows. totalCents sums exact integer cents. Native amount input accepts positive units with at most two decimal places; invalid values are rejected. User add/remove emits composed bubbling wla-budget-change containing action, id, previous and expenses plus totalCents. Programmatic assignment silent; disabled prevents changes. This is a fictional local ledger, not financial advice or real funds.

## Accessibility, customization and lifecycle

Native labeled expense input, numeric amount input, semantic table with caption/headers, descriptive remove controls and polite summary. Add/remove are keyboard-operable with focus recovery. Labels inserted via text nodes. Title slot, panel, ledger and status parts. No external accounting, transactions or payment information.

## Verification

Verify exact 0.10 + 0.20 equals 30 integer cents, precision rejection, removal, safe text, isolated ledger state, disabled behavior and reconnect. See `test.html` for the standalone browser fixture and `demo.html` for separate live instances.

## Installation

Public [GitHub code-only package v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-atelier-budget): `npm install @brajesh31-dev/wla-atelier-budget@0.1.0 --registry=https://npm.pkg.github.com`. Exact code-only inventory, actual hosted browser fixture and package publication passed in [Actions 51751756957](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51751756957). Public deployed JS and standalone demo matched hosted browser-tested source byte-for-byte in the [twenty-one-control gallery](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/?v=d2e2810). License: original code MIT only.
