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

Planned code-only package: `npm install @brajesh31-dev/wla-atelier-budget --registry=https://npm.pkg.github.com`. Until publication is verified, use source. License: original code MIT only.
