# Herbarium Tag Builder

Create and remove local stationery catalog tags with normalized duplicate protection.

## Usage

```html
<script type="module" src="./index.js"></script>
<wla-herbarium-tag-builder ></wla-herbarium-tag-builder>
```

## Public component interface

The tags property accepts a string array and returns a fresh normalized array. Empty entries, duplicates under Unicode NFKC and case folding, excess whitespace and entries beyond 20 are removed. Individual labels are capped at 40 code units. Native add rejects empty/duplicate/overflow; remove deletes exactly the selected tag. Disabled prevents edits. User changes emit bubbling composed wla-tag-change with action, tag, previous and tags. Programmatic assignment is silent.

## Accessibility, customization and lifecycle

Labeled text field and submit form support normal keyboard submission, native remove buttons provide descriptive accessible names, and focus returns to neighboring tag or field after removal. Status text describes count and validation messages. Title slot and panel/tags/status parts. Tags remain local fictional catalog labels, not medical or botanical advice.

## Verification

Check whitespace normalization, case-insensitive duplicate rejection, literal text, focus on removing, disabled controls, bounded programmatic arrays and reconnect. See `test.html` for the standalone browser fixture and `demo.html` for two independent instances.

## Installation

Public [GitHub code-only package v0.1.0](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/pkgs/npm/wla-herbarium-tag-builder): `npm install @brajesh31-dev/wla-herbarium-tag-builder@0.1.0 --registry=https://npm.pkg.github.com`. Exact package inventory, browser fixture and registry publication passed in [Actions 51748697611](https://github.com/brajesh31-dev/witch-letter-atelier-fan-ui/actions/runs/51748697611). Public deployed JS and demo matched browser-tested source; direct interaction was verified on the [fifteen-control gallery](https://brajesh31-dev.github.io/witch-letter-atelier-fan-ui/?v=fbc43a6). License: original code MIT only.
